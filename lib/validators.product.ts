import { z } from "zod";

export const productSchema = z.object({
  name: z.string().min(3, "Минимум 3 символа"),
  type: z.literal("product").default("product"),
  description_short: z.string().min(10, "Слишком коротко").max(300, "Слишком длинно"),
  description_long: z.string().min(30, "Слишком коротко"),
  code: z.string().min(2, "Укажи артикул").max(64),
  unit: z.coerce.number().int().positive(),
  category: z.coerce.number().int().positive(),
  cashback_type: z.enum(["lcard_cashback", "none"]).default("lcard_cashback"),
  seo_title: z.string().max(70).optional().default(""),
  seo_description: z.string().max(160).optional().default(""),
  seo_keywords: z.array(z.string().min(1)).default([]),
  global_category_id: z.coerce.number().int().optional().default(0),
  marketplace_price: z.coerce.number().min(0),
  chatting_percent: z.coerce.number().min(0).max(100).default(0),
  address: z.string().optional().default(""),
  latitude: z.coerce.number().optional().default(0),
  longitude: z.coerce.number().optional().default(0)
});

export type ProductFormValues = z.infer<typeof productSchema>;
