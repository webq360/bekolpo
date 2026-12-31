import { model, Schema } from "mongoose";
import { TCategory } from "./category.interface";

const categorySchema = new Schema<TCategory>(
  {
    name: {
      type: String,
      required: [true, "Category can't create without a name!"],
    },
    slug: {
      type: String,
    },
    details: {
      type: String,
      required: [true, 'Category need a description!'],
    },
    image: {
      type: String,
      required: [true, 'An image is required to create category!'],
    },
    bannerImg: {
      type: String,
      required: [true, 'A banner image is required to create category!'],
    },
    status: {
      type: String,
      enum: ['active', 'inactive'],
      default: 'active',
    },
    isFeatured: {
      type: Boolean,
      default: false,
    },
    subCategories: {
      type: [Schema.Types.ObjectId],
      required: [true, 'Category is Required!'],
      ref: 'category',
    },
    parentCategory: {
      type: Schema.Types.ObjectId,
      ref: 'category',
      default: null,
    },
    isSubCategory: {
      type: Boolean,
      default: false,
    },
  },
  {
    timestamps: true,
  }
);

export const CategoryModel = model<TCategory>("category", categorySchema);
