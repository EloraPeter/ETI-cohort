import { z } from "zod";

export const catalogueFields = z.object({
  name: z.string().trim().min(2).max(160),
  description: z.string().trim().max(1200).nullable(),
  catalogue_category: z.string().trim().max(80).nullable(),
  catalogue_duration: z.string().trim().max(80).nullable(),
  catalogue_format: z.string().trim().max(80).nullable(),
  catalogue_tags: z.array(z.string().trim().min(1).max(48)).max(12),
  catalogue_level: z.enum(["Beginner", "Intermediate", "Advanced", "All levels"]).nullable(),
  catalogue_published: z.boolean(),
});
