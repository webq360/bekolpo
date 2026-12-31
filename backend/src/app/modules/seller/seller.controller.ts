import catchAsync from "../../utils/catchAsync";
import sendResponse from "../../utils/sendResponse";
import httpStatus from "http-status";
import { sellerServices } from "./seller.service";

const getAllSeller = catchAsync(async (req, res) => {
  const result = await sellerServices.getAllSellerFromDB(req.query);

  sendResponse(res, {
    success: true,
    statusCode: httpStatus.OK,
    message: "Sellers retrieved successfully!",
    data: result,
  });
});

const getSingleSeller = catchAsync(async (req, res) => {
  const id = req.params.id;
  const result = await sellerServices.getSingleSellerFromDB(id);

  sendResponse(res, {
    success: true,
    statusCode: httpStatus.OK,
    message: "Seller retrieved successfully!",
    data: result,
  });
});

const createSeller = catchAsync(async (req, res) => {
  const sellerData = req.body;
  const result = await sellerServices.createSellerOnDB(sellerData);

  sendResponse(res, {
    success: true,
    statusCode: httpStatus.OK,
    message: "Seller created successfully!",
    data: result,
  });
});

const getSellerByUserId = catchAsync(async (req, res) => {
  const userId = req.params.userId;
  const result = await sellerServices.getSellerByUserIdFromDB(userId);

  sendResponse(res, {
    success: true,
    statusCode: httpStatus.OK,
    message: "Seller retrieved successfully!",
    data: result,
  });
});

const updateStatus = catchAsync(async (req, res) => {
  const id = req.params.id;
  const { status } = req.body;
  const result = await sellerServices.updateStatus(id, status);
  sendResponse(res, {
    success: true,
    statusCode: httpStatus.OK,
    message: "Seller status updated successfully!",
    data: result,
  });
});

const saveOnboarding = catchAsync(async (req, res) => {
  const { userId } = req.params;
  const onboardingData = req.body;
  const result = await sellerServices.saveOnboardingToDB(userId, onboardingData);

  sendResponse(res, {
    success: true,
    statusCode: httpStatus.OK,
    message: "Onboarding information saved successfully!",
    data: result,
  });
});

export const sellerControllers = {
  createSeller,
  getSingleSeller,
  getAllSeller,
  getSellerByUserId,
  updateStatus,
  saveOnboarding,
  // Backward compatibility
  createVendor: createSeller,
  getSingleVendor: getSingleSeller,
  getAllVendor: getAllSeller,
  getVendorByUserId: getSellerByUserId,
};

export const vendorControllers = sellerControllers;
