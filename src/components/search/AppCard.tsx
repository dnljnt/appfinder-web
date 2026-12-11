import { ExternalLink, Star } from "lucide-react";
import { formatPrice, formatRating } from "@/lib/format";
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
    <article className="py-5 px-3 -mx-3 rounded-[16px] border-b border-border transition-colors duration-150 hover:bg-secondary">
      <div className="flex flex-col sm:flex-row sm:items-start gap-4">
        <div className="flex items-start gap-4 flex-1 min-w-0">
          <AppIcon src={app.icon_url} name={app.nama} />

          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2.5 flex-wrap">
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

              <span className="inline-flex items-center rounded-full bg-secondary px-2.5 py-0.5 text-[12px] leading-[16px] text-muted-foreground shrink-0">
                {app.sumber}
              </span>
            </div>

            <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-[14px] leading-[20px] text-muted-foreground">
              {categoryText && <span>{categoryText}</span>}

              <span className="inline-flex items-center gap-1 tabular-nums">
                {hasRating && (
                  <Star
                    className="size-3.5 fill-foreground text-foreground shrink-0"
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                )}
                <span>{ratingText}</span>
              </span>

              {app.installs && (
                <span className="tabular-nums">{app.installs} unduhan</span>
              )}
            </div>

            <p className="mt-1 sm:hidden text-[14px] leading-[20px] font-semibold text-foreground tabular-nums">
              {priceText}
            </p>

            <div className="mt-2">
              <Snippet text={app.cuplikan} />
            </div>

            <p className="hidden sm:block mt-2 text-[14px] leading-[20px] font-semibold text-foreground tabular-nums">
              {priceText}
            </p>
          </div>
        </div>

        <div className="shrink-0 sm:pt-0.5">
          <a
            href={app.store_url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Buka ${app.nama} di toko`}
            className="inline-flex items-center justify-center gap-1.5 h-11 sm:h-9 px-4 w-full sm:w-auto rounded-full bg-secondary text-primary text-[14px] leading-[20px] font-semibold transition-colors duration-150 hover:bg-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
          >
            <span>Buka di toko</span>
            <ExternalLink
              className="size-3.5 shrink-0"
              strokeWidth={1.75}
              aria-hidden="true"
            />
          </a>
        </div>
      </div>
    </article>
  );
}
