import express from "express";
import { brandsControllers } from "./brands.controller";
import { multerUpload } from "../../config/multer.config";

const router = express.Router();

// POST - Create brand
router.post("/create-brand", multerUpload.single("image"), brandsControllers.createBrand);

// GET - Get all brands
router.get("/", brandsControllers.getAllBrands);

// GET - Get products by brand
router.get("/products/:id", brandsControllers.getProductsByBrand);

// GET - Get single brand
router.get("/:id", brandsControllers.getSingleBrand);

// PATCH - Update brand
router.patch("/update-brand/:id", multerUpload.single("image"), brandsControllers.updateBrand);

// DELETE - Delete brand
router.delete("/:id", brandsControllers.deleteBrand);

export const BrandRoutes = router;
