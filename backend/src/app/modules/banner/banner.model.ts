import { Schema, model } from 'mongoose';

const bannerSchema = new Schema(
  {
    image: { type: String, required: true },
  },
  { timestamps: true }
);

export const BannerModel = model('Banner', bannerSchema);
