"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Check, SlidersHorizontal, X } from "lucide-react";
import type {
  HargaFilter,
  KategoriItem,
  SearchParams,
  SumberFilter,
} from "@/lib/schemas";
import { buildSearchUrl } from "@/lib/search-url";

type FiltersProps = {
  categories: KategoriItem[];
  currentParams: SearchParams;
};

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
}: {
  categories: KategoriItem[];
  currentParams: SearchParams;
  onUpdate: (next: SearchParams) => void;
}) {
  const [showAllCategories, setShowAllCategories] = useState(false);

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
    <div className="flex flex-col gap-6">
      {categories.length > 0 && (
        <fieldset>
          <legend className="text-[14px] leading-[20px] font-semibold text-foreground mb-2.5">
            Kategori
          </legend>
          <div className="flex flex-col gap-2">
            {visibleCategories.map((cat) => {
              const checked = currentParams.kategori.includes(cat.nama);
              return (
                <label
                  key={cat.nama}
                  className="flex items-center justify-between gap-2 text-[14px] leading-[20px] text-foreground cursor-pointer select-none py-0.5"
                >
                  <span className="flex items-center gap-2.5 min-w-0">
                    <input
                      type="checkbox"
                      checked={checked}
                      onChange={() => toggleCategory(cat.nama)}
                      className="sr-only peer"
                    />
                    <span
                      aria-hidden="true"
                      className={[
                        "size-4 shrink-0 rounded-[4px] border flex items-center justify-center transition-colors duration-150 peer-focus-visible:ring-2 peer-focus-visible:ring-ring peer-focus-visible:ring-offset-2",
                        checked
                          ? "bg-primary border-primary text-primary-foreground"
                          : "bg-card border-input",
                      ].join(" ")}
                    >
                      {checked && (
                        <Check className="size-3" strokeWidth={2.5} />
                      )}
                    </span>
                    <span className="truncate">{cat.nama.trim()}</span>
                  </span>
                  <span className="text-[13px] leading-[18px] text-muted-foreground tabular-nums shrink-0">
                    {cat.jumlah}
                  </span>
                </label>
              );
            })}
          </div>
          {hasMoreCategories && (
            <button
              type="button"
              onClick={() => setShowAllCategories((prev) => !prev)}
              className="mt-2.5 text-[13px] leading-[18px] font-medium text-primary hover:underline underline-offset-4 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring rounded-[3px]"
            >
              {showAllCategories ? "Tampilkan lebih sedikit" : "Tampilkan semua"}
            </button>
          )}
        </fieldset>
      )}

      <fieldset>
        <legend className="text-[14px] leading-[20px] font-semibold text-foreground mb-2.5">
          Harga
        </legend>
        <div className="flex flex-col gap-2">
          {HARGA_OPTIONS.map((opt) => {
            const checked = currentParams.harga === opt.value;
            return (
              <label
                key={opt.value}
                className="flex items-center gap-2.5 text-[14px] leading-[20px] text-foreground cursor-pointer select-none py-0.5"
              >
                <input
                  type="radio"
                  name="filter-harga"
                  value={opt.value}
                  checked={checked}
                  onChange={() =>
                    onUpdate({ ...currentParams, harga: opt.value, hal: 1 })
                  }
                  className="sr-only peer"
                />
                <span
                  aria-hidden="true"
                  className={[
                    "size-4 shrink-0 rounded-full border flex items-center justify-center transition-colors duration-150 peer-focus-visible:ring-2 peer-focus-visible:ring-ring peer-focus-visible:ring-offset-2",
                    checked
                      ? "border-primary bg-card"
                      : "border-input bg-card",
                  ].join(" ")}
                >
                  {checked && (
                    <span className="size-2 rounded-full bg-primary" />
                  )}
                </span>
                <span>{opt.label}</span>
              </label>
            );
          })}
        </div>
      </fieldset>

      <fieldset>
        <legend className="text-[14px] leading-[20px] font-semibold text-foreground mb-2.5">
          Sumber
        </legend>
        <div className="flex flex-col gap-2">
          {SUMBER_OPTIONS.map((opt) => {
            const checked = currentParams.sumber === opt.value;
            return (
              <label
                key={opt.value}
                className="flex items-center gap-2.5 text-[14px] leading-[20px] text-foreground cursor-pointer select-none py-0.5"
              >
                <input
                  type="radio"
                  name="filter-sumber"
                  value={opt.value}
                  checked={checked}
                  onChange={() =>
                    onUpdate({ ...currentParams, sumber: opt.value, hal: 1 })
                  }
                  className="sr-only peer"
                />
                <span
                  aria-hidden="true"
                  className={[
                    "size-4 shrink-0 rounded-full border flex items-center justify-center transition-colors duration-150 peer-focus-visible:ring-2 peer-focus-visible:ring-ring peer-focus-visible:ring-offset-2",
                    checked
                      ? "border-primary bg-card"
                      : "border-input bg-card",
                  ].join(" ")}
                >
                  {checked && (
                    <span className="size-2 rounded-full bg-primary" />
                  )}
                </span>
                <span>{opt.label}</span>
              </label>
            );
          })}
        </div>
      </fieldset>
    </div>
  );
}

export function DesktopFilters({ categories, currentParams }: FiltersProps) {
  const router = useRouter();

  function handleUpdate(next: SearchParams) {
    router.push(buildSearchUrl(next), { scroll: false });
  }

  return (
    <aside aria-label="Filter pencarian" className="hidden md:block w-[240px] shrink-0">
      <FilterGroups
        categories={categories}
        currentParams={currentParams}
        onUpdate={handleUpdate}
      />
    </aside>
  );
}

export function MobileFilterButton({ categories, currentParams }: FiltersProps) {
  const router = useRouter();
  const [open, setOpen] = useState(false);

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

  function handleUpdate(next: SearchParams) {
    router.push(buildSearchUrl(next), { scroll: false });
  }

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-expanded={open}
        className="md:hidden inline-flex items-center justify-center gap-2 h-12 px-3.5 shrink-0 rounded-[8px] border border-input bg-secondary text-secondary-foreground text-[14px] leading-[20px] font-medium transition-colors duration-150 hover:bg-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring cursor-pointer"
      >
        <SlidersHorizontal
          className="size-4 shrink-0"
          strokeWidth={1.75}
          aria-hidden="true"
        />
        <span>Filter{activeCount > 0 ? ` (${activeCount})` : ""}</span>
      </button>

      {open && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Filter pencarian"
          className="fixed inset-0 z-50 md:hidden flex flex-col justify-end"
        >
          <div
            className="fixed inset-0 bg-foreground/30"
            onClick={() => setOpen(false)}
            aria-hidden="true"
          />

          <div className="relative z-10 bg-card rounded-t-[16px] shadow-[0_8px_24px_rgba(28,32,39,0.12)] max-h-[85vh] flex flex-col">
            <div className="flex items-center justify-between px-5 py-4 border-b border-border">
              <h2 className="text-[16px] leading-[24px] font-semibold text-foreground">
                Filter
              </h2>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Tutup filter"
                className="size-9 inline-flex items-center justify-center rounded-[8px] text-muted-foreground hover:bg-accent hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring cursor-pointer"
              >
                <X className="size-5" strokeWidth={1.75} />
              </button>
            </div>

            <div className="overflow-y-auto px-5 py-5">
              <FilterGroups
                categories={categories}
                currentParams={currentParams}
                onUpdate={handleUpdate}
              />
            </div>

            <div className="px-5 py-4 border-t border-border bg-card">
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="w-full h-11 rounded-[8px] bg-primary text-primary-foreground text-[14px] leading-[20px] font-medium hover:bg-primary/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring cursor-pointer"
              >
                Tampilkan hasil
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
