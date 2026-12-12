"use client";

import { useEffect, useId, useState, type FormEvent } from "react";
import { AnimatePresence, m, useReducedMotion } from "motion/react";
import { Loader2, Search } from "lucide-react";
import { snappySpring, softSpring } from "@/lib/motion";
import { HOME_EXAMPLE_QUERIES } from "./constants";
import { useSearchNavigation } from "./SearchTransitionContext";

type SearchFieldProps = {
  variant?: "home" | "results";
  defaultValue?: string;
};

export function SearchField({
  variant = "home",
  defaultValue = "",
}: SearchFieldProps) {
  const { isPending, navigate } = useSearchNavigation();
  const inputId = useId();
  const errorId = useId();
  const shouldReduceMotion = useReducedMotion();

  const [query, setQuery] = useState(defaultValue);
  const [error, setError] = useState<string | null>(null);
  const [placeholderIndex, setPlaceholderIndex] = useState(0);

  useEffect(() => {
    if (variant !== "home" || shouldReduceMotion) return;

    const interval = window.setInterval(() => {
      setPlaceholderIndex((prev) => (prev + 1) % HOME_EXAMPLE_QUERIES.length);
    }, 3500);

    return () => window.clearInterval(interval);
  }, [variant, shouldReduceMotion]);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const trimmed = query.trim();

    if (!trimmed) {
      setError("Tulis kebutuhanmu dulu");
      return;
    }

    setError(null);
    navigate(`/cari?q=${encodeURIComponent(trimmed)}`);
  }

  const isHome = variant === "home";
  const currentPlaceholder = `${HOME_EXAMPLE_QUERIES[shouldReduceMotion ? 0 : placeholderIndex]}…`;

  return (
    <form onSubmit={handleSubmit} noValidate className="w-full">
      <label htmlFor={inputId} className="sr-only">
        Kebutuhanmu
      </label>

      <div
        className={[
          "flex items-center w-full rounded-full transition-colors duration-150",
          isHome
            ? "h-14 sm:h-[60px] lg:h-16 pl-4 sm:pl-5 pr-1.5 sm:pr-2 gap-2.5 sm:gap-3 bg-card"
            : "h-12 pl-4 pr-0.5 sm:pr-1.5 gap-2.5 border",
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

        <div className="relative flex-1 min-w-0 flex items-center">
          <input
            id={inputId}
            type="search"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              if (error) setError(null);
            }}
            maxLength={200}
            placeholder={
              isHome && !shouldReduceMotion
                ? undefined
                : isHome
                  ? `${HOME_EXAMPLE_QUERIES[0]}…`
                  : "Cari aplikasi berdasarkan kebutuhanmu…"
            }
            aria-invalid={error ? "true" : undefined}
            aria-describedby={error ? errorId : undefined}
            className={[
              "w-full min-w-0 bg-transparent text-foreground placeholder:text-muted-foreground focus:outline-none",
              isHome
                ? "text-[16px] sm:text-[18px] leading-[24px]"
                : "text-[16px] leading-[24px]",
            ].join(" ")}
          />

          {isHome && !shouldReduceMotion && !query && (
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 flex items-center overflow-hidden"
            >
              <AnimatePresence mode="wait" initial={false}>
                <m.span
                  key={placeholderIndex}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={softSpring}
                  className="truncate text-[16px] sm:text-[18px] leading-[24px] text-muted-foreground"
                >
                  {currentPlaceholder}
                </m.span>
              </AnimatePresence>
            </div>
          )}
        </div>

        <m.button
          type="submit"
          whileTap={{ scale: 0.96 }}
          transition={snappySpring}
          disabled={isPending}
          className={[
            "inline-flex items-center justify-center gap-1.5 shrink-0 rounded-full blue-grad text-primary-foreground font-semibold text-[14px] leading-[20px] transition-[filter] duration-150 hover:brightness-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring cursor-pointer disabled:opacity-80",
            isHome ? "h-11 px-5 sm:px-6" : "h-11 sm:h-9 px-5",
          ].join(" ")}
        >
          {isPending && (
            <Loader2
              className="size-4 motion-safe:animate-spin shrink-0"
              strokeWidth={2}
              aria-hidden="true"
            />
          )}
          <span>Cari</span>
        </m.button>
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
