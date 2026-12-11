import { z } from "zod";

export const hargaFilterSchema = z.enum(["semua", "gratis", "berbayar"]);
export const sumberFilterSchema = z.enum(["semua", "play", "appstore"]);

export type HargaFilter = z.infer<typeof hargaFilterSchema>;
export type SumberFilter = z.infer<typeof sumberFilterSchema>;

export const searchParamsSchema = z.object({
  q: z.string().trim().min(1).max(200).catch(""),
  kategori: z
    .union([z.string(), z.array(z.string())])
    .optional()
    .transform((val) => {
      if (!val) return [];
      return Array.isArray(val) ? val : [val];
    }),
  harga: hargaFilterSchema.catch("semua"),
  sumber: sumberFilterSchema.catch("semua"),
  hal: z.coerce.number().int().min(1).catch(1),
});

export type SearchParams = z.infer<typeof searchParamsSchema>;

export const appResultSchema = z.object({
  doc_id: z.string(),
  nama: z.string(),
  sumber: z.enum(["Play Store", "App Store"]),
  kategori: z.string(),
  rating: z
    .number()
    .nullable()
    .optional()
    .transform((v) => v ?? null),
  installs: z
    .string()
    .nullable()
    .optional()
    .transform((v) => v ?? null),
  harga: z.number(),
  gratis: z.boolean(),
  icon_url: z.string(),
  store_url: z.string(),
  cuplikan: z.string(),
  skor: z.number(),
});

export type AppResult = z.infer<typeof appResultSchema>;

export const searchResponseSchema = z.object({
  query: z.string(),
  total: z.number().int().nonnegative(),
  hal: z.number().int().positive(),
  ukuran: z.number().int().positive(),
  versi_korpus: z.string(),
  waktu_ms: z.number().nonnegative(),
  hasil: z.array(appResultSchema),
});

export type SearchResponse = z.infer<typeof searchResponseSchema>;

export const kategoriItemSchema = z.object({
  nama: z.string(),
  jumlah: z.number().int().nonnegative(),
});

export const kategoriResponseSchema = z.array(kategoriItemSchema);

export type KategoriItem = z.infer<typeof kategoriItemSchema>;
