import "server-only";

import mockAppsRaw from "@/lib/mock/apps.json";
import {
  appResultSchema,
  kategoriResponseSchema,
  searchResponseSchema,
  type AppResult,
  type KategoriItem,
  type SearchParams,
  type SearchResponse,
} from "@/lib/schemas";

const REQUEST_TIMEOUT_MS = 5000;
const PAGE_SIZE = 10;

export class SearchApiError extends Error {
  status: number;
  retryAfter?: number;

  constructor(message: string, status: number, retryAfter?: number) {
    super(message);
    this.name = "SearchApiError";
    this.status = status;
    this.retryAfter = retryAfter;
  }
}

function getApiBaseUrl(): string | null {
  const url = process.env.SEARCH_API_URL?.trim();
  return url ? url.replace(/\/+$/, "") : null;
}

function getMockApps(): AppResult[] {
  return appResultSchema.array().parse(mockAppsRaw);
}

function stripHighlightTags(text: string): string {
  return text.replace(/<\/?b>/g, "");
}

const STOPWORDS = new Set([
  "jadi",
  "yang",
  "dan",
  "di",
  "ke",
  "for",
  "the",
  "a",
  "to",
  "and",
]);

function escapeRegExp(str: string): string {
  return str.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function highlightWholeWords(text: string, words: string[]): string {
  const clean = stripHighlightTags(text);
  if (words.length === 0) return clean;
  const pattern = words.map(escapeRegExp).join("|");
  const regex = new RegExp(`\\b(${pattern})\\b`, "gi");
  return clean.replace(regex, "<b>$1</b>");
}

function searchMockApps(params: SearchParams): SearchResponse {
  const apps = getMockApps();
  const queryLower = params.q.trim().toLowerCase();
  const rawWords = queryLower.match(/[a-z0-9]+/g) ?? [];
  const meaningfulWords = Array.from(
    new Set(rawWords.filter((w) => w.length >= 3 && !STOPWORDS.has(w)))
  );
  const searchWords =
    meaningfulWords.length > 0
      ? meaningfulWords
      : Array.from(new Set(rawWords.filter((w) => !STOPWORDS.has(w))));

  const scored: { app: AppResult; matchCount: number }[] = [];

  for (const app of apps) {
    if (params.harga === "gratis" && !app.gratis) continue;
    if (params.harga === "berbayar" && app.gratis) continue;

    if (params.sumber === "play" && app.sumber !== "Play Store") continue;
    if (params.sumber === "appstore" && app.sumber !== "App Store") continue;

    if (
      params.kategori.length > 0 &&
      !params.kategori.includes(app.kategori)
    ) {
      continue;
    }

    if (!queryLower) {
      scored.push({ app, matchCount: 0 });
      continue;
    }

    const cleanSnippet = stripHighlightTags(app.cuplikan);
    const haystack = `${app.nama} ${cleanSnippet}`;

    let matchCount = 0;
    for (const word of searchWords) {
      const regex = new RegExp(`\\b${escapeRegExp(word)}\\b`, "i");
      if (regex.test(haystack)) {
        matchCount += 1;
      }
    }

    if (matchCount > 0) {
      scored.push({
        app: {
          ...app,
          cuplikan: highlightWholeWords(cleanSnippet, searchWords),
        },
        matchCount,
      });
    }
  }

  if (searchWords.length > 0) {
    scored.sort((a, b) => b.matchCount - a.matchCount);
  }

  const filtered = scored.map((item) => item.app);
  const total = filtered.length;
  const start = (params.hal - 1) * PAGE_SIZE;
  const hasil = filtered.slice(start, start + PAGE_SIZE);

  return {
    query: params.q,
    total,
    hal: params.hal,
    ukuran: PAGE_SIZE,
    versi_korpus: "mock",
    waktu_ms: 1,
    hasil,
  };
}

/**
 * Searches apps via the backend API, or falls back to local mock data
 * when SEARCH_API_URL is not configured.
 */
export async function searchApps(
  params: SearchParams
): Promise<SearchResponse> {
  const baseUrl = getApiBaseUrl();
  if (!baseUrl) {
    return searchMockApps(params);
  }

  const url = new URL(`${baseUrl}/api/search`);
  url.searchParams.set("q", params.q);
  for (const kat of params.kategori) {
    url.searchParams.append("kategori", kat);
  }
  url.searchParams.set("harga", params.harga);
  url.searchParams.set("sumber", params.sumber);
  url.searchParams.set("hal", String(params.hal));
  url.searchParams.set("ukuran", String(PAGE_SIZE));

  const res = await fetch(url.toString(), {
    signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
    cache: "no-store",
  });

  if (!res.ok) {
    const retryAfterHeader = res.headers.get("Retry-After");
    const retryAfter = retryAfterHeader
      ? Number.parseInt(retryAfterHeader, 10)
      : undefined;
    throw new SearchApiError(
      `Search API error: ${res.status}`,
      res.status,
      Number.isFinite(retryAfter) ? retryAfter : undefined
    );
  }

  const data: unknown = await res.json();
  return searchResponseSchema.parse(data);
}

/**
 * Fetches available categories with document counts from the backend API,
 * or computes them from local mock data when SEARCH_API_URL is not configured.
 */
export async function getCategories(): Promise<KategoriItem[]> {
  const baseUrl = getApiBaseUrl();
  if (!baseUrl) {
    const counts = new Map<string, number>();
    for (const app of getMockApps()) {
      counts.set(app.kategori, (counts.get(app.kategori) ?? 0) + 1);
    }
    return Array.from(counts.entries())
      .map(([nama, jumlah]) => ({ nama, jumlah }))
      .sort((a, b) => b.jumlah - a.jumlah);
  }

  const res = await fetch(`${baseUrl}/api/kategori`, {
    signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
    next: { revalidate: 300 },
  });

  if (!res.ok) {
    throw new SearchApiError(`Kategori API error: ${res.status}`, res.status);
  }

  const data: unknown = await res.json();
  return kategoriResponseSchema.parse(data);
}
