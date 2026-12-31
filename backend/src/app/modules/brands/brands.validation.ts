import { z } from "zod";

export const createBrandZodSchema = z.object({
  name: z.string({
    error: (issue) =>
      issue.input === undefined ? "Brand name is required!" : "Not a string!",
  }),
});

export const updateBrandZodSchema = z.object({
  name: z.string().optional(),
});
