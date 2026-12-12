import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";
import type { SearchParams } from "@/lib/schemas";
import { buildSearchUrl } from "@/lib/search-url";

type PaginationProps = {
  total: number;
  pageSize: number;
  currentPage: number;
  currentParams: SearchParams;
};

function getPageWindow(current: number, totalPages: number): (number | "...")[] {
  if (totalPages <= 7) {
    return Array.from({ length: totalPages }, (_, i) => i + 1);
  }

  const pages: (number | "...")[] = [1];
  const start = Math.max(2, current - 1);
  const end = Math.min(totalPages - 1, current + 1);

  if (start > 2) pages.push("...");
  for (let i = start; i <= end; i++) {
    pages.push(i);
  }
  if (end < totalPages - 1) pages.push("...");
  pages.push(totalPages);

  return pages;
}

export function Pagination({
  total,
  pageSize,
  currentPage,
  currentParams,
}: PaginationProps) {
  if (total <= 0) return null;

  const totalPages = Math.max(1, Math.ceil(total / pageSize));
  const startItem = (currentPage - 1) * pageSize + 1;
  const endItem = Math.min(currentPage * pageSize, total);
  const pages = getPageWindow(currentPage, totalPages);

  return (
    <nav
      aria-label="Paginasi hasil pencarian"
      className="mt-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4"
    >
      <p className="text-[13px] leading-[18px] text-muted-foreground tabular-nums">
        Menampilkan {startItem} sampai {endItem} dari {total} aplikasi
      </p>

      {totalPages > 1 && (
        <div className="flex flex-wrap items-center justify-between sm:justify-start gap-1.5">
          {currentPage > 1 ? (
            <Link
              href={buildSearchUrl({ ...currentParams, hal: currentPage - 1 })}
              className="inline-flex items-center gap-1 min-h-11 sm:min-h-9 px-3.5 rounded-full bg-card border border-border text-[14px] leading-[20px] font-semibold text-foreground hover:border-blue-soft transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
            >
              <ChevronLeft className="size-4" strokeWidth={1.75} aria-hidden="true" />
              <span>Sebelumnya</span>
            </Link>
          ) : (
            <span
              aria-disabled="true"
              className="inline-flex items-center gap-1 min-h-11 sm:min-h-9 px-3.5 rounded-full bg-card border border-border text-[14px] leading-[20px] font-medium text-muted-foreground opacity-60 cursor-not-allowed"
            >
              <ChevronLeft className="size-4" strokeWidth={1.75} aria-hidden="true" />
              <span>Sebelumnya</span>
            </span>
          )}

          <span className="sm:hidden text-[14px] leading-[20px] font-medium text-foreground tabular-nums px-2">
            Halaman {currentPage} dari {totalPages}
          </span>

          <div className="hidden sm:flex items-center gap-1.5">
            {pages.map((p, idx) =>
              p === "..." ? (
                <span
                  key={`ellipsis-${idx}`}
                  className="px-2 text-[14px] text-muted-foreground select-none"
                >
                  …
                </span>
              ) : p === currentPage ? (
                <span
                  key={p}
                  aria-current="page"
                  className="inline-flex items-center justify-center min-w-9 min-h-9 px-2.5 rounded-full blue-grad text-white text-[14px] leading-[20px] font-semibold tabular-nums"
                >
                  {p}
                </span>
              ) : (
                <Link
                  key={p}
                  href={buildSearchUrl({ ...currentParams, hal: p })}
                  className="inline-flex items-center justify-center min-w-9 min-h-9 px-2.5 rounded-full bg-card border border-border text-[14px] leading-[20px] font-medium text-foreground hover:border-blue-soft transition-colors duration-150 tabular-nums focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
                >
                  {p}
                </Link>
              )
            )}
          </div>

          {currentPage < totalPages ? (
            <Link
              href={buildSearchUrl({ ...currentParams, hal: currentPage + 1 })}
              className="inline-flex items-center gap-1 min-h-11 sm:min-h-9 px-3.5 rounded-full bg-card border border-border text-[14px] leading-[20px] font-semibold text-foreground hover:border-blue-soft transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
            >
              <span>Berikutnya</span>
              <ChevronRight className="size-4" strokeWidth={1.75} aria-hidden="true" />
            </Link>
          ) : (
            <span
              aria-disabled="true"
              className="inline-flex items-center gap-1 min-h-11 sm:min-h-9 px-3.5 rounded-full bg-card border border-border text-[14px] leading-[20px] font-medium text-muted-foreground opacity-60 cursor-not-allowed"
            >
              <span>Berikutnya</span>
              <ChevronRight className="size-4" strokeWidth={1.75} aria-hidden="true" />
            </span>
          )}
        </div>
      )}
    </nav>
  );
}
