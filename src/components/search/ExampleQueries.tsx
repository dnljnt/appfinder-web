import Link from "next/link";
import {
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
};

export function ExampleQueries({
  queries = HOME_EXAMPLE_QUERIES,
  excludeQuery,
  limit,
}: ExampleQueriesProps) {
  const normalizedExclude = excludeQuery?.trim().toLowerCase();
  const filtered = normalizedExclude
    ? queries.filter((q) => q.toLowerCase() !== normalizedExclude)
    : queries;
  const items = limit ? filtered.slice(0, limit) : filtered;

  return (
    <section aria-label="Contoh kebutuhan" className="w-full">
      <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
        {items.map((q) => {
          const Icon = QUERY_ICONS[q] ?? Wallet;
          return (
            <li key={q}>
              <Link
                href={`/cari?q=${encodeURIComponent(q)}`}
                className="flex flex-col items-start gap-3 h-full p-4 rounded-[16px] bg-secondary hover:bg-accent transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
              >
                <span
                  aria-hidden="true"
                  className="size-9 rounded-full bg-blue-tint text-primary flex items-center justify-center shrink-0"
                >
                  <Icon className="size-[18px]" strokeWidth={1.75} />
                </span>
                <span className="text-[15px] leading-[22px] font-medium text-foreground">
                  {q}
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
