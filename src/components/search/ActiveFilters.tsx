"use client";

import { AnimatePresence, m } from "motion/react";
import { X } from "lucide-react";
import { layoutSpring } from "@/lib/motion";
import type { SearchParams } from "@/lib/schemas";
import { buildSearchUrl } from "@/lib/search-url";
import { useSearchNavigation } from "./SearchTransitionContext";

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
  const { navigate: navigateUrl } = useSearchNavigation();

  const hasFilters =
    currentParams.kategori.length > 0 ||
    currentParams.harga !== "semua" ||
    currentParams.sumber !== "semua";

  if (!hasFilters) return null;

  function applyUpdate(next: SearchParams) {
    navigateUrl(buildSearchUrl(next), { scroll: false });
  }

  return (
    <div className="flex flex-wrap items-center gap-2 mb-4">
      <AnimatePresence mode="popLayout" initial={false}>
        {currentParams.kategori.map((kat) => (
          <m.button
            key={`kat-${kat}`}
            layout
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.92 }}
            transition={{ layout: layoutSpring, duration: 0.15 }}
            type="button"
            onClick={() =>
              applyUpdate({
                ...currentParams,
                kategori: currentParams.kategori.filter((k) => k !== kat),
                hal: 1,
              })
            }
            aria-label={`Hapus filter kategori ${kat.trim()}`}
            className="inline-flex items-center gap-1.5 min-h-11 sm:min-h-0 px-3 py-2 sm:py-1.5 rounded-full bg-secondary text-[13px] leading-[18px] font-medium text-blue-deep hover:bg-blue-soft/60 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring cursor-pointer"
          >
            <span>{kat.trim()}</span>
            <X className="size-3.5 shrink-0" strokeWidth={1.75} aria-hidden="true" />
          </m.button>
        ))}

        {currentParams.harga !== "semua" && (
          <m.button
            key={`harga-${currentParams.harga}`}
            layout
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.92 }}
            transition={{ layout: layoutSpring, duration: 0.15 }}
            type="button"
            onClick={() =>
              applyUpdate({ ...currentParams, harga: "semua", hal: 1 })
            }
            aria-label={`Hapus filter harga ${HARGA_LABEL[currentParams.harga]}`}
            className="inline-flex items-center gap-1.5 min-h-11 sm:min-h-0 px-3 py-2 sm:py-1.5 rounded-full bg-secondary text-[13px] leading-[18px] font-medium text-blue-deep hover:bg-blue-soft/60 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring cursor-pointer"
          >
            <span>{HARGA_LABEL[currentParams.harga]}</span>
            <X className="size-3.5 shrink-0" strokeWidth={1.75} aria-hidden="true" />
          </m.button>
        )}

        {currentParams.sumber !== "semua" && (
          <m.button
            key={`sumber-${currentParams.sumber}`}
            layout
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.92 }}
            transition={{ layout: layoutSpring, duration: 0.15 }}
            type="button"
            onClick={() =>
              applyUpdate({ ...currentParams, sumber: "semua", hal: 1 })
            }
            aria-label={`Hapus filter sumber ${SUMBER_LABEL[currentParams.sumber]}`}
            className="inline-flex items-center gap-1.5 min-h-11 sm:min-h-0 px-3 py-2 sm:py-1.5 rounded-full bg-secondary text-[13px] leading-[18px] font-medium text-blue-deep hover:bg-blue-soft/60 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring cursor-pointer"
          >
            <span>{SUMBER_LABEL[currentParams.sumber]}</span>
            <X className="size-3.5 shrink-0" strokeWidth={1.75} aria-hidden="true" />
          </m.button>
        )}
      </AnimatePresence>

      <button
        type="button"
        onClick={() =>
          applyUpdate({
            ...currentParams,
            kategori: [],
            harga: "semua",
            sumber: "semua",
            hal: 1,
          })
        }
        className="min-h-11 sm:min-h-0 text-[13px] leading-[18px] font-semibold text-primary hover:underline underline-offset-4 px-2 py-2 sm:py-1 rounded-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring cursor-pointer"
      >
        Hapus semua
      </button>
    </div>
  );
}
