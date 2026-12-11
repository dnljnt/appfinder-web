import type { AppResult } from "./schemas";

/**
 * Formats an app rating using a decimal comma (e.g. "4,7").
 * Returns "Belum ada rating" when rating is missing or zero.
 */
export function formatRating(rating: number | null | undefined): string {
  if (rating == null || rating <= 0) {
    return "Belum ada rating";
  }
  return rating.toFixed(1).replace(".", ",");
}

/**
 * Formats an app price.
 * Uses Rupiah for Play Store or prices >= 1000, and US dollars otherwise.
 */
export function formatPrice(
  harga: number,
  gratis: boolean,
  sumber: AppResult["sumber"]
): string {
  if (gratis || harga <= 0) {
    return "Gratis";
  }

  if (sumber === "Play Store" || harga >= 1000) {
    return `Rp${Math.round(harga).toLocaleString("id-ID")}`;
  }

  return `$${harga.toFixed(2)}`;
}
