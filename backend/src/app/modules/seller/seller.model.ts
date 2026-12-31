import { model, Schema } from "mongoose";
import {
  TSeller,
  TOrderStatus,
  TSalesHistory,
  TCategoryByProduct,
  TSummery,
} from "./seller.interface";

const summerySchema = new Schema<TSummery>(
  {
    totalRevenue: { type: Number, default: 0 },
    todaysRevenue: { type: Number, default: 0 },
    todaysRefund: { type: Number, default: 0 },
    totalShop: { type: Number, default: 0 },
  },
  { _id: false }
);

const orderStatusSchema = new Schema<TOrderStatus>(
  {
    pending: { type: Number, default: 0 },
    processing: { type: Number, default: 0 },
    completed: { type: Number, default: 0 },
    cancelled: { type: Number, default: 0 },
  },
  { _id: false }
);

const salesHistorySchema = new Schema<TSalesHistory>(
  {
    totalSales: { type: Number, default: 0 },
    months: {
      type: String,
      enum: [
        "January",
        "February",
        "March",
        "April",
        "May",
        "June",
        "July",
        "August",
        "September",
        "October",
        "November",
        "December",
      ],
      default: "January",
    },
  },
  { _id: false }
);

const categoryByProductSchema = new Schema<TCategoryByProduct>(
  {
    categoryId: { type: Schema.Types.ObjectId, ref: "category", default: null },
    categoryName: { type: String, default: "" },
    shop: { type: String, default: "" },
    totalProducts: { type: Number, default: 0 },
  },
  { _id: false }
);

const onboardingSchema = new Schema(
  {
    currentStep: { type: Number, default: 2 },
    isAddressSaved: { type: Boolean, default: false },
    isIdBankSaved: { type: Boolean, default: false },
    isCompleted: { type: Boolean, default: false },
    reviewStatus: { type: String, default: "pending" },
    warehouseAddress: {
      division: { type: String, default: "" },
      city: { type: String, default: "" },
      thana: { type: String, default: "" },
      postalCode: { type: String, default: "" },
      address: { type: String, default: "" },
    },
    idInfo: {
      sellerType: { type: String, default: "individual" },
      idType: { type: String, default: "National ID (NID)" },
      idNumber: { type: String, default: "" },
      frontPartName: { type: String, default: "" },
      backPartName: { type: String, default: "" },
      singleDocName: { type: String, default: "" },
    },
    bankDetails: {
      bankName: { type: String, default: "" },
      branch: { type: String, default: "" },
      routingNumber: { type: String, default: "" },
      accountNumber: { type: String, default: "" },
      accountHolderName: { type: String, default: "" },
      bankDocName: { type: String, default: "" },
    },
  },
  { _id: false }
);

const sellerSchema = new Schema<TSeller>(
  {
    userId: {
      type: Schema.Types.ObjectId,
      ref: "user",
      required: [true, "UserId is required!"],
    },
    shops: {
      type: Schema.Types.ObjectId,
      ref: "shop",
      default: null,
    },
    shopTransfer: [
      {
        type: Schema.Types.ObjectId,
        ref: "transfer",
        default: null,
      },
    ],
    messages: [
      {
        type: Schema.Types.ObjectId,
        ref: "message",
        default: null,
      },
    ],
    storeNotices: [
      {
        type: Schema.Types.ObjectId,
        ref: "notice",
        default: null,
      },
    ],
    summery: { type: summerySchema, default: {} },
    orderStatus: { type: orderStatusSchema, default: {} },
    salesHistory: { type: [salesHistorySchema], default: [] },
    topCategoryByProducts: { type: [categoryByProductSchema], default: [] },
    status: {
      type: String,
      enum: ["pending", "approved", "rejected", "Active", "Pending", "Blocked"],
      default: "pending",
    },
    onboarding: { type: onboardingSchema, default: () => ({}) },
  },
  { timestamps: true }
);

// Map to "vendors" collection in MongoDB so all existing registrations are preserved seamlessly
export const SellerModel = model<TSeller>("seller", sellerSchema, "vendors");
export const VendorModel = SellerModel;
