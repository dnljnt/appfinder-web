import { Suspense } from "react";
import Link from "next/link";
import { redirect } from "next/navigation";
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
  MobileFilterButton,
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
      <header className="w-full border-b border-border bg-background">
        <div className="max-w-[1120px] mx-auto px-4 sm:px-6 py-4 flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-6">
          <Link
            href="/"
            className="text-[16px] leading-[24px] font-semibold tracking-[-0.02em] text-foreground shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring rounded-[3px]"
          >
            AppFinder
          </Link>

          <div className="flex items-start gap-2 flex-1 max-w-[760px]">
            <div className="flex-1 min-w-0">
              <SearchField
                key={validatedParams.q}
                variant="results"
                defaultValue={validatedParams.q}
              />
            </div>
            <MobileFilterButton
              categories={categories}
              currentParams={validatedParams}
            />
          </div>
        </div>
      </header>

      <main className="flex-1 w-full max-w-[1120px] mx-auto px-4 sm:px-6 py-6 sm:py-8">
        {!validatedParams.q ? (
          <div className="max-w-[720px] flex flex-col gap-6">
            <p className="text-[15px] leading-[24px] text-muted-foreground">
              Tulis kebutuhanmu di kolom pencarian di atas untuk mulai mencari
              aplikasi.
            </p>
            <ExampleQueries />
          </div>
        ) : (
          <div className="flex flex-col md:flex-row items-start gap-8 lg:gap-12">
            <DesktopFilters
              categories={categories}
              currentParams={validatedParams}
            />

            <section className="flex-1 w-full max-w-[760px] min-w-0">
              {apiError ? (
                <ErrorResultState retryAfter={apiError.retryAfter} />
              ) : searchResult ? (
                <>
                  <h1
                    aria-live="polite"
                    className="text-[24px] leading-[30px] font-semibold tracking-[-0.02em] text-foreground mb-4 tabular-nums"
                  >
                    {searchResult.total} aplikasi untuk “{validatedParams.q}”
                  </h1>

                  <ActiveFilters currentParams={validatedParams} />

                  {searchResult.hasil.length === 0 ? (
                    <EmptyResultState currentParams={validatedParams} />
                  ) : (
                    <>
                      <div className="border-t border-border">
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
        )}
      </main>
    </>
  );
}

export default function CariPage({ searchParams }: CariPageProps) {
  return (
    <div className="min-h-full flex flex-col">
      <Suspense fallback={<CariLoadingSkeleton />}>
        <CariContent searchParams={searchParams} />
      </Suspense>
      <Footer />
    </div>
  );
}
