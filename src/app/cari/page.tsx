import { Suspense } from "react";
import Link from "next/link";
import { redirect } from "next/navigation";
import { Search } from "lucide-react";
import { getCategories, searchApps, SearchApiError } from "@/lib/api/search";
import {
  searchParamsSchema,
  type KategoriItem,
  type SearchParams,
  type SearchResponse,
} from "@/lib/schemas";
import { buildSearchUrl } from "@/lib/search-url";
import { SearchField } from "@/components/search/SearchField";
import {
  DesktopFilters,
  MobileFilterPills,
} from "@/components/search/Filters";
import { ActiveFilters } from "@/components/search/ActiveFilters";
import { AppCard } from "@/components/search/AppCard";
import { Pagination } from "@/components/search/Pagination";
import {
  CariLoadingSkeleton,
  EmptyResultState,
  ErrorResultState,
} from "@/components/search/ResultStates";
import { ExampleQueries } from "@/components/search/ExampleQueries";
import { Footer } from "@/components/Footer";

type CariPageProps = {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

async function CariContent({ searchParams }: CariPageProps) {
  const rawParams = await searchParams;
  const parsed = searchParamsSchema.parse(rawParams);

  let categories: KategoriItem[] = [];
  let searchResult: SearchResponse | null = null;
  let apiError: { retryAfter?: number } | null = null;

  try {
    categories = await getCategories();
  } catch {
    categories = [];
  }

  const validCategorySet = new Set(categories.map((c) => c.nama));
  const validatedParams: SearchParams = {
    ...parsed,
    kategori:
      validCategorySet.size > 0
        ? parsed.kategori.filter((k) => validCategorySet.has(k))
        : parsed.kategori,
  };

  if (validatedParams.q) {
    try {
      searchResult = await searchApps(validatedParams);
    } catch (err) {
      if (err instanceof SearchApiError && err.status === 429) {
        apiError = { retryAfter: err.retryAfter };
      } else {
        apiError = {};
      }
    }
  }

  if (searchResult && searchResult.total > 0) {
    const totalPages = Math.max(
      1,
      Math.ceil(searchResult.total / searchResult.ukuran)
    );
    if (validatedParams.hal > totalPages) {
      redirect(buildSearchUrl({ ...validatedParams, hal: totalPages }));
    }
  }

  return (
    <>
      <header className="sticky top-0 z-40 w-full border-b border-border bg-card/80 backdrop-blur-md">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-3 flex flex-col gap-3">
          <div className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-6">
            <Link
              href="/"
              className="inline-flex items-center gap-2.5 shrink-0 self-start sm:self-auto focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring rounded-[10px]"
            >
              <span
                aria-hidden="true"
                className="size-9 rounded-[10px] blue-grad text-white flex items-center justify-center shrink-0"
              >
                <Search className="size-5" strokeWidth={1.75} />
              </span>
              <span className="text-[18px] leading-[24px] font-semibold tracking-[-0.02em] text-foreground">
                AppFinder
              </span>
            </Link>

            <div className="flex-1 w-full max-w-[640px]">
              <SearchField
                key={validatedParams.q}
                variant="results"
                defaultValue={validatedParams.q}
              />
            </div>
          </div>

          {validatedParams.q && (
            <MobileFilterPills
              categories={categories}
              currentParams={validatedParams}
            />
          )}
        </div>
      </header>

      <main className="flex-1 w-full max-w-[1200px] mx-auto px-4 sm:px-6 py-6 sm:py-8">
        {!validatedParams.q ? (
          <div className="flex flex-col gap-6">
            <div className="p-6 rounded-[24px] bg-card border border-border">
              <p className="text-[15px] leading-[22px] text-muted-foreground">
                Tulis kebutuhanmu di kolom pencarian di atas untuk mulai mencari
                aplikasi.
              </p>
            </div>
            <ExampleQueries heading="Coba contoh kebutuhan" />
          </div>
        ) : (
          <>
            {!apiError && searchResult && searchResult.total > 0 && (
              <section
                aria-live="polite"
                className="results-banner rounded-[28px] p-5 sm:p-6 text-white mb-6"
              >
                <h1 className="text-[26px] leading-[30px] sm:text-[36px] sm:leading-[40px] font-semibold tracking-[-0.02em] tabular-nums">
                  {searchResult.total} aplikasi
                </h1>
                <p className="font-serif italic text-[20px] leading-[26px] sm:text-[28px] sm:leading-[34px] text-white/95 mt-0.5">
                  untuk “{validatedParams.q}”
                </p>
              </section>
            )}

            <div className="flex flex-col md:flex-row items-start gap-6 lg:gap-8">
              <DesktopFilters
                categories={categories}
                currentParams={validatedParams}
              />

              <section className="flex-1 w-full min-w-0">
                {apiError ? (
                  <ErrorResultState retryAfter={apiError.retryAfter} />
                ) : searchResult ? (
                  <>
                    <ActiveFilters currentParams={validatedParams} />

                    {searchResult.hasil.length === 0 ? (
                      <EmptyResultState currentParams={validatedParams} />
                    ) : (
                      <>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          {searchResult.hasil.map((app) => (
                            <AppCard key={app.doc_id} app={app} />
                          ))}
                        </div>

                        <Pagination
                          total={searchResult.total}
                          pageSize={searchResult.ukuran}
                          currentPage={validatedParams.hal}
                          currentParams={validatedParams}
                        />
                      </>
                    )}
                  </>
                ) : null}
              </section>
            </div>
          </>
        )}
      </main>
    </>
  );
}

export default function CariPage({ searchParams }: CariPageProps) {
  return (
    <div className="min-h-dvh flex flex-col">
      <Suspense fallback={<CariLoadingSkeleton />}>
        <CariContent searchParams={searchParams} />
      </Suspense>
      <Footer />
    </div>
  );
}
