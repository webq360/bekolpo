import catchAsync from "../../utils/catchAsync";
import sendResponse from "../../utils/sendResponse";
import httpStatus from "http-status";
import { brandServices } from "./brands.service";
import { TBrands } from "./brands.interface";
import { ProductModel } from "../product/product.model";
import mongoose from "mongoose";

const createBrand = catchAsync(async (req, res) => {
  // Get name from body
  const name = req.body?.name;

  console.log("[CREATE] Body:", req.body);
  console.log("[CREATE] File (singular):", req.file);

  // Validate name
  if (!name || !name.trim()) {
    return sendResponse(res, {
      statusCode: httpStatus.BAD_REQUEST,
      success: false,
      message: "Brand name is required!",
      data: null,
    });
  }

  // Get image from multer - use req.file (singular) for .single()
  const imageFile = req.file as any;

  console.log("[CREATE] Image file:", imageFile);

  // Validate image - Cloudinary returns 'path' property with secure_url
  if (!imageFile || !imageFile.path) {
    console.log("[CREATE] Image validation failed");
    return sendResponse(res, {
      statusCode: httpStatus.BAD_REQUEST,
      success: false,
      message: "Brand image is required!",
      data: null,
    });
  }

  // Use Cloudinary path (which is the secure_url)
  const imageUrl = imageFile.path;

  const brandData: TBrands = {
    name: name.trim(),
    image: imageUrl,
  } as TBrands;

  console.log("[CREATE] Creating brand with data:", brandData);

  const result = await brandServices.createBrandOnDB(brandData);

  sendResponse(res, {
    success: true,
    statusCode: httpStatus.CREATED,
    message: "Brand created successfully!",
    data: result,
  });
});

const getAllBrands = catchAsync(async (req, res) => {
  const result = await brandServices.getAllBrandsFromDB();

  sendResponse(res, {
    success: true,
    statusCode: httpStatus.OK,
    message: "Brands retrieved successfully!",
    data: result,
  });
});

const getSingleBrand = catchAsync(async (req, res) => {
  const id = req.params.id;
  const result = await brandServices.getSingleBrandFromDB(id);

  if (!result) {
    return sendResponse(res, {
      statusCode: httpStatus.NOT_FOUND,
      success: false,
      message: "Brand not found!",
      data: null,
    });
  }

  sendResponse(res, {
    success: true,
    statusCode: httpStatus.OK,
    message: "Brand retrieved successfully!",
    data: result,
  });
});

const updateBrand = catchAsync(async (req, res) => {
  const id = req.params.id;

  const updateData: Partial<TBrands> = {};

  // Update name if provided
  if (req.body?.name && req.body.name.trim()) {
    updateData.name = req.body.name.trim();
  }

  // Update image if provided - use req.file (singular) for .single()
  const imageFile = req.file as any;
  if (imageFile && imageFile.path) {
    updateData.image = imageFile.path;
  }

  // Validate that at least something is being updated
  if (Object.keys(updateData).length === 0) {
    return sendResponse(res, {
      statusCode: httpStatus.BAD_REQUEST,
      success: false,
      message: "At least brand name or image is required to update!",
      data: null,
    });
  }

  const result = await brandServices.updateBrandOnDB(id, updateData);

  sendResponse(res, {
    success: true,
    statusCode: httpStatus.OK,
    message: "Brand updated successfully!",
    data: result,
  });
});

const deleteBrand = catchAsync(async (req, res) => {
  const id = req.params.id;

  await brandServices.DeleteBrandOnDB(id);

  sendResponse(res, {
    success: true,
    statusCode: httpStatus.OK,
    message: "Brand deleted successfully!",
    data: null,
  });
});

const getProductsByBrand = catchAsync(async (req, res) => {
  const brandId = req.params.id;

  const products = await ProductModel.find({
    "brandAndCategories.brand": new mongoose.Types.ObjectId(brandId),
  });

  sendResponse(res, {
    success: true,
    statusCode: httpStatus.OK,
    message: "Products retrieved successfully!",
    data: products,
  });
});

export const brandsControllers = {
  createBrand,
  getAllBrands,
  getSingleBrand,
  updateBrand,
  deleteBrand,
  getProductsByBrand,
};
