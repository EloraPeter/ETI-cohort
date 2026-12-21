import { z } from "zod";

export const listingFields = z.object({
  listing_status: z.enum(["draft", "open", "soon", "full", "coming", "completed"]).optional(),
  listing_program: z.string().trim().max(160).nullable().optional(),
  listing_description: z.string().trim().max(1200).nullable().optional(),
  delivery_format: z.enum(["Online", "Hybrid", "In person"]).nullable().optional(),
  listing_application_url: z.string().trim().url().refine((url) => url.startsWith("https://")).nullable().optional(),
  listing_duration: z.string().trim().max(80).nullable().optional(),
  listing_date_tba: z.boolean().optional(),
});
