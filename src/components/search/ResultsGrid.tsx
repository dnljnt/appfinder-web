"use client";

import { AnimatePresence, m } from "motion/react";
import { layoutSpring, softSpring } from "@/lib/motion";
import type { AppResult } from "@/lib/schemas";
import { AppCard } from "./AppCard";
import { useSearchNavigation } from "./SearchTransitionContext";

type ResultsGridProps = {
  apps: AppResult[];
};

export function ResultsGrid({ apps }: ResultsGridProps) {
  const { isPending } = useSearchNavigation();

  return (
    <m.div
      animate={{ opacity: isPending ? 0.6 : 1 }}
      transition={{ duration: 0.15 }}
      className="grid grid-cols-1 sm:grid-cols-2 gap-4"
    >
      <AnimatePresence mode="popLayout" initial={true}>
        {apps.map((app, idx) => (
          <m.div
            key={app.doc_id}
            layout
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{
              opacity: 0,
              scale: 0.96,
              transition: { duration: 0.15 },
            }}
            transition={{
              layout: layoutSpring,
              opacity: { ...softSpring, delay: Math.min(idx, 11) * 0.04 },
              y: { ...softSpring, delay: Math.min(idx, 11) * 0.04 },
            }}
            className="min-w-0"
          >
            <AppCard app={app} />
          </m.div>
        ))}
      </AnimatePresence>
    </m.div>
  );
}
