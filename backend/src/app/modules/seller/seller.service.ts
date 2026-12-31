import QueryBuilder from "../../builder/QueryBuilder";
import { SellerSearchableFields } from "./seller.consts";
import { TSeller } from "./seller.interface";
import { SellerModel } from "./seller.model";
import { UserModel } from "../user/user.model";

const createSellerOnDB = async (payload: TSeller) => {
  const existing = await SellerModel.findOne({ userId: payload.userId });
  if (existing) {
    return existing;
  }
  const result = await SellerModel.create(payload);
  return result;
};

const getAllSellerFromDB = async (query: Record<string, unknown>) => {
  const sellerQuery = await SellerModel.find().populate("userId");
  const result = await sellerQuery;
  return result;
};

const getSingleSellerFromDB = async (id: string) => {
  const result = await SellerModel.find({ userId: id });
  return result;
};

const getSellerByUserIdFromDB = async (id: string) => {
  const result = await SellerModel.findOne({ userId: id });
  return result;
};

const updateStatus = async (id: string, status: string) => {
  const seller = await SellerModel.findById(id);
  if (seller && seller.userId) {
    const userStatus = status === "approved" || status === "active" ? "active" : "banned";
    await UserModel.findByIdAndUpdate(seller.userId, { status: userStatus });
  }
  return SellerModel.findByIdAndUpdate(
    id,
    {
      status,
      "onboarding.reviewStatus": status,
    },
    { new: true }
  );
};

const saveOnboardingToDB = async (userId: string, payload: Record<string, unknown>) => {
  const seller = await SellerModel.findOne({ userId });
  if (!seller) {
    const newSeller = await SellerModel.create({
      userId,
      status: "pending",
      onboarding: payload,
    });
    return newSeller;
  }

  const updateObj: Record<string, unknown> = {};
  if (payload.currentStep !== undefined) updateObj["onboarding.currentStep"] = payload.currentStep;
  if (payload.isAddressSaved !== undefined) updateObj["onboarding.isAddressSaved"] = payload.isAddressSaved;
  if (payload.isIdBankSaved !== undefined) updateObj["onboarding.isIdBankSaved"] = payload.isIdBankSaved;
  if (payload.isCompleted !== undefined) updateObj["onboarding.isCompleted"] = payload.isCompleted;
  if (payload.reviewStatus !== undefined) updateObj["onboarding.reviewStatus"] = payload.reviewStatus;
  if (payload.warehouseAddress) updateObj["onboarding.warehouseAddress"] = payload.warehouseAddress;
  if (payload.idInfo) updateObj["onboarding.idInfo"] = payload.idInfo;
  if (payload.bankDetails) updateObj["onboarding.bankDetails"] = payload.bankDetails;

  const result = await SellerModel.findOneAndUpdate(
    { userId },
    { $set: updateObj },
    { new: true, upsert: true }
  );
  return result;
};

export const sellerServices = {
  createSellerOnDB,
  getAllSellerFromDB,
  getSingleSellerFromDB,
  getSellerByUserIdFromDB,
  updateStatus,
  saveOnboardingToDB,
  // Backward compatibility aliases
  createVendorOnDB: createSellerOnDB,
  getAllVendorFromDB: getAllSellerFromDB,
  getSingleVendorFromDB: getSingleSellerFromDB,
  getVendorByUserIdFromDB: getSellerByUserIdFromDB,
};

export const vendorServices = sellerServices;
