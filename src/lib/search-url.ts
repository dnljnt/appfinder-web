import type { SearchParams } from "./schemas";

export function buildSearchUrl(params: SearchParams): string {
  const sp = new URLSearchParams();

  if (params.q) {
    sp.set("q", params.q);
  }
  for (const kat of params.kategori) {
    sp.append("kategori", kat);
  }
  if (params.harga !== "semua") {
    sp.set("harga", params.harga);
  }
  if (params.sumber !== "semua") {
    sp.set("sumber", params.sumber);
  }
  if (params.hal > 1) {
    sp.set("hal", String(params.hal));
  }

  const qs = sp.toString();
  return qs ? `/cari?${qs}` : "/cari";
}
