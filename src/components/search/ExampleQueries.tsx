import Link from "next/link";
import {
  ArrowUpRight,
  ChartNoAxesColumn,
  Languages,
  Map,
  ScanLine,
  Users,
  Wallet,
  type LucideIcon,
} from "lucide-react";
import { HOME_EXAMPLE_QUERIES } from "./constants";

const QUERY_ICONS: Record<string, LucideIcon> = {
  "catat pengeluaran harian": Wallet,
  "scan dokumen jadi pdf": ScanLine,
  "bagi tagihan makan bareng": Users,
  "budget tracker": ChartNoAxesColumn,
  "offline map for hiking": Map,
  "belajar bahasa inggris": Languages,
};

type ExampleQueriesProps = {
  queries?: readonly string[];
  excludeQuery?: string;
  limit?: number;
  heading?: string;
};

export function ExampleQueries({
  queries = HOME_EXAMPLE_QUERIES,
  excludeQuery,
  limit,
  heading,
}: ExampleQueriesProps) {
  const normalizedExclude = excludeQuery?.trim().toLowerCase();
  const filtered = normalizedExclude
    ? queries.filter((q) => q.toLowerCase() !== normalizedExclude)
    : queries;
  const items = limit ? filtered.slice(0, limit) : filtered;

  return (
    <section aria-label={heading ?? "Contoh kebutuhan"} className="w-full">
      {heading && (
        <h2 className="text-[18px] leading-[24px] font-semibold text-foreground mb-4">
          {heading}
        </h2>
      )}
      <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {items.map((q) => {
          const Icon = QUERY_ICONS[q] ?? Wallet;
          return (
            <li key={q}>
              <Link
                href={`/cari?q=${encodeURIComponent(q)}`}
                className="group flex items-start justify-between gap-3 h-full min-h-[104px] p-5 rounded-[24px] bg-card border border-border transition-[border-color,box-shadow] duration-150 hover:border-blue-soft hover:shadow-[0_8px_24px_rgba(43,99,240,0.12)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
              >
                <div className="flex items-start gap-3.5 min-w-0">
                  <span
                    aria-hidden="true"
                    className="size-11 rounded-[14px] blue-grad text-white flex items-center justify-center shrink-0"
                  >
                    <Icon className="size-5" strokeWidth={1.75} />
                  </span>
                  <span className="text-[17px] leading-[24px] font-semibold text-foreground">
                    {q}
                  </span>
                </div>

                <ArrowUpRight
                  className="size-[18px] shrink-0 text-muted-foreground group-hover:text-primary transition-colors duration-150 mt-0.5"
                  strokeWidth={1.75}
                  aria-hidden="true"
                />
              </Link>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
