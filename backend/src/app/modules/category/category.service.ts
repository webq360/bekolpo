import { deleteImageFromCLoudinary } from "../../config/cloudinary.config";
import AppError from "../../errors/handleAppError";
import { TCategory } from "./category.interface";
import { CategoryModel } from "./category.model";
import httpStatus from "http-status";

const getAllCategoryFromDB = async () => {
  const result = await CategoryModel.find().populate('subCategories');
  return result;
};

const getAllSubCategoriesFromDB = async () => {
  // Get all categories that are marked as sub-categories OR have a parentCategory
  const result = await CategoryModel.find({
    $or: [
      { isSubCategory: true },
      { parentCategory: { $ne: null } }
    ]
  }).populate('parentCategory', 'name');
  return result;
};

// Fix existing records - ensure all categories with parentCategory have isSubCategory flag set
const fixSubCategoryFlags = async () => {
  try {
    // Find all categories with parentCategory but isSubCategory is not true
    const result = await CategoryModel.updateMany(
      {
        parentCategory: { $ne: null },
        isSubCategory: { $ne: true }
      },
      {
        $set: { isSubCategory: true }
      }
    );
    
    console.log(`Fixed ${result.modifiedCount} sub-category flags`);
    return result;
  } catch (error) {
    console.log('Error fixing sub-category flags:', error);
    throw error;
  }
};

const getSingleCategoryFromDB = async (id: string) => {
  const result = await CategoryModel.findById(id).populate(
    'subCategories'
  );
  return result;
};

const createCategoryIntoDB = async (payload: TCategory) => {
  const isCategoryExists = await CategoryModel.findOne({ name: payload?.name });

  //creating slug
  payload.slug = payload.name.split(" ").join("-").toLowerCase();

   if (payload.isFeatured === true) {
     const featuredCount = await CategoryModel.countDocuments({
       isFeatured: true,
     });

     if (featuredCount >= 5) {
       payload.isFeatured = false;

       throw new AppError(
         400,
         'Maximum 5 featured categories allowed! This category has been set to non-featured.'
       );
     }
   }

  if (isCategoryExists) {
    throw new AppError(
      httpStatus.CONFLICT,
      `Category with ${isCategoryExists?.name} is already exists!`
    );
  }
  
  // If this category is being created as a sub-category (has parentCategory), mark it
  if (payload.parentCategory) {
    payload.isSubCategory = true;
  }
  
  const result = await CategoryModel.create(payload);

  if (payload.parentCategory) {
    // Add this category to parent's subCategories array
    await CategoryModel.findByIdAndUpdate(
      payload.parentCategory,
      { $addToSet: { subCategories: result._id } },
      { new: true }
    );
  }

  return result;
};


const editCategory = async (id: string, payload: TCategory) => {
  const isCategoryExists = await CategoryModel.findById(id);

  if (!isCategoryExists) {
    throw new AppError(404, 'Category not Found!');
  }

  if (payload.isFeatured === true) {
    // Check if already featured
    if (!isCategoryExists.isFeatured) {
      const featuredCount = await CategoryModel.countDocuments({
        isFeatured: true,
      });

      if (featuredCount >= 5) {
        throw new AppError(
          400,
          'Maximum 5 featured categories allowed!'
        );
      }
    }
  }

  // Only update provided fields
  const updateData: any = {};
  if (payload.name !== undefined) updateData.name = payload.name;
  if (payload.details !== undefined) updateData.details = payload.details;
  if (payload.status !== undefined) updateData.status = payload.status;
  if (payload.isFeatured !== undefined) updateData.isFeatured = payload.isFeatured;
  if (payload.subCategories !== undefined) updateData.subCategories = payload.subCategories;
  if (payload.image !== undefined) updateData.image = payload.image;
  if (payload.bannerImg !== undefined) updateData.bannerImg = payload.bannerImg;
  if (payload.parentCategory !== undefined) updateData.parentCategory = payload.parentCategory;
  if (payload.isSubCategory !== undefined) updateData.isSubCategory = payload.isSubCategory;

  const updatedCategory = await CategoryModel.findByIdAndUpdate(id, updateData, {
    new: true,
    runValidators: false, // Disable validators for partial updates
  });

  if (payload.deletedImages && payload.deletedImages.length > 0) {
    await Promise.all(
      payload.deletedImages.map(imageurl => deleteImageFromCLoudinary(imageurl))
    );
  }

  return updatedCategory;
};


const deleteCategoryFromDB = async (id: string) => {
  const category = await CategoryModel.findById(id);

  if (!category) {
    throw new AppError(404, 'Category not Found!');
  }

  // If this is a sub-category, remove it from parent's subCategories array
  if (category.isSubCategory && category.parentCategory) {
    await CategoryModel.findByIdAndUpdate(
      category.parentCategory,
      { $pull: { subCategories: id } },
      { new: true }
    );
  }

  // If this is a parent category with sub-categories, handle the cleanup
  if (!category.isSubCategory && category.subCategories && category.subCategories.length > 0) {
    // Update all sub-categories to have no parent
    await CategoryModel.updateMany(
      { _id: { $in: category.subCategories } },
      { $set: { parentCategory: null } }
    );
  }

  // Delete image from cloudinary if exists
  if (category.image) {
    try {
      await deleteImageFromCLoudinary(category.image);
    } catch (error) {
      console.log('Error deleting image from cloudinary:', error);
    }
  }

  if (category.bannerImg) {
    try {
      await deleteImageFromCLoudinary(category.bannerImg);
    } catch (error) {
      console.log('Error deleting banner image from cloudinary:', error);
    }
  }

  const result = await CategoryModel.findByIdAndDelete(id);
  return result;
};

export const categoryServices = {
  getAllCategoryFromDB,
  getAllSubCategoriesFromDB,
  fixSubCategoryFlags,
  getSingleCategoryFromDB,
  createCategoryIntoDB,
  deleteCategoryFromDB,
  editCategory,
};
