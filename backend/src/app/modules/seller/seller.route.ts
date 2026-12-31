import express from "express";
import validateRequest from "../../middlewares/validateRequest";
import { sellerControllers } from "./seller.controller";
import { createSellerZodSchema } from "./seller.validations";

const router = express.Router();

router.get("/", sellerControllers.getAllSeller);
router.get("/:id", sellerControllers.getSingleSeller);

router.post(
  "/create-seller",
  validateRequest(createSellerZodSchema),
  sellerControllers.createSeller
);
// Legacy alias
router.post(
  "/create-vendor",
  validateRequest(createSellerZodSchema),
  sellerControllers.createSeller
);

router.get("/user/:userId", sellerControllers.getSellerByUserId);
router.patch("/status-update/:id", sellerControllers.updateStatus);
router.patch("/onboarding/:userId", sellerControllers.saveOnboarding);

export const SellerRoutes = router;
export const VendorRoutes = router;
