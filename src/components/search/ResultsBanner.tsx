"use client";

import { useEffect, useRef, useState } from "react";
import {
  animate,
  AnimatePresence,
  m,
  useReducedMotion,
} from "motion/react";
import { softSpring } from "@/lib/motion";

type ResultsBannerProps = {
  total: number;
  query: string;
};

export function ResultsBanner({ total, query }: ResultsBannerProps) {
  const shouldReduceMotion = useReducedMotion();
  const prevTotalRef = useRef(total);
  const [displayTotal, setDisplayTotal] = useState(total);

  useEffect(() => {
    if (shouldReduceMotion) {
      prevTotalRef.current = total;
      return;
    }

    const from = prevTotalRef.current;
    prevTotalRef.current = total;
    if (from === total) return;

    const controls = animate(from, total, {
      ...softSpring,
      onUpdate: (latest) => setDisplayTotal(Math.round(latest)),
    });

    return () => controls.stop();
  }, [total, shouldReduceMotion]);

  return (
    <section
      aria-live="polite"
      className="results-banner rounded-[28px] p-5 sm:p-6 text-white mb-6"
    >
      <h1 className="text-[26px] leading-[30px] sm:text-[36px] sm:leading-[40px] font-semibold tracking-[-0.02em] tabular-nums">
        {shouldReduceMotion ? total : displayTotal} aplikasi
      </h1>

      <AnimatePresence mode="wait" initial={false}>
        <m.p
          key={query}
          initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 4 }}
          animate={{ opacity: 1, y: 0 }}
          exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -4 }}
          transition={{ duration: 0.15 }}
          className="font-serif italic text-[20px] leading-[26px] sm:text-[28px] sm:leading-[34px] text-white/95 mt-0.5 break-words"
        >
          untuk “{query}”
        </m.p>
      </AnimatePresence>
    </section>
  );
}
