import { z } from "zod";

export const createCategoryZodSchema = z.object({
  name: z.string({
    error: (issue) =>
      issue.input === undefined
        ? "Category name is required!"
        : "Not a string!",
  }),
  slug: z.string().optional(),
  details: z.string({
    error: (issue) =>
      issue.input === undefined
        ? "Category description is required!"
        : "Not a string!",
  }),
  status: z.enum(['active', 'inactive']).default('active').optional(),
  isFeatured: z.boolean().default(false).optional(),
  subCategories: z.array(z.string()).default([]),
});

export const updateCategoryZodSchema = z.object({
  name: z.string().optional(),
  slug: z.string().optional(),
  details: z.string().optional(),
  status: z.enum(['active', 'inactive']).optional(),
  isFeatured: z.boolean().optional(),
  subCategories: z.array(z.string()).default([]),
  image: z.string().url('Invalid image URL!').optional(),
  bannerImg: z.string().url('Invalid banner image URL!').optional(),
  deletedImages: z.array(z.string()).optional()
});
