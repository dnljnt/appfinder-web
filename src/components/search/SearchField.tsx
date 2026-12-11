"use client";

import { useEffect, useId, useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { Search } from "lucide-react";
import { HOME_EXAMPLE_QUERIES } from "./constants";

type SearchFieldProps = {
  variant?: "home" | "results";
  defaultValue?: string;
};

export function SearchField({
  variant = "home",
  defaultValue = "",
}: SearchFieldProps) {
  const router = useRouter();
  const inputId = useId();
  const errorId = useId();

  const [query, setQuery] = useState(defaultValue);
  const [error, setError] = useState<string | null>(null);
  const [placeholderIndex, setPlaceholderIndex] = useState(0);

  useEffect(() => {
    if (variant !== "home") return;
    if (typeof window === "undefined") return;

    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (mediaQuery.matches) return;

    const interval = window.setInterval(() => {
      setPlaceholderIndex((prev) => (prev + 1) % HOME_EXAMPLE_QUERIES.length);
    }, 3500);

    return () => window.clearInterval(interval);
  }, [variant]);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const trimmed = query.trim();

    if (!trimmed) {
      setError("Tulis kebutuhanmu dulu");
      return;
    }

    setError(null);
    router.push(`/cari?q=${encodeURIComponent(trimmed)}`);
  }

  const isHome = variant === "home";
  const placeholder = isHome
    ? `${HOME_EXAMPLE_QUERIES[placeholderIndex]}…`
    : "Cari aplikasi berdasarkan kebutuhanmu…";

  return (
    <form onSubmit={handleSubmit} noValidate className="w-full">
      <label htmlFor={inputId} className="sr-only">
        Kebutuhanmu
      </label>

      <div
        className={[
          "flex items-center w-full rounded-full transition-colors duration-150",
          isHome ? "h-16 pl-5 pr-2.5 gap-3 bg-card" : "h-12 pl-4 pr-1.5 gap-2.5 border",
          isHome
            ? error
              ? "ring-4 ring-[#FFD1D6]/70"
              : "focus-within:ring-4 focus-within:ring-white/35"
            : error
              ? "bg-card border-destructive ring-4 ring-destructive/15"
              : "bg-secondary border-transparent focus-within:bg-card focus-within:border-primary focus-within:ring-4 focus-within:ring-primary/15",
        ].join(" ")}
      >
        <Search
          className="size-5 shrink-0 text-muted-foreground"
          strokeWidth={1.75}
          aria-hidden="true"
        />

        <input
          id={inputId}
          type="search"
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            if (error) setError(null);
          }}
          maxLength={200}
          placeholder={placeholder}
          aria-invalid={error ? "true" : undefined}
          aria-describedby={error ? errorId : undefined}
          className={[
            "flex-1 min-w-0 bg-transparent text-foreground placeholder:text-muted-foreground focus:outline-none",
            isHome
              ? "text-[18px] leading-[24px]"
              : "text-[16px] leading-[24px]",
          ].join(" ")}
        />

        <button
          type="submit"
          className={[
            "inline-flex items-center justify-center shrink-0 rounded-full blue-grad text-primary-foreground font-semibold text-[14px] leading-[20px] transition-[filter] duration-150 hover:brightness-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring cursor-pointer",
            isHome ? "h-11 px-6" : "h-9 px-5",
          ].join(" ")}
        >
          Cari
        </button>
      </div>

      {error && (
        <p
          id={errorId}
          role="alert"
          className={[
            "mt-2 px-4 text-[14px] leading-[20px]",
            isHome ? "text-[#FFD1D6]" : "text-destructive",
          ].join(" ")}
        >
          {error}
        </p>
      )}
    </form>
  );
}
