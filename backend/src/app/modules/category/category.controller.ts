import catchAsync from "../../utils/catchAsync";
import sendResponse from "../../utils/sendResponse";
import { categoryServices } from "./category.service";
import { TCategory } from "./category.interface";
import httpStatus from "http-status";

const getAllCategory = catchAsync(async (req, res) => {
  const result = await categoryServices.getAllCategoryFromDB();

  sendResponse(res, {
    success: true,
    statusCode: httpStatus.OK,
    message: "Categories retrieve successfully!",
    data: result,
  });
});

const getAllSubCategories = catchAsync(async (req, res) => {
  const result = await categoryServices.getAllSubCategoriesFromDB();

  sendResponse(res, {
    success: true,
    statusCode: httpStatus.OK,
    message: "Sub-Categories retrieve successfully!",
    data: result,
  });
});

const getSingleCategory = catchAsync(async (req, res) => {
  const id = req.params.id;
  const result = await categoryServices.getSingleCategoryFromDB(id);

  sendResponse(res, {
    success: true,
    statusCode: httpStatus.OK,
    message: "Category retrieve successfully!",
    data: result,
  });
});

const createCategory = catchAsync(async (req, res) => {
  const files = req.files as {
    [fieldname: string]: Express.Multer.File[];
  }
  const categoryData = {
    ...req.body,
    image: files["image"]?.[0]?.path || '',
    bannerImg: files["bannerImg"]?.[0]?.path || ''
  }

  
  const result = await categoryServices.createCategoryIntoDB(categoryData);

  sendResponse(res, {
    success: true,
    statusCode: httpStatus.OK,
    message: "Category created successfully!",
    data: result,
  });
});


const editCategory = catchAsync(async (req, res) => {
  const files = req.files as {
    [fieldname: string]: Express.Multer.File[];
  };
  const updateCategoryData = {
    ...req.body,
  };

  if (files['image']?.[0]?.path) {
    updateCategoryData.image = files['image']?.[0]?.path
  }

   if (files['bannerImg']?.[0]?.path) {
    updateCategoryData.bannerImg = files['bannerImg']?.[0]?.path
  }
  
  const result = await categoryServices.editCategory(req.params.id,updateCategoryData);

  sendResponse(res, {
    success: true,
    statusCode: httpStatus.OK,
    message: 'Category updated successfully!',
    data: result,
  });
});

const updateCategoryStatus = catchAsync(async (req, res) => {
  const { id } = req.params;
  const { status } = req.body;

  if (!['active', 'inactive'].includes(status)) {
    return sendResponse(res, {
      success: false,
      statusCode: httpStatus.BAD_REQUEST,
      message: 'Invalid status value. Use "active" or "inactive"',
      data: null,
    });
  }

  const result = await categoryServices.editCategory(id, { status } as TCategory);

  sendResponse(res, {
    success: true,
    statusCode: httpStatus.OK,
    message: 'Category status updated successfully!',
    data: result,
  });
});

const deleteCategory = catchAsync(async (req, res) => {
  const id = req.params.id;
  const result = await categoryServices.deleteCategoryFromDB(id);

  sendResponse(res, {
    success: true,
    statusCode: httpStatus.OK,
    message: "Category deleted successfully!",
    data: result,
  });
});

const fixSubCategoryFlagsController = catchAsync(async (req, res) => {
  const result = await categoryServices.fixSubCategoryFlags();

  sendResponse(res, {
    success: true,
    statusCode: httpStatus.OK,
    message: "Sub-category flags fixed successfully!",
    data: result,
  });
});

export const categoryControllers = {
  getAllCategory,
  getAllSubCategories,
  getSingleCategory,
  createCategory,
  deleteCategory,
  editCategory,
  updateCategoryStatus,
  fixSubCategoryFlagsController,
};
