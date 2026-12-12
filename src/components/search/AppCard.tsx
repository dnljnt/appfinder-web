"use client";

import { m } from "motion/react";
import { ExternalLink, Star } from "lucide-react";
import { formatPrice, formatRating } from "@/lib/format";
import { snappySpring, softSpring } from "@/lib/motion";
import type { AppResult } from "@/lib/schemas";
import { AppIcon } from "./AppIcon";
import { Snippet } from "./Snippet";

type AppCardProps = {
  app: AppResult;
};

export function AppCard({ app }: AppCardProps) {
  const hasRating = app.rating != null && app.rating > 0;
  const ratingText = formatRating(app.rating);
  const priceText = formatPrice(app.harga, app.gratis, app.sumber);
  const categoryText = app.kategori.trim();

  return (
    <m.article
      whileHover={{ y: -2, transition: softSpring }}
      whileTap={{ scale: 0.98, transition: snappySpring }}
      className="h-full p-4 rounded-[24px] bg-card border border-border flex flex-col gap-3 transition-[border-color,box-shadow] duration-150 hover:border-blue-soft hover:shadow-[0_8px_24px_rgba(43,99,240,0.12)]"
    >
      <div className="flex items-start gap-3.5 min-w-0">
        <AppIcon src={app.icon_url} name={app.nama} />

        <div className="flex-1 min-w-0">
          <h2 className="text-[17px] leading-[24px] font-semibold text-foreground truncate">
            <a
              href={app.store_url}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-primary hover:underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring rounded-[4px]"
            >
              {app.nama}
            </a>
          </h2>

          <div className="mt-1 flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center rounded-full bg-secondary px-2.5 py-0.5 text-[12px] leading-[16px] font-medium text-blue-deep shrink-0">
              {app.sumber}
            </span>
            {categoryText && (
              <span className="text-[13px] leading-[18px] text-muted-foreground truncate">
                {categoryText}
              </span>
            )}
          </div>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[14px] leading-[20px]">
        <span className="inline-flex items-center gap-1 tabular-nums">
          {hasRating && (
            <Star
              className="size-3.5 fill-star text-star shrink-0"
              strokeWidth={1.75}
              aria-hidden="true"
            />
          )}
          <span
            className={
              hasRating
                ? "font-semibold text-foreground"
                : "text-muted-foreground"
            }
          >
            {ratingText}
          </span>
        </span>

        {app.installs && (
          <span className="text-muted-foreground tabular-nums">
            {app.installs} unduhan
          </span>
        )}
      </div>

      <Snippet text={app.cuplikan} />

      <div className="mt-auto pt-1 flex items-center justify-between gap-3">
        <span className="inline-flex items-center rounded-full bg-secondary px-3 py-1 text-[14px] leading-[20px] font-semibold text-blue-deep tabular-nums">
          {priceText}
        </span>

        <m.a
          href={app.store_url}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Buka ${app.nama} di toko`}
          whileTap={{ scale: 0.96 }}
          transition={snappySpring}
          className="inline-flex items-center justify-center gap-1.5 h-11 sm:h-9 px-4 rounded-full blue-grad text-white text-[14px] leading-[20px] font-semibold transition-[filter] duration-150 hover:brightness-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring shrink-0"
        >
          <span>Buka di toko</span>
          <ExternalLink
            className="size-3.5 shrink-0"
            strokeWidth={1.75}
            aria-hidden="true"
          />
        </m.a>
      </div>
    </m.article>
  );
}
