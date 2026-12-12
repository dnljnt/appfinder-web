import { Suspense } from "react";
import { redirect } from "next/navigation";
import { getCategories, searchApps, SearchApiError } from "@/lib/api/search";
import {
  searchParamsSchema,
  type KategoriItem,
  type SearchParams,
  type SearchResponse,
} from "@/lib/schemas";
import { buildSearchUrl } from "@/lib/search-url";
import { SearchTransitionProvider } from "@/components/search/SearchTransitionContext";
import { CariHeader } from "@/components/search/CariHeader";
import { DesktopFilters } from "@/components/search/Filters";
import { ActiveFilters } from "@/components/search/ActiveFilters";
import { ResultsBanner } from "@/components/search/ResultsBanner";
import { ResultsGrid } from "@/components/search/ResultsGrid";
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
    <SearchTransitionProvider>
      <CariHeader categories={categories} currentParams={validatedParams} />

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
              <ResultsBanner
                total={searchResult.total}
                query={validatedParams.q}
              />
            )}

            <div className="flex flex-col lg:flex-row items-start gap-6 lg:gap-8">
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
                        <ResultsGrid apps={searchResult.hasil} />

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
    </SearchTransitionProvider>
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
