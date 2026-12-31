import { Types } from "mongoose";

export type TCategory = {
  name: string;
  slug?: string;
  details: string;
  image: string;
  bannerImg: string;
  status?: 'active' | 'inactive';
  isFeatured?: boolean;
  subCategories: Types.ObjectId[];
  parentCategory?: Types.ObjectId | null;
  isSubCategory?: boolean;
  deletedImages?: string[];
};
