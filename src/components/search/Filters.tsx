"use client";

import { useEffect, useId, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, m } from "motion/react";
import {
  Check,
  ChevronDown,
  SlidersHorizontal,
  X,
} from "lucide-react";
import { snappySpring, softSpring } from "@/lib/motion";
import type {
  HargaFilter,
  KategoriItem,
  SearchParams,
  SumberFilter,
} from "@/lib/schemas";
import { buildSearchUrl } from "@/lib/search-url";
import { useSearchNavigation } from "./SearchTransitionContext";

type FiltersProps = {
  categories: KategoriItem[];
  currentParams: SearchParams;
};

type FilterSection = "all" | "harga" | "sumber" | "kategori";

const HARGA_OPTIONS: { value: HargaFilter; label: string }[] = [
  { value: "semua", label: "Semua" },
  { value: "gratis", label: "Gratis" },
  { value: "berbayar", label: "Berbayar" },
];

const SUMBER_OPTIONS: { value: SumberFilter; label: string }[] = [
  { value: "semua", label: "Semua" },
  { value: "play", label: "Play Store" },
  { value: "appstore", label: "App Store" },
];

const INITIAL_CATEGORY_LIMIT = 8;

function FilterGroups({
  categories,
  currentParams,
  onUpdate,
  focusSection,
  idPrefix,
}: {
  categories: KategoriItem[];
  currentParams: SearchParams;
  onUpdate: (next: SearchParams) => void;
  focusSection?: FilterSection;
  idPrefix: string;
}) {
  const [showAllCategories, setShowAllCategories] = useState(false);
  const hargaRef = useRef<HTMLDivElement>(null);
  const sumberRef = useRef<HTMLDivElement>(null);
  const kategoriRef = useRef<HTMLFieldSetElement>(null);

  useEffect(() => {
    if (!focusSection || focusSection === "all") return;
    const target =
      focusSection === "harga"
        ? hargaRef.current
        : focusSection === "sumber"
          ? sumberRef.current
          : kategoriRef.current;
    target?.scrollIntoView({ behavior: "smooth", block: "start" });
  }, [focusSection]);

  const visibleCategories = showAllCategories
    ? categories
    : categories.slice(0, INITIAL_CATEGORY_LIMIT);
  const hasMoreCategories = categories.length > INITIAL_CATEGORY_LIMIT;

  function toggleCategory(nama: string) {
    const exists = currentParams.kategori.includes(nama);
    const nextKategori = exists
      ? currentParams.kategori.filter((k) => k !== nama)
      : [...currentParams.kategori, nama];

    onUpdate({
      ...currentParams,
      kategori: nextKategori,
      hal: 1,
    });
  }

  return (
    <div className="flex flex-col gap-5">
      <div ref={hargaRef}>
        <p
          id={`${idPrefix}-harga-label`}
          className="text-[14px] leading-[20px] font-semibold text-foreground mb-2.5"
        >
          Harga
        </p>
        <div
          role="radiogroup"
          aria-labelledby={`${idPrefix}-harga-label`}
          className="flex flex-wrap gap-1.5"
        >
          {HARGA_OPTIONS.map((opt) => {
            const checked = currentParams.harga === opt.value;
            return (
              <button
                key={opt.value}
                type="button"
                role="radio"
                aria-checked={checked}
                onClick={() =>
                  onUpdate({ ...currentParams, harga: opt.value, hal: 1 })
                }
                className={[
                  "relative min-h-11 lg:min-h-0 px-3.5 py-2 lg:py-1.5 rounded-full text-[13px] leading-[18px] font-semibold transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring cursor-pointer",
                  checked
                    ? "text-white"
                    : "bg-secondary text-blue-deep hover:bg-blue-soft/60",
                ].join(" ")}
              >
                {checked && (
                  <m.span
                    layoutId={`${idPrefix}-harga-thumb`}
                    transition={snappySpring}
                    aria-hidden="true"
                    className="absolute inset-0 rounded-full blue-grad"
                  />
                )}
                <span className="relative z-10">{opt.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div ref={sumberRef}>
        <p
          id={`${idPrefix}-sumber-label`}
          className="text-[14px] leading-[20px] font-semibold text-foreground mb-2.5"
        >
          Sumber
        </p>
        <div
          role="radiogroup"
          aria-labelledby={`${idPrefix}-sumber-label`}
          className="flex flex-wrap gap-1.5"
        >
          {SUMBER_OPTIONS.map((opt) => {
            const checked = currentParams.sumber === opt.value;
            return (
              <button
                key={opt.value}
                type="button"
                role="radio"
                aria-checked={checked}
                onClick={() =>
                  onUpdate({ ...currentParams, sumber: opt.value, hal: 1 })
                }
                className={[
                  "relative min-h-11 lg:min-h-0 px-3.5 py-2 lg:py-1.5 rounded-full text-[13px] leading-[18px] font-semibold transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring cursor-pointer",
                  checked
                    ? "text-white"
                    : "bg-secondary text-blue-deep hover:bg-blue-soft/60",
                ].join(" ")}
              >
                {checked && (
                  <m.span
                    layoutId={`${idPrefix}-sumber-thumb`}
                    transition={snappySpring}
                    aria-hidden="true"
                    className="absolute inset-0 rounded-full blue-grad"
                  />
                )}
                <span className="relative z-10">{opt.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {categories.length > 0 && (
        <fieldset ref={kategoriRef}>
          <legend className="text-[14px] leading-[20px] font-semibold text-foreground mb-2.5">
            Kategori
          </legend>
          <div
            className={[
              "flex flex-wrap gap-1.5",
              showAllCategories ? "max-h-[240px] overflow-y-auto pr-1" : "",
            ].join(" ")}
          >
            {visibleCategories.map((cat) => {
              const checked = currentParams.kategori.includes(cat.nama);
              return (
                <m.label
                  key={cat.nama}
                  whileTap={{ scale: 0.96 }}
                  transition={snappySpring}
                  className={[
                    "inline-flex items-center gap-1.5 min-h-11 lg:min-h-0 px-3 py-2 lg:py-1.5 rounded-full text-[13px] leading-[18px] font-medium transition-colors duration-150 cursor-pointer select-none focus-within:ring-2 focus-within:ring-ring focus-within:ring-offset-2",
                    checked
                      ? "blue-grad text-white"
                      : "bg-secondary text-blue-deep hover:bg-blue-soft/60",
                  ].join(" ")}
                >
                  <input
                    type="checkbox"
                    checked={checked}
                    onChange={() => toggleCategory(cat.nama)}
                    className="sr-only"
                  />
                  {checked && (
                    <m.span
                      initial={{ scale: 0.5, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      transition={snappySpring}
                      aria-hidden="true"
                      className="inline-flex"
                    >
                      <Check className="size-3.5 shrink-0" strokeWidth={2.25} />
                    </m.span>
                  )}
                  <span>{cat.nama.trim()}</span>
                </m.label>
              );
            })}
          </div>
          {hasMoreCategories && (
            <button
              type="button"
              onClick={() => setShowAllCategories((prev) => !prev)}
              className="mt-2.5 text-[13px] leading-[18px] font-semibold text-primary hover:underline underline-offset-4 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring rounded-[4px]"
            >
              {showAllCategories ? "Tampilkan lebih sedikit" : "Lihat semua"}
            </button>
          )}
        </fieldset>
      )}
    </div>
  );
}

export function DesktopFilters({ categories, currentParams }: FiltersProps) {
  const { navigate } = useSearchNavigation();
  const idPrefix = useId();

  const hasFilters =
    currentParams.kategori.length > 0 ||
    currentParams.harga !== "semua" ||
    currentParams.sumber !== "semua";

  function handleUpdate(next: SearchParams) {
    navigate(buildSearchUrl(next), { scroll: false });
  }

  return (
    <aside
      aria-label="Filter pencarian"
      className="hidden lg:block w-[280px] shrink-0 sticky top-24 bg-card border border-border rounded-[24px] p-5"
    >
      <div className="flex items-center justify-between gap-2 mb-5">
        <h2 className="text-[16px] leading-[24px] font-semibold text-foreground">
          Filter
        </h2>
        {hasFilters && (
          <button
            type="button"
            onClick={() =>
              handleUpdate({
                ...currentParams,
                kategori: [],
                harga: "semua",
                sumber: "semua",
                hal: 1,
              })
            }
            className="text-[13px] leading-[18px] font-semibold text-primary hover:underline underline-offset-4 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring rounded-[4px]"
          >
            Hapus filter
          </button>
        )}
      </div>

      <FilterGroups
        categories={categories}
        currentParams={currentParams}
        onUpdate={handleUpdate}
        idPrefix={idPrefix}
      />
    </aside>
  );
}

export function MobileFilterPills({ categories, currentParams }: FiltersProps) {
  const { navigate } = useSearchNavigation();
  const idPrefix = useId();
  const [open, setOpen] = useState(false);
  const [section, setSection] = useState<FilterSection>("all");

  useEffect(() => {
    if (!open) return;
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setOpen(false);
      }
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  const activeCount =
    currentParams.kategori.length +
    (currentParams.harga !== "semua" ? 1 : 0) +
    (currentParams.sumber !== "semua" ? 1 : 0);

  function openAt(target: FilterSection) {
    setSection(target);
    setOpen(true);
  }

  function handleUpdate(next: SearchParams) {
    navigate(buildSearchUrl(next), { scroll: false });
  }

  const pillBase =
    "snap-start inline-flex items-center justify-center gap-1.5 h-11 px-3.5 shrink-0 rounded-full text-[13px] leading-[18px] font-semibold transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring cursor-pointer";

  return (
    <>
      <div className="lg:hidden flex items-center gap-2 overflow-x-auto snap-x snap-mandatory pb-0.5 pr-6 [mask-image:linear-gradient(to_right,black_calc(100%-20px),transparent)]">
        <button
          type="button"
          onClick={() => openAt("all")}
          aria-expanded={open}
          className={[
            pillBase,
            activeCount > 0
              ? "blue-grad text-white"
              : "bg-card border border-border text-foreground",
          ].join(" ")}
        >
          <SlidersHorizontal className="size-3.5 shrink-0" strokeWidth={1.75} aria-hidden="true" />
          <span>Filter{activeCount > 0 ? ` (${activeCount})` : ""}</span>
        </button>

        <button
          type="button"
          onClick={() => openAt("harga")}
          className={[
            pillBase,
            currentParams.harga !== "semua"
              ? "blue-grad text-white"
              : "bg-card border border-border text-foreground",
          ].join(" ")}
        >
          <span>Harga</span>
          <ChevronDown className="size-3.5 shrink-0" strokeWidth={1.75} aria-hidden="true" />
        </button>

        <button
          type="button"
          onClick={() => openAt("sumber")}
          className={[
            pillBase,
            currentParams.sumber !== "semua"
              ? "blue-grad text-white"
              : "bg-card border border-border text-foreground",
          ].join(" ")}
        >
          <span>Sumber</span>
          <ChevronDown className="size-3.5 shrink-0" strokeWidth={1.75} aria-hidden="true" />
        </button>

        <button
          type="button"
          onClick={() => openAt("kategori")}
          className={[
            pillBase,
            currentParams.kategori.length > 0
              ? "blue-grad text-white"
              : "bg-card border border-border text-foreground",
          ].join(" ")}
        >
          <span>Kategori</span>
          <ChevronDown className="size-3.5 shrink-0" strokeWidth={1.75} aria-hidden="true" />
        </button>
      </div>

      {typeof document !== "undefined" &&
        createPortal(
          <AnimatePresence>
            {open && (
              <div
                role="dialog"
                aria-modal="true"
                aria-label="Filter pencarian"
                className="fixed inset-0 z-50 lg:hidden flex flex-col justify-end"
              >
                <m.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.15 }}
                  className="fixed inset-0 bg-foreground/30"
                  onClick={() => setOpen(false)}
                  aria-hidden="true"
                />

                <m.div
                  initial={{ y: "100%" }}
                  animate={{ y: 0 }}
                  exit={{ y: "100%" }}
                  transition={softSpring}
                  style={{ paddingBottom: "env(safe-area-inset-bottom)" }}
                  className="relative z-10 bg-card rounded-t-[28px] shadow-[0_8px_30px_rgba(0,0,0,0.12)] max-h-[85vh] flex flex-col"
                >
                  <div className="flex items-center justify-between px-5 py-4 border-b border-border">
                    <h2 className="text-[16px] leading-[24px] font-semibold text-foreground">
                      Filter
                    </h2>
                    <button
                      type="button"
                      onClick={() => setOpen(false)}
                      aria-label="Tutup filter"
                      className="size-11 inline-flex items-center justify-center rounded-full text-muted-foreground hover:bg-secondary hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring cursor-pointer"
                    >
                      <X className="size-5" strokeWidth={1.75} />
                    </button>
                  </div>

                  <div className="overflow-y-auto px-5 py-5">
                    <FilterGroups
                      categories={categories}
                      currentParams={currentParams}
                      onUpdate={handleUpdate}
                      focusSection={section}
                      idPrefix={idPrefix}
                    />
                  </div>

                  <div className="px-5 py-4 border-t border-border bg-card">
                    <button
                      type="button"
                      onClick={() => setOpen(false)}
                      className="w-full h-11 rounded-full blue-grad text-white text-[14px] leading-[20px] font-semibold hover:brightness-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring cursor-pointer"
                    >
                      Tampilkan hasil
                    </button>
                  </div>
                </m.div>
              </div>
            )}
          </AnimatePresence>,
          document.body
        )}
    </>
  );
}
