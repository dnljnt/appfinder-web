"use client";

import Link from "next/link";
import { m } from "motion/react";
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
import { snappySpring, softSpring } from "@/lib/motion";
import {
  HOME_EXAMPLE_DESCRIPTIONS,
  HOME_EXAMPLE_QUERIES,
} from "./constants";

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
        {items.map((q, idx) => {
          const Icon = QUERY_ICONS[q] ?? Wallet;
          const description = HOME_EXAMPLE_DESCRIPTIONS[q];

          return (
            <m.li
              key={q}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ ...softSpring, delay: Math.min(idx, 11) * 0.04 }}
              whileHover={{ y: -2, transition: softSpring }}
              whileTap={{ scale: 0.98, transition: snappySpring }}
            >
              <Link
                href={`/cari?q=${encodeURIComponent(q)}`}
                className="group flex flex-col justify-between gap-3 h-full min-h-[148px] p-5 rounded-[24px] bg-card border border-border transition-[border-color,box-shadow] duration-150 hover:border-blue-soft hover:shadow-[0_8px_24px_rgba(43,99,240,0.12)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
              >
                <div className="flex items-start justify-between gap-3">
                  <span
                    aria-hidden="true"
                    className="size-11 rounded-[14px] blue-grad text-white flex items-center justify-center shrink-0"
                  >
                    <Icon className="size-5" strokeWidth={1.75} />
                  </span>

                  <ArrowUpRight
                    className="size-[18px] shrink-0 text-muted-foreground group-hover:text-primary group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-[color,transform] duration-150"
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                </div>

                <div className="flex flex-col gap-1">
                  <span className="text-[17px] leading-[24px] font-semibold text-foreground">
                    {q}
                  </span>
                  {description && (
                    <span className="text-[14px] leading-[20px] text-muted-foreground">
                      {description}
                    </span>
                  )}
                </div>
              </Link>
            </m.li>
          );
        })}
      </ul>
    </section>
  );
}
