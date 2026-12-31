import { model, Schema } from "mongoose";
import { TBrands } from "./brands.interface";

const brandsSchema = new Schema<TBrands>(
  {
    name: {
      type: String,
      required: [true, "Brand name is required!"],
    },
    image: {
      type: String,
      required: [true, "Brand image is required!"],
    },
  },
  {
    timestamps: true,
  }
);

export const BrandModel = model<TBrands>("brand", brandsSchema);
