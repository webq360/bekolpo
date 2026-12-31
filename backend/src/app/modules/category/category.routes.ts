import express from "express";
import { categoryControllers } from "./category.controller";
import validateRequest from "../../middlewares/validateRequest";
import { createCategoryZodSchema, updateCategoryZodSchema } from "./category.validations";
import { multerUpload } from "../../config/multer.config";

const router = express.Router();

// Specific routes first (before /:id)
router.get("/sub-categories/all", categoryControllers.getAllSubCategories);
router.get("/fix-flags/init", categoryControllers.fixSubCategoryFlagsController);

// Post routes
router.post(
  '/create-category',
  multerUpload.fields([
    { name: 'image', maxCount: 1 },
    { name: 'bannerImg', maxCount: 1 },
  ]),
  validateRequest(createCategoryZodSchema),
  categoryControllers.createCategory
);

// Patch routes
router.patch(
  '/edit-category/:id',
  multerUpload.fields([
    { name: 'image', maxCount: 1 },
    { name: 'bannerImg', maxCount: 1 },
  ]),
  validateRequest(updateCategoryZodSchema),
  categoryControllers.editCategory
);

// Delete routes
router.delete("/delete-category/:id", categoryControllers.deleteCategory);

// General routes (after specific ones)
router.get("/", categoryControllers.getAllCategory);
router.get("/:id", categoryControllers.getSingleCategory);
router.patch('/:id', categoryControllers.updateCategoryStatus);

export const CategoryRoutes = router;
