"use client";

import { useRouter } from "next/navigation";
import { X } from "lucide-react";
import type { SearchParams } from "@/lib/schemas";
import { buildSearchUrl } from "@/lib/search-url";

type ActiveFiltersProps = {
  currentParams: SearchParams;
};

const HARGA_LABEL: Record<"gratis" | "berbayar", string> = {
  gratis: "Gratis",
  berbayar: "Berbayar",
};

const SUMBER_LABEL: Record<"play" | "appstore", string> = {
  play: "Play Store",
  appstore: "App Store",
};

export function ActiveFilters({ currentParams }: ActiveFiltersProps) {
  const router = useRouter();

  const hasFilters =
    currentParams.kategori.length > 0 ||
    currentParams.harga !== "semua" ||
    currentParams.sumber !== "semua";

  if (!hasFilters) return null;

  function navigate(next: SearchParams) {
    router.push(buildSearchUrl(next), { scroll: false });
  }

  return (
    <div className="flex flex-wrap items-center gap-2 mb-4">
      {currentParams.kategori.map((kat) => (
        <button
          key={kat}
          type="button"
          onClick={() =>
            navigate({
              ...currentParams,
              kategori: currentParams.kategori.filter((k) => k !== kat),
              hal: 1,
            })
          }
          aria-label={`Hapus filter kategori ${kat.trim()}`}
          className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-[8px] border border-border bg-card text-[13px] leading-[18px] text-foreground hover:bg-accent transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring cursor-pointer"
        >
          <span>{kat.trim()}</span>
          <X className="size-3.5 text-muted-foreground" strokeWidth={1.75} aria-hidden="true" />
        </button>
      ))}

      {currentParams.harga !== "semua" && (
        <button
          type="button"
          onClick={() =>
            navigate({ ...currentParams, harga: "semua", hal: 1 })
          }
          aria-label={`Hapus filter harga ${HARGA_LABEL[currentParams.harga]}`}
          className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-[8px] border border-border bg-card text-[13px] leading-[18px] text-foreground hover:bg-accent transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring cursor-pointer"
        >
          <span>{HARGA_LABEL[currentParams.harga]}</span>
          <X className="size-3.5 text-muted-foreground" strokeWidth={1.75} aria-hidden="true" />
        </button>
      )}

      {currentParams.sumber !== "semua" && (
        <button
          type="button"
          onClick={() =>
            navigate({ ...currentParams, sumber: "semua", hal: 1 })
          }
          aria-label={`Hapus filter sumber ${SUMBER_LABEL[currentParams.sumber]}`}
          className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-[8px] border border-border bg-card text-[13px] leading-[18px] text-foreground hover:bg-accent transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring cursor-pointer"
        >
          <span>{SUMBER_LABEL[currentParams.sumber]}</span>
          <X className="size-3.5 text-muted-foreground" strokeWidth={1.75} aria-hidden="true" />
        </button>
      )}

      <button
        type="button"
        onClick={() =>
          navigate({
            ...currentParams,
            kategori: [],
            harga: "semua",
            sumber: "semua",
            hal: 1,
          })
        }
        className="text-[13px] leading-[18px] font-medium text-primary hover:underline underline-offset-4 px-1.5 py-1 rounded-[3px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring cursor-pointer"
      >
        Hapus semua
      </button>
    </div>
  );
}
