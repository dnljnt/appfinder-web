import Link from "next/link";
import type { SearchParams } from "@/lib/schemas";
import { buildSearchUrl } from "@/lib/search-url";
import { ExampleQueries } from "./ExampleQueries";
import { RetryButton } from "./RetryButton";

export function CariLoadingSkeleton() {
  return (
    <div className="max-w-[1120px] mx-auto px-4 sm:px-6 py-6 sm:py-8">
      <div className="flex flex-col md:flex-row items-start gap-8 lg:gap-12">
        <div className="hidden md:block w-[260px] shrink-0 rounded-[20px] bg-secondary p-5 space-y-5">
          <div className="h-5 w-20 rounded-full bg-accent motion-safe:animate-pulse" />
          <div className="flex gap-2">
            <div className="h-8 w-16 rounded-full bg-accent motion-safe:animate-pulse" />
            <div className="h-8 w-16 rounded-full bg-accent motion-safe:animate-pulse" />
          </div>
          <div className="space-y-2.5 pt-2">
            {Array.from({ length: 6 }).map((_, i) => (
              <div
                key={i}
                className="h-4 w-40 rounded-full bg-accent motion-safe:animate-pulse"
              />
            ))}
          </div>
        </div>

        <div
          aria-busy="true"
          aria-label="Memuat hasil pencarian"
          className="flex-1 w-full max-w-[780px] min-w-0"
        >
          <div className="h-8 w-64 rounded-full bg-muted mb-6 motion-safe:animate-pulse" />
          <div className="border-t border-border">
            {Array.from({ length: 6 }).map((_, i) => (
              <div
                key={i}
                className="py-5 border-b border-border flex items-start justify-between gap-4"
              >
                <div className="flex items-start gap-4 flex-1 min-w-0">
                  <div className="size-[72px] shrink-0 rounded-[22%] bg-muted motion-safe:animate-pulse" />
                  <div className="flex-1 min-w-0 space-y-2.5">
                    <div className="h-5 w-48 rounded-full bg-muted motion-safe:animate-pulse" />
                    <div className="h-4 w-64 rounded-full bg-muted motion-safe:animate-pulse" />
                    <div className="h-4 w-full max-w-[440px] rounded-full bg-muted motion-safe:animate-pulse" />
                  </div>
                </div>
                <div className="hidden sm:block h-9 w-28 rounded-full bg-muted shrink-0 motion-safe:animate-pulse" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

type EmptyStateProps = {
  currentParams: SearchParams;
};

export function EmptyResultState({ currentParams }: EmptyStateProps) {
  const hasFilters =
    currentParams.kategori.length > 0 ||
    currentParams.harga !== "semua" ||
    currentParams.sumber !== "semua";

  const clearFiltersUrl = buildSearchUrl({
    ...currentParams,
    kategori: [],
    harga: "semua",
    sumber: "semua",
    hal: 1,
  });

  return (
    <div className="py-4 flex flex-col gap-6">
      <div className="flex flex-col gap-2">
        <h1 className="text-[28px] leading-[34px] font-semibold tracking-[-0.02em] text-foreground">
          Belum ada aplikasi yang cocok
        </h1>
        <p className="text-[15px] leading-[22px] text-muted-foreground">
          Coba kata yang lebih umum atau hapus filter.
        </p>
        {hasFilters && (
          <div className="pt-2">
            <Link
              href={clearFiltersUrl}
              className="inline-flex items-center justify-center h-10 px-5 rounded-full bg-secondary text-primary text-[14px] leading-[20px] font-semibold hover:bg-accent transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
            >
              Hapus filter
            </Link>
          </div>
        )}
      </div>

      <div className="pt-4 border-t border-border">
        <ExampleQueries excludeQuery={currentParams.q} limit={3} />
      </div>
    </div>
  );
}

type ErrorStateProps = {
  retryAfter?: number;
};

export function ErrorResultState({ retryAfter }: ErrorStateProps) {
  return (
    <div className="py-4 flex flex-col gap-2">
      <h1 className="text-[28px] leading-[34px] font-semibold tracking-[-0.02em] text-foreground">
        Pencarian tidak bisa dimuat
      </h1>
      <p className="text-[15px] leading-[22px] text-muted-foreground">
        {retryAfter != null
          ? `Terlalu banyak pencarian. Coba lagi dalam ${retryAfter} detik.`
          : "Periksa koneksimu, lalu coba lagi."}
      </p>
      <div className="pt-3">
        <RetryButton />
      </div>
    </div>
  );
}
