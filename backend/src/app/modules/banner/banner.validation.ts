import { z } from 'zod';

export const createBannerSchema = z.object({
  image: z.string().url('image must be a valid URL').optional(),
});

export const updateBannerSchema = createBannerSchema.partial();
