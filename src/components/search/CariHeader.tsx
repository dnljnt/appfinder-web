"use client";

import { useEffect, useRef, useState, ViewTransition } from "react";
import Link from "next/link";
import { m, useMotionValueEvent, useScroll } from "motion/react";
import { Search } from "lucide-react";
import { softSpring } from "@/lib/motion";
import type { KategoriItem, SearchParams } from "@/lib/schemas";
import { SearchField } from "./SearchField";
import { MobileFilterPills } from "./Filters";

type CariHeaderProps = {
  categories: KategoriItem[];
  currentParams: SearchParams;
};

export function CariHeader({ categories, currentParams }: CariHeaderProps) {
  const { scrollY } = useScroll();
  const lastScrollY = useRef(0);
  const [hiddenOnMobile, setHiddenOnMobile] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 767px)");
    const update = () => setIsMobile(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  useMotionValueEvent(scrollY, "change", (latest) => {
    if (!isMobile) {
      if (hiddenOnMobile) setHiddenOnMobile(false);
      lastScrollY.current = latest;
      return;
    }

    const diff = latest - lastScrollY.current;
    if (latest > 64 && diff > 4) {
      setHiddenOnMobile(true);
    } else if (diff < -4 || latest <= 16) {
      setHiddenOnMobile(false);
    }
    lastScrollY.current = latest;
  });

  return (
    <m.header
      animate={{ y: isMobile && hiddenOnMobile ? "-100%" : 0 }}
      transition={softSpring}
      style={{ paddingTop: "env(safe-area-inset-top)" }}
      className="sticky top-0 z-40 w-full border-b border-border bg-card/80 backdrop-blur-md"
    >
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-3 flex flex-col gap-3">
        <div className="flex flex-col gap-3 md:grid md:grid-cols-[1fr_minmax(0,640px)_1fr] md:items-center md:gap-4">
          <div className="flex items-center justify-start">
            <ViewTransition name="logo">
              <Link
                href="/"
                className="inline-flex items-center gap-2.5 shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring rounded-[10px]"
              >
                <span
                  aria-hidden="true"
                  className="size-9 rounded-[10px] blue-grad text-white flex items-center justify-center shrink-0"
                >
                  <Search className="size-5" strokeWidth={1.75} />
                </span>
                <span className="text-[18px] leading-[24px] font-semibold tracking-[-0.02em] text-foreground">
                  AppFinder
                </span>
              </Link>
            </ViewTransition>
          </div>

          <ViewTransition name="search-field">
            <div className="w-full max-w-[640px] mx-auto">
              <SearchField
                key={currentParams.q}
                variant="results"
                defaultValue={currentParams.q}
              />
            </div>
          </ViewTransition>

          <div className="hidden md:block" aria-hidden="true" />
        </div>

        {currentParams.q && (
          <MobileFilterPills
            categories={categories}
            currentParams={currentParams}
          />
        )}
      </div>
    </m.header>
  );
}
