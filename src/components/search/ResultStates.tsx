"use client";

import Link from "next/link";
import { m } from "motion/react";
import { softSpring } from "@/lib/motion";
import type { SearchParams } from "@/lib/schemas";
import { buildSearchUrl } from "@/lib/search-url";
import { ExampleQueries } from "./ExampleQueries";
import { RetryButton } from "./RetryButton";

export function CariLoadingSkeleton() {
  return (
    <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-6 sm:py-8">
      <div className="h-28 rounded-[28px] bg-secondary mb-6 motion-safe:animate-pulse" />

      <div className="flex flex-col lg:flex-row items-start gap-6 lg:gap-8">
        <div className="hidden lg:block w-[280px] shrink-0 rounded-[24px] bg-card border border-border p-5 space-y-5">
          <div className="h-5 w-16 rounded-full bg-secondary motion-safe:animate-pulse" />
          <div className="flex gap-2">
            <div className="h-8 w-16 rounded-full bg-secondary motion-safe:animate-pulse" />
            <div className="h-8 w-16 rounded-full bg-secondary motion-safe:animate-pulse" />
          </div>
          <div className="flex flex-wrap gap-2 pt-2">
            {Array.from({ length: 6 }).map((_, i) => (
              <div
                key={i}
                className="h-7 w-20 rounded-full bg-secondary motion-safe:animate-pulse"
              />
            ))}
          </div>
        </div>

        <div
          aria-busy="true"
          aria-label="Memuat hasil pencarian"
          className="flex-1 w-full min-w-0 grid grid-cols-1 sm:grid-cols-2 gap-4"
        >
          {Array.from({ length: 6 }).map((_, i) => (
            <div
              key={i}
              className="p-4 rounded-[24px] bg-card border border-border flex flex-col gap-3"
            >
              <div className="flex items-start gap-3.5">
                <div className="size-16 shrink-0 rounded-[22%] bg-secondary motion-safe:animate-pulse" />
                <div className="flex-1 min-w-0 space-y-2">
                  <div className="h-5 w-36 rounded-full bg-secondary motion-safe:animate-pulse" />
                  <div className="h-4 w-24 rounded-full bg-secondary motion-safe:animate-pulse" />
                </div>
              </div>
              <div className="h-4 w-44 rounded-full bg-secondary motion-safe:animate-pulse" />
              <div className="space-y-1.5">
                <div className="h-4 w-full rounded-full bg-secondary motion-safe:animate-pulse" />
                <div className="h-4 w-3/4 rounded-full bg-secondary motion-safe:animate-pulse" />
              </div>
              <div className="pt-1 flex items-center justify-between">
                <div className="h-7 w-16 rounded-full bg-secondary motion-safe:animate-pulse" />
                <div className="h-9 w-28 rounded-full bg-secondary motion-safe:animate-pulse" />
              </div>
            </div>
          ))}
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
    <m.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={softSpring}
      className="flex flex-col gap-6"
    >
      <div className="p-6 sm:p-8 rounded-[24px] bg-card border border-border flex flex-col gap-2">
        <h1 className="text-[24px] leading-[30px] font-semibold tracking-[-0.02em] text-foreground">
          Belum ada aplikasi yang cocok
        </h1>
        <p className="text-[15px] leading-[22px] text-muted-foreground">
          Coba kata yang lebih umum atau hapus filter.
        </p>
        {hasFilters && (
          <div className="pt-2">
            <Link
              href={clearFiltersUrl}
              className="inline-flex items-center justify-center h-11 sm:h-10 px-5 rounded-full bg-secondary text-blue-deep text-[14px] leading-[20px] font-semibold hover:bg-blue-soft/60 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
            >
              Hapus filter
            </Link>
          </div>
        )}
      </div>

      <ExampleQueries excludeQuery={currentParams.q} limit={3} />
    </m.div>
  );
}

type ErrorStateProps = {
  retryAfter?: number;
};

export function ErrorResultState({ retryAfter }: ErrorStateProps) {
  return (
    <m.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={softSpring}
      className="p-6 sm:p-8 rounded-[24px] bg-card border border-border flex flex-col gap-2"
    >
      <h1 className="text-[24px] leading-[30px] font-semibold tracking-[-0.02em] text-foreground">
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
    </m.div>
  );
}
