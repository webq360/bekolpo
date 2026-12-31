"use client";

import { useState, useEffect } from "react";
import {
  Home,
  Check,
  ChevronRight,
  X,
  Upload,
  Building,
  CreditCard,
  FileText,
  MapPin,
  Package,
  Clock,
  RotateCw,
  AlertTriangle,
} from "lucide-react";

interface OnboardingDashboardProps {
  onComplete: () => void;
}

type OnboardingStep = 1 | 2 | 3 | 4;

export default function OnboardingDashboard({ onComplete }: OnboardingDashboardProps) {
  // Email is already verified during registration -> start on Step 2 (Address)
  const [currentStep, setCurrentStep] = useState<OnboardingStep>(2);
  const [sellerType, setSellerType] = useState<"individual" | "corporate">("individual");

  // Modals visibility
  const [showAddressModal, setShowAddressModal] = useState(false);
  const [showIdBankModal, setShowIdBankModal] = useState(false);

  // Address state
  const [addressData, setAddressData] = useState({
    division: "Dhaka",
    city: "",
    thana: "",
    postalCode: "",
    address: "",
  });
  const [isAddressSaved, setIsAddressSaved] = useState(false);

  // ID & Bank state
  const [idBankData, setIdBankData] = useState({
    idType: "National ID (NID)",
    idNumber: "",
    bankName: "BRAC Bank",
    branch: "",
    routingNumber: "",
    accountNumber: "",
    accountHolderName: "",
  });
  const [idFrontFile, setIdFrontFile] = useState<File | null>(null);
  const [idBackFile, setIdBackFile] = useState<File | null>(null);
  const [idSingleFile, setIdSingleFile] = useState<File | null>(null);
  const [bankDocFile, setBankDocFile] = useState<File | null>(null);
  const [isIdBankSaved, setIsIdBankSaved] = useState(false);
  const [idBankModalStep, setIdBankModalStep] = useState<"form" | "preview">("form");
  const [previewError, setPreviewError] = useState("");

  const getDocNumberLabel = (type: string) => {
    switch (type) {
      case "National ID (NID)":
        return "Nid No*";
      case "Passport":
        return "Passport Number*";
      case "Driving License":
        return "Driving Licence Number*";
      case "Trade License":
        return "Trade License Number*";
      case "TIN / BIN Certificate":
        return "TIN / BIN Certificate Number*";
      default:
        return "Document Number*";
    }
  };

  const getDocNumberPlaceholder = (type: string) => {
    switch (type) {
      case "National ID (NID)":
        return "Enter your Nid No";
      case "Passport":
        return "Enter your Passport Number";
      case "Driving License":
        return "Enter your Driving Licence Number";
      case "Trade License":
        return "Enter your Trade License Number";
      case "TIN / BIN Certificate":
        return "Enter your TIN / BIN Certificate Number";
      default:
        return "Enter Document Number";
    }
  };

  const [userId, setUserId] = useState<string>("");
  const [sellerStatus, setSellerStatus] = useState<string>("pending");
  const [checkingStatus, setCheckingStatus] = useState(false);

  // Load existing onboarding data from MongoDB
  useEffect(() => {
    if (typeof window === "undefined") return;
    try {
      const sellerUserStr = localStorage.getItem("bekolpo_seller_user");
      const registeredStr = localStorage.getItem("bekolpo_seller_registered");
      let uId = "";
      if (sellerUserStr) {
        const u = JSON.parse(sellerUserStr);
        uId = u._id || u.userId || "";
      } else if (registeredStr) {
        const r = JSON.parse(registeredStr);
        uId = r.userId || "";
      }

      if (uId) {
        setUserId(uId);
        const baseApi = process.env.NEXT_PUBLIC_BASE_API || "http://localhost:5000/api/v1";
        fetch(`${baseApi}/seller/user/${uId}`)
          .then((res) => res.json())
          .then((data) => {
            if (data?.success && data?.data) {
              const seller = data.data;
              const st = (seller.status || "pending").toLowerCase();
              setSellerStatus(st);
              const isApproved = st === "approved" || st === "active";
              if (isApproved) {
                localStorage.setItem("bekolpo_seller_onboarded", "true");
                onComplete();
              }

              if (seller.onboarding) {
                const ob = seller.onboarding;
                if (ob.warehouseAddress && (ob.warehouseAddress.city || ob.warehouseAddress.address)) {
                  setAddressData((prev) => ({ ...prev, ...ob.warehouseAddress }));
                }
                if (ob.idInfo) {
                  if (ob.idInfo.sellerType) setSellerType(ob.idInfo.sellerType);
                  setIdBankData((prev) => ({
                    ...prev,
                    idType: ob.idInfo.idType || prev.idType,
                    idNumber: ob.idInfo.idNumber || prev.idNumber,
                  }));
                }
                if (ob.bankDetails) {
                  setIdBankData((prev) => ({
                    ...prev,
                    bankName: ob.bankDetails.bankName || prev.bankName,
                    branch: ob.bankDetails.branch || prev.branch,
                    routingNumber: ob.bankDetails.routingNumber || prev.routingNumber,
                    accountNumber: ob.bankDetails.accountNumber || prev.accountNumber,
                    accountHolderName: ob.bankDetails.accountHolderName || prev.accountHolderName,
                  }));
                }
                const hasSavedAddress = Boolean(
                  ob.isAddressSaved ||
                  (ob.warehouseAddress && (ob.warehouseAddress.city || ob.warehouseAddress.address))
                );
                if (hasSavedAddress) setIsAddressSaved(true);
                if (ob.isIdBankSaved) setIsIdBankSaved(true);
                if (ob.isIdBankSaved) {
                  setCurrentStep(4);
                } else if (hasSavedAddress) {
                  setCurrentStep(3);
                }
              }
            }
          })
          .catch((err) => console.warn("Could not fetch vendor onboarding data:", err));
      }
    } catch (e) {
      console.warn("Storage parse error:", e);
    }
  }, [onComplete]);

  const handleCheckApprovalStatus = async () => {
    if (!userId) return;
    setCheckingStatus(true);
    try {
      const baseApi = process.env.NEXT_PUBLIC_BASE_API || "http://localhost:5000/api/v1";
      const res = await fetch(`${baseApi}/seller/user/${userId}`);
      const data = await res.json();
      if (data?.success && data?.data) {
        const st = (data.data.status || "pending").toLowerCase();
        setSellerStatus(st);
        if (st === "approved" || st === "active") {
          if (typeof window !== "undefined") {
            localStorage.setItem("bekolpo_seller_onboarded", "true");
          }
          onComplete();
        }
      }
    } catch (e) {
      console.warn("Status check error:", e);
    } finally {
      setCheckingStatus(false);
    }
  };

  const handleSaveAddress = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsAddressSaved(true);
    setShowAddressModal(false);
    setCurrentStep(3); // Advance to ID & Bank

    if (userId) {
      try {
        const baseApi = process.env.NEXT_PUBLIC_BASE_API || "http://localhost:5000/api/v1";
        await fetch(`${baseApi}/seller/onboarding/${userId}`, {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            currentStep: 3,
            isAddressSaved: true,
            warehouseAddress: addressData,
          }),
        });
      } catch (err) {
        console.warn("Failed to persist address to database:", err);
      }
    }
  };

  const handleProceedToPreview = (e: React.FormEvent) => {
    e.preventDefault();
    setPreviewError("");
    if (!idBankData.idNumber.trim()) {
      setPreviewError("Please enter your Document Number.");
      return;
    }
    if (!idBankData.branch.trim()) {
      setPreviewError("Please enter your Bank Branch.");
      return;
    }
    if (!idBankData.routingNumber.trim()) {
      setPreviewError("Please enter Routing Number.");
      return;
    }
    if (!idBankData.accountNumber.trim()) {
      setPreviewError("Please enter Account Number.");
      return;
    }
    if (!idBankData.accountHolderName.trim()) {
      setPreviewError("Please enter Account Holder Name.");
      return;
    }
    setIdBankModalStep("preview");
  };

  const handleSaveIdBank = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    setIsIdBankSaved(true);
    setShowIdBankModal(false);
    setIdBankModalStep("form");
    setPreviewError("");
    setCurrentStep(4); // Advance to Step 4: Under Review!
    setSellerStatus("pending");

    if (userId) {
      try {
        const baseApi = process.env.NEXT_PUBLIC_BASE_API || "http://localhost:5000/api/v1";
        await fetch(`${baseApi}/seller/onboarding/${userId}`, {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            currentStep: 4,
            isIdBankSaved: true,
            reviewStatus: "pending",
            idInfo: {
              sellerType,
              idType: idBankData.idType,
              idNumber: idBankData.idNumber,
              frontPartName: idFrontFile?.name || "",
              backPartName: idBackFile?.name || "",
              singleDocName: idSingleFile?.name || "",
            },
            bankDetails: {
              bankName: idBankData.bankName,
              branch: idBankData.branch,
              routingNumber: idBankData.routingNumber,
              accountNumber: idBankData.accountNumber,
              accountHolderName: idBankData.accountHolderName,
              bankDocName: bankDocFile?.name || "",
            },
          }),
        });
      } catch (err) {
        console.warn("Failed to persist ID and bank to database:", err);
      }
    }
  };

  return (
    <div className="space-y-6 max-w-6xl mx-auto w-full py-2 animate-in fade-in duration-150">
      {/* Breadcrumb matching exact screenshot */}
      <nav className="flex items-center gap-2 text-xs text-gray-500 font-medium">
        <Home className="w-3.5 h-3.5 text-gray-700" />
        <ChevronRight className="w-3 h-3 text-gray-400" />
        <span>Home</span>
        <ChevronRight className="w-3 h-3 text-gray-400" />
        <span className="text-gray-900 font-semibold">Onboarding Dashboard</span>
      </nav>

      {/* Main Stepper Card */}
      <div className="bg-white rounded-2xl border border-gray-200/90 shadow-2xs p-6 sm:p-8 space-y-8">
        {/* Stepper Header Bar matching screenshot */}
        <div className="flex items-center justify-between relative max-w-4xl mx-auto px-2">
          {/* Connecting Line 1-2 (Green: email is verified) */}
          <div className="absolute top-3.5 left-[8%] right-[68%] h-0.5 bg-[#00c274]" />

          {/* Connecting Line 2-3 */}
          <div
            className={`absolute top-3.5 left-[34%] right-[42%] h-0.5 transition-colors ${
              currentStep > 2 || isAddressSaved ? "bg-[#00c274]" : "bg-gray-200"
            }`}
          />

          {/* Connecting Line 3-4 */}
          <div
            className={`absolute top-3.5 left-[60%] right-[14%] h-0.5 transition-colors ${
              currentStep === 4 || isIdBankSaved ? "bg-[#00c274]" : "bg-gray-200"
            }`}
          />

          {/* Step 1: Email verification (Pre-verified with green circle & checkmark) */}
          <div className="relative z-10 flex items-center gap-2 bg-white px-2">
            <div className="w-7 h-7 rounded-full flex items-center justify-center bg-[#00c274] text-white shrink-0 shadow-xs">
              <Check className="w-4 h-4 stroke-[3]" />
            </div>
            <span className="text-xs sm:text-sm font-semibold text-gray-900">
              Email verification
            </span>
          </div>

          {/* Step 2: Address */}
          <div
            onClick={() => setCurrentStep(2)}
            className="relative z-10 flex items-center gap-2 bg-white px-2 cursor-pointer hover:opacity-85 transition select-none"
          >
            <div
              className={`w-7 h-7 rounded-full flex items-center justify-center transition-colors shrink-0 ${
                currentStep > 2 || isAddressSaved
                  ? "bg-[#00c274] text-white"
                  : currentStep === 2
                  ? "border-2 border-[#00c274] text-[#00c274] bg-white"
                  : "border-2 border-gray-300 text-gray-300 bg-white"
              }`}
            >
              <Check className="w-4 h-4 stroke-[3]" />
            </div>
            <span
              className={`text-xs sm:text-sm font-semibold ${
                currentStep === 2 ? "text-gray-900" : currentStep > 2 || isAddressSaved ? "text-gray-900" : "text-gray-400"
              }`}
            >
              Address
            </span>
          </div>

          {/* Step 3: ID & Bank Information */}
          <div
            onClick={() => {
              if (isAddressSaved) setCurrentStep(3);
            }}
            className={`relative z-10 flex items-center gap-2 bg-white px-2 transition select-none ${
              isAddressSaved ? "cursor-pointer hover:opacity-85" : "cursor-not-allowed opacity-60"
            }`}
          >
            <div
              className={`w-7 h-7 rounded-full flex items-center justify-center transition-colors shrink-0 ${
                isIdBankSaved
                  ? "bg-[#00c274] text-white"
                  : currentStep === 3
                  ? "border-2 border-[#00c274] text-[#00c274] bg-white"
                  : "border-2 border-gray-300 text-gray-300 bg-white"
              }`}
            >
              <Check className="w-4 h-4 stroke-[3]" />
            </div>
            <span
              className={`text-xs sm:text-sm ${
                currentStep === 3
                  ? "font-semibold text-gray-900"
                  : isIdBankSaved
                  ? "font-semibold text-gray-900"
                  : "font-medium text-gray-400"
              }`}
            >
              ID & Bank Information
            </span>
          </div>

          {/* Step 4: Under Review */}
          <div
            onClick={() => {
              if (isIdBankSaved) setCurrentStep(4);
            }}
            className={`relative z-10 flex items-center gap-2 bg-white px-2 transition select-none ${
              isIdBankSaved ? "cursor-pointer hover:opacity-85" : "cursor-not-allowed opacity-60"
            }`}
          >
            <div
              className={`w-7 h-7 rounded-full flex items-center justify-center transition-colors shrink-0 ${
                sellerStatus === "approved" || sellerStatus === "active"
                  ? "bg-[#00c274] text-white"
                  : currentStep === 4
                  ? "border-2 border-amber-500 text-amber-500 bg-amber-50"
                  : isIdBankSaved
                  ? "border-2 border-amber-400 text-amber-500 bg-white"
                  : "border-2 border-gray-300 text-gray-300 bg-white"
              }`}
            >
              {sellerStatus === "approved" || sellerStatus === "active" ? (
                <Check className="w-4 h-4 stroke-[3]" />
              ) : (
                <Clock className="w-3.5 h-3.5 stroke-[2.5]" />
              )}
            </div>
            <span
              className={`text-xs sm:text-sm ${
                currentStep === 4
                  ? "font-semibold text-gray-900"
                  : isIdBankSaved
                  ? "font-semibold text-gray-700"
                  : "font-medium text-gray-400"
              }`}
            >
              Under Review
            </span>
          </div>
        </div>

        {/* ======================================================== */}
        {/* STEP 2: ADDRESS                                          */}
        {/* ======================================================== */}
        {currentStep === 2 && (
          isAddressSaved ? (
            <div className="bg-[#e8f7fd] rounded-2xl sm:rounded-3xl p-6 sm:p-10 flex flex-col items-center justify-center space-y-5 animate-in fade-in">
              <div className="w-14 h-14 rounded-2xl bg-emerald-100 border border-emerald-300 flex items-center justify-center text-emerald-600 shadow-xs">
                <Check className="w-7 h-7 stroke-[2.5]" />
              </div>

              <div className="text-center space-y-1">
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-semibold">
                  <Check className="w-3.5 h-3.5 stroke-[2.5]" />
                  Warehouse Address Saved
                </div>
                <h3 className="text-base sm:text-lg font-bold text-gray-900 tracking-tight pt-1">
                  আপনার ওয়্যারহাউস ঠিকানা সংরক্ষিত রয়েছে
                </h3>
                <p className="text-xs text-gray-500 max-w-md mx-auto">
                  এই ঠিকানাটি আপনার অর্ডার প্রসেসিং ও ডেলিভারি ফুলফিলমেন্টের জন্য ব্যবহার করা হবে। এটি আর নতুন করে যোগ করার প্রয়োজন নেই।
                </p>
              </div>

              {/* Saved Address Details Card */}
              <div className="bg-white rounded-2xl border border-sky-200/90 shadow-2xs p-5 max-w-lg w-full text-left space-y-3">
                <div className="flex items-center justify-between border-b border-gray-100 pb-2">
                  <div className="flex items-center gap-2 text-xs font-bold text-gray-800">
                    <MapPin className="w-4 h-4 text-[#009ac7]" />
                    <span>সংরক্ষিত ওয়্যারহাউস তথ্য</span>
                  </div>
                  <span className="text-[10px] font-semibold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200">
                    Active Address
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-3 text-xs">
                  <div>
                    <span className="text-gray-400 block text-[11px]">Division:</span>
                    <span className="font-semibold text-gray-800">{addressData.division}</span>
                  </div>
                  <div>
                    <span className="text-gray-400 block text-[11px]">City / District:</span>
                    <span className="font-semibold text-gray-800">{addressData.city || "Dhaka"}</span>
                  </div>
                  <div>
                    <span className="text-gray-400 block text-[11px]">Thana / Area:</span>
                    <span className="font-semibold text-gray-800">{addressData.thana || "N/A"}</span>
                  </div>
                  <div>
                    <span className="text-gray-400 block text-[11px]">Postal Code:</span>
                    <span className="font-semibold text-gray-800">{addressData.postalCode || "N/A"}</span>
                  </div>
                </div>

                <div className="pt-2 border-t border-gray-100 text-xs">
                  <span className="text-gray-400 block text-[11px]">Detailed Street Address:</span>
                  <span className="text-gray-800 font-medium">{addressData.address || "N/A"}</span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
                <button
                  type="button"
                  onClick={() => setShowAddressModal(true)}
                  className="px-5 py-2.5 rounded-xl border border-gray-300 hover:bg-white bg-white/70 text-gray-700 font-semibold text-xs transition cursor-pointer shadow-2xs"
                >
                  Edit / ঠিকানা পরিবর্তন করুন
                </button>
                <button
                  type="button"
                  onClick={() => setCurrentStep(3)}
                  className="px-6 py-2.5 rounded-xl bg-[#009ac7] hover:bg-[#0089b3] text-white font-semibold text-xs shadow-xs transition cursor-pointer flex items-center gap-1.5"
                >
                  <span>Proceed to ID & Bank</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          ) : (
            <div className="bg-[#e8f7fd] rounded-2xl sm:rounded-3xl p-8 sm:p-14 text-center flex flex-col items-center justify-center space-y-4 animate-in fade-in">
              {/* 3D Warehouse Illustration */}
              <div className="relative w-28 h-20 flex items-center justify-center">
                <svg
                  viewBox="0 0 100 80"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  className="w-24 h-20 drop-shadow-sm"
                >
                  {/* Ground Shadow */}
                  <ellipse cx="50" cy="74" rx="42" ry="5" fill="#cbe7f4" />
                  {/* Left Wall */}
                  <path d="M18 36L44 48V70L18 58V36Z" fill="#cfdce6" />
                  {/* Right Wall */}
                  <path d="M44 48L82 32V54L44 70V48Z" fill="#e5eff5" />
                  {/* Roof Left */}
                  <path d="M15 34L44 46L50 20L22 10L15 34Z" fill="#2d6cb5" />
                  {/* Roof Right */}
                  <path d="M44 46L85 30L90 14L50 20L44 46Z" fill="#4488d6" />
                  {/* Roller Shutter Door */}
                  <path d="M52 48L72 40V56L52 64V48Z" fill="#f6b840" />
                  <line x1="52" y1="52" x2="72" y2="44" stroke="#d49520" strokeWidth="1" />
                  <line x1="52" y1="56" x2="72" y2="48" stroke="#d49520" strokeWidth="1" />
                  <line x1="52" y1="60" x2="72" y2="52" stroke="#d49520" strokeWidth="1" />
                  {/* Windows on left wall */}
                  <rect x="23" y="44" width="6" height="5" rx="1" fill="#4488d6" />
                  <rect x="33" y="48" width="6" height="5" rx="1" fill="#4488d6" />
                  {/* Small boxes at loading dock */}
                  <rect x="42" y="62" width="7" height="7" rx="1" fill="#df9b42" />
                  <rect x="47" y="60" width="6" height="6" rx="1" fill="#c58431" />
                </svg>
              </div>

              {/* Heading */}
              <h3 className="text-base sm:text-lg font-bold text-gray-900 tracking-tight">
                Add a warehouse address
              </h3>

              {/* Action Button */}
              <button
                type="button"
                onClick={() => setShowAddressModal(true)}
                className="px-8 py-2.5 rounded-lg bg-[#009ac7] hover:bg-[#0089b3] active:bg-[#007ba1] text-white font-semibold text-xs sm:text-sm shadow-xs transition cursor-pointer"
              >
                Add Addresses
              </button>

              {/* Subtext */}
              <p className="text-xs text-gray-500 font-normal">
                Adding one will be used for fulfillment of your orders
              </p>
            </div>
          )
        )}

        {/* ======================================================== */}
        {/* STEP 3: ID & BANK (Review Status vs Fill Form)           */}
        {/* ======================================================== */}
        {/* ======================================================== */}
        {/* STEP 3: ID & BANK                                         */}
        {/* ======================================================== */}
        {currentStep === 3 && (
          isIdBankSaved ? (
            <div className="bg-[#e8f7fd] rounded-2xl sm:rounded-3xl p-6 sm:p-10 flex flex-col items-center justify-center space-y-5 animate-in fade-in">
              <div className="w-14 h-14 rounded-2xl bg-emerald-100 border border-emerald-300 flex items-center justify-center text-emerald-600 shadow-xs">
                <Check className="w-7 h-7 stroke-[2.5]" />
              </div>

              <div className="text-center space-y-1">
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-semibold">
                  <Check className="w-3.5 h-3.5 stroke-[2.5]" />
                  ID & Bank Information Submitted
                </div>
                <h3 className="text-base sm:text-lg font-bold text-gray-900 tracking-tight pt-1">
                  আপনার আইডি ও ব্যাংক তথ্য সংরক্ষিত রয়েছে
                </h3>
                <p className="text-xs text-gray-500 max-w-md mx-auto">
                  আপনার তথ্য অ্যাডমিন পর্যালোচনার জন্য সফলভাবে জমা দেওয়া হয়েছে।
                </p>
              </div>

              {/* Saved Details Summary Card */}
              <div className="bg-white rounded-2xl border border-sky-200/90 shadow-2xs p-5 max-w-lg w-full text-left space-y-2.5 text-xs">
                <div className="flex items-center justify-between border-b border-gray-100 pb-2">
                  <div className="flex items-center gap-2 font-bold text-gray-800">
                    <FileText className="w-4 h-4 text-[#009ac7]" />
                    <span>আইডি ও ব্যাংক সারাংশ</span>
                  </div>
                  <span className="text-[10px] font-semibold text-amber-700 bg-amber-50 px-2 py-0.5 rounded-full border border-amber-200">
                    Under Review
                  </span>
                </div>
                <div className="grid grid-cols-2 gap-2 text-xs">
                  <div>
                    <span className="text-gray-400 block text-[11px]">Seller Type:</span>
                    <span className="font-semibold text-gray-800 capitalize">{sellerType}</span>
                  </div>
                  <div>
                    <span className="text-gray-400 block text-[11px]">Document Type:</span>
                    <span className="font-semibold text-gray-800">{idBankData.idType}</span>
                  </div>
                  <div>
                    <span className="text-gray-400 block text-[11px]">Document Number:</span>
                    <span className="font-mono font-semibold text-gray-800">{idBankData.idNumber || "Submitted"}</span>
                  </div>
                  <div>
                    <span className="text-gray-400 block text-[11px]">Bank Name:</span>
                    <span className="font-semibold text-gray-800">{idBankData.bankName}</span>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
                <button
                  type="button"
                  onClick={() => {
                    setShowIdBankModal(true);
                    setIdBankModalStep("form");
                  }}
                  className="px-5 py-2.5 rounded-xl border border-gray-300 hover:bg-white bg-white/70 text-gray-700 font-semibold text-xs transition cursor-pointer shadow-2xs"
                >
                  Edit / তথ্য পরিবর্তন করুন
                </button>
                <button
                  type="button"
                  onClick={() => setCurrentStep(4)}
                  className="px-6 py-2.5 rounded-xl bg-[#009ac7] hover:bg-[#0089b3] text-white font-semibold text-xs shadow-xs transition cursor-pointer flex items-center gap-1.5"
                >
                  <span>View Review Status</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          ) : (
            <div className="bg-[#e8f7fd] rounded-2xl sm:rounded-3xl p-6 sm:p-10 text-center flex flex-col items-center justify-center space-y-6 animate-in fade-in">
              {/* Two Selectable Cards (Individual Seller vs Corporate) */}
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6 w-full max-w-2xl">
                {/* Card 1: Individual Seller */}
                <div
                  onClick={() => {
                    setSellerType("individual");
                    setIdBankData((prev) => ({ ...prev, idType: "National ID (NID)" }));
                  }}
                  className={`flex-1 bg-white rounded-2xl p-5 border-2 transition cursor-pointer ${
                    sellerType === "individual"
                      ? "border-[#009ac7] shadow-sm"
                      : "border-transparent hover:border-gray-200"
                  }`}
                >
                  <div className="text-xs sm:text-sm font-bold text-gray-800 mb-4">
                    Individual Seller
                  </div>
                  <div className="flex items-center justify-center gap-6 sm:gap-8">
                    {/* Personal ID Icon */}
                    <div className="flex flex-col items-center gap-1.5">
                      <div className="w-10 h-10 rounded-full bg-[#f39c12] text-white flex items-center justify-center shadow-xs">
                        <svg
                          viewBox="0 0 24 24"
                          fill="currentColor"
                          className="w-5 h-5 text-white"
                        >
                          <path d="M4 4h16a2 2 0 012 2v12a2 2 0 01-2 2H4a2 2 0 01-2-2V6a2 2 0 012-2zm4 4a2 2 0 100 4 2 2 0 000-4zm-2 7a3 3 0 016 0H6zm9-6h5v1.5h-5V9zm0 3h5v1.5h-5V12zm0 3h3v1.5h-3V15z" />
                        </svg>
                      </div>
                      <span className="text-[11px] font-semibold text-gray-700">Personal ID</span>
                    </div>

                    {/* Bank Document Icon */}
                    <div className="flex flex-col items-center gap-1.5">
                      <div className="w-10 h-10 rounded-full bg-[#009ac7] text-white flex items-center justify-center shadow-xs">
                        <svg
                          viewBox="0 0 24 24"
                          fill="currentColor"
                          className="w-5 h-5 text-white"
                        >
                          <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8l-6-6zm-1 2l5 5h-5V4zM8 12h8v1.5H8V12zm0 3h8v1.5H8V15zm0 3h5v1.5H8V18z" />
                        </svg>
                      </div>
                      <span className="text-[11px] font-semibold text-gray-700">Bank Document</span>
                    </div>
                  </div>
                </div>

                {/* Card 2: Corporate */}
                <div
                  onClick={() => {
                    setSellerType("corporate");
                    setIdBankData((prev) => ({ ...prev, idType: "Trade License" }));
                  }}
                  className={`flex-1 bg-white rounded-2xl p-5 border-2 transition cursor-pointer ${
                    sellerType === "corporate"
                      ? "border-[#009ac7] shadow-sm"
                      : "border-transparent hover:border-gray-200"
                  }`}
                >
                  <div className="text-xs sm:text-sm font-bold text-gray-800 mb-4">
                    Corporate
                  </div>
                  <div className="flex items-center justify-center gap-6 sm:gap-8">
                    {/* Trade License Icon */}
                    <div className="flex flex-col items-center gap-1.5">
                      <div className="w-10 h-10 rounded-full bg-[#00bcd4] text-white flex items-center justify-center shadow-xs">
                        <svg
                          viewBox="0 0 24 24"
                          fill="currentColor"
                          className="w-5 h-5 text-white"
                        >
                          <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                        </svg>
                      </div>
                      <span className="text-[11px] font-semibold text-gray-700">Trade License</span>
                    </div>

                    {/* Bank Document Icon */}
                    <div className="flex flex-col items-center gap-1.5">
                      <div className="w-10 h-10 rounded-full bg-[#009ac7] text-white flex items-center justify-center shadow-xs">
                        <svg
                          viewBox="0 0 24 24"
                          fill="currentColor"
                          className="w-5 h-5 text-white"
                        >
                          <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8l-6-6zm-1 2l5 5h-5V4zM8 12h8v1.5H8V12zm0 3h8v1.5H8V15zm0 3h5v1.5H8V18z" />
                        </svg>
                      </div>
                      <span className="text-[11px] font-semibold text-gray-700">Bank Document</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Heading */}
              <h3 className="text-base sm:text-lg font-bold text-gray-900 tracking-tight">
                Add a Valid Government ID and Bank document
              </h3>

              {/* Action Button */}
              <button
                type="button"
                onClick={() => {
                  setShowIdBankModal(true);
                  setIdBankModalStep("form");
                }}
                className="px-14 py-2.5 rounded-lg bg-[#009ac7] hover:bg-[#0089b3] active:bg-[#007ba1] text-white font-semibold text-xs sm:text-sm shadow-xs transition cursor-pointer"
              >
                Add
              </button>

              {/* Subtext */}
              <p className="text-xs text-gray-500 font-normal">
                Your valid government ID and Bank document will be used to process your payments.
              </p>
            </div>
          )
        )}

        {/* ======================================================== */}
        {/* STEP 4: UNDER REVIEW / ACCOUNT REVIEW                    */}
        {/* ======================================================== */}
        {currentStep === 4 && (
          sellerStatus === "approved" || sellerStatus === "active" ? (
            <div className="bg-emerald-50/80 border border-emerald-200 rounded-2xl sm:rounded-3xl p-6 sm:p-12 text-center flex flex-col items-center justify-center space-y-4 animate-in fade-in">
              <div className="w-16 h-16 rounded-full bg-emerald-100 border border-emerald-300 flex items-center justify-center text-emerald-600 shadow-xs">
                <Check className="w-9 h-9 stroke-[3]" />
              </div>

              <div className="space-y-1.5 max-w-lg">
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-semibold">
                  <Check className="w-3.5 h-3.5 stroke-[2.5]" />
                  Account Approved
                </div>
                <h3 className="text-base sm:text-xl font-bold text-gray-900 tracking-tight pt-1">
                  অভিনন্দন! আপনার সেলার অ্যাকাউন্ট অনুমোদিত হয়েছে 🎉
                </h3>
                <p className="text-xs text-gray-600 leading-relaxed">
                  অ্যাডমিন কর্তৃক আপনার আবেদন সফলভাবে অনুমোদিত হয়েছে। আপনার সেলার ড্যাশবোর্ডের সাইডবারের সকল পেইজ এবং ফিচার সম্পূর্ণ আনলক করা হয়েছে।
                </p>
              </div>

              <button
                type="button"
                onClick={() => {
                  if (typeof window !== "undefined") {
                    localStorage.setItem("bekolpo_seller_onboarded", "true");
                  }
                  onComplete();
                }}
                className="px-8 py-3 bg-[#00c274] hover:bg-[#00b068] text-white text-xs sm:text-sm font-bold rounded-xl shadow-md transition cursor-pointer flex items-center gap-2"
              >
                <span>Go to Seller Dashboard</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          ) : (
            <div className="bg-amber-50/70 border border-amber-200/80 rounded-2xl sm:rounded-3xl p-6 sm:p-10 text-center flex flex-col items-center justify-center space-y-4 animate-in fade-in">
              <div className="w-16 h-16 rounded-full bg-amber-100 border border-amber-300 flex items-center justify-center text-amber-600 shadow-xs">
                <Clock className="w-8 h-8 animate-pulse" />
              </div>

              <div className="space-y-1.5 max-w-lg">
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-100 text-amber-800 text-xs font-semibold">
                  <span className="w-2 h-2 rounded-full bg-amber-500 animate-ping" />
                  Account Review Status: Under Review
                </div>
                <h3 className="text-base sm:text-lg font-bold text-gray-900 tracking-tight pt-1">
                  আপনার একাউন্ট পর্যালোচনায় রয়েছে (Under Review)
                </h3>
                <p className="text-xs text-gray-600 leading-relaxed">
                  আপনার গভর্মেন্ট আইডি ও ব্যাংক ইনফরমেশন অ্যাডমিনের নিকট অনুমোদনের জন্য সফলভাবে জমা হয়েছে। অ্যাডমিন কর্তৃক অ্যাপ্রুভ (Approved) হওয়ার সাথে সাথে আপনার সেলার ড্যাশবোর্ডের সাইডবারের সকল পেইজ এবং ফিচার সম্পূর্ণ আনলক হয়ে যাবে।
                </p>
              </div>

              {/* Submitted Details Summary Card */}
              <div className="bg-white/90 border border-amber-200/90 rounded-2xl p-4 text-xs text-gray-700 w-full max-w-md text-left shadow-2xs space-y-2">
                <div className="text-xs font-bold text-gray-900 border-b border-gray-100 pb-1.5 flex items-center justify-between">
                  <span>জমা দেওয়া তথ্যাবলী</span>
                  <span className="text-[10px] font-semibold text-amber-700 bg-amber-100 px-2 py-0.5 rounded-full">
                    Pending Approval
                  </span>
                </div>
                <div className="flex justify-between py-0.5">
                  <span className="text-gray-500">Document Type:</span>
                  <span className="font-semibold text-gray-800">{idBankData.idType}</span>
                </div>
                <div className="flex justify-between py-0.5">
                  <span className="text-gray-500">Document Number:</span>
                  <span className="font-mono font-medium text-gray-800">{idBankData.idNumber || "Submitted"}</span>
                </div>
                <div className="flex justify-between py-0.5">
                  <span className="text-gray-500">Bank Name:</span>
                  <span className="font-semibold text-gray-800">{idBankData.bankName}</span>
                </div>
                <div className="flex justify-between py-0.5">
                  <span className="text-gray-500">Branch & Routing:</span>
                  <span className="text-gray-800">{idBankData.branch || "N/A"} ({idBankData.routingNumber || "N/A"})</span>
                </div>
                <div className="flex justify-between py-0.5">
                  <span className="text-gray-500">Account Holder:</span>
                  <span className="font-semibold text-gray-800">{idBankData.accountHolderName}</span>
                </div>
                <div className="flex justify-between py-0.5 border-t border-gray-100 pt-1">
                  <span className="text-gray-500">Warehouse Address:</span>
                  <span className="text-gray-800 font-medium text-right truncate max-w-[200px]">
                    {addressData.city ? `${addressData.city}, ${addressData.division}` : "Saved"}
                  </span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={handleCheckApprovalStatus}
                  disabled={checkingStatus}
                  className="px-6 py-2.5 bg-[#009ac7] hover:bg-[#0089b3] text-white text-xs font-semibold rounded-xl shadow-xs transition flex items-center gap-2 cursor-pointer disabled:opacity-50"
                >
                  <RotateCw className={`w-3.5 h-3.5 ${checkingStatus ? "animate-spin" : ""}`} />
                  {checkingStatus ? "Checking Status..." : "Check Approval Status"}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setShowIdBankModal(true);
                    setIdBankModalStep("form");
                  }}
                  className="px-4 py-2.5 border border-gray-300 hover:bg-gray-100 text-gray-700 text-xs font-semibold rounded-xl transition cursor-pointer"
                >
                  Edit Information
                </button>
              </div>
            </div>
          )
        )}
      </div>

      {/* ======================================================== */}
      {/* MODAL: ADD WAREHOUSE ADDRESS                             */}
      {/* ======================================================== */}
      {showAddressModal && (
        <div className="fixed inset-0 z-50 bg-black/40 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl p-6 sm:p-7 max-w-lg w-full shadow-2xl space-y-4 animate-in zoom-in-95 duration-150">
            <div className="flex items-center justify-between pb-3 border-b border-gray-100">
              <div className="flex items-center gap-2 text-gray-900">
                <MapPin className="w-5 h-5 text-[#009ac7]" />
                <h3 className="text-base font-bold">Add Warehouse Address</h3>
              </div>
              <button
                onClick={() => setShowAddressModal(false)}
                className="p-1.5 text-gray-400 hover:text-gray-700 rounded-lg"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveAddress} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1">
                    Division*
                  </label>
                  <select
                    value={addressData.division}
                    onChange={(e) =>
                      setAddressData({ ...addressData, division: e.target.value })
                    }
                    className="w-full px-3 py-2.5 rounded-xl border border-gray-300 text-xs bg-white focus:outline-none focus:border-[#009ac7]"
                  >
                    <option value="Dhaka">Dhaka</option>
                    <option value="Chittagong">Chittagong</option>
                    <option value="Rajshahi">Rajshahi</option>
                    <option value="Khulna">Khulna</option>
                    <option value="Sylhet">Sylhet</option>
                    <option value="Barisal">Barisal</option>
                    <option value="Rangpur">Rangpur</option>
                    <option value="Mymensingh">Mymensingh</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1">
                    City / District*
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Dhaka City"
                    value={addressData.city}
                    onChange={(e) =>
                      setAddressData({ ...addressData, city: e.target.value })
                    }
                    className="w-full px-3 py-2.5 rounded-xl border border-gray-300 text-xs focus:outline-none focus:border-[#009ac7]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1">
                    Thana / Area*
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Dhanmondi"
                    value={addressData.thana}
                    onChange={(e) =>
                      setAddressData({ ...addressData, thana: e.target.value })
                    }
                    className="w-full px-3 py-2.5 rounded-xl border border-gray-300 text-xs focus:outline-none focus:border-[#009ac7]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1">
                    Postal Code*
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. 1205"
                    value={addressData.postalCode}
                    onChange={(e) =>
                      setAddressData({ ...addressData, postalCode: e.target.value })
                    }
                    className="w-full px-3 py-2.5 rounded-xl border border-gray-300 text-xs focus:outline-none focus:border-[#009ac7]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1">
                  Detailed Street Address (House, Road, Area)*
                </label>
                <textarea
                  rows={2}
                  required
                  placeholder="e.g. House #14, Road #5, Dhanmondi R/A"
                  value={addressData.address}
                  onChange={(e) =>
                    setAddressData({ ...addressData, address: e.target.value })
                  }
                  className="w-full px-3 py-2.5 rounded-xl border border-gray-300 text-xs focus:outline-none focus:border-[#009ac7] resize-none"
                />
              </div>

              <div className="flex items-center justify-end gap-2 pt-2 border-t border-gray-100">
                <button
                  type="button"
                  onClick={() => setShowAddressModal(false)}
                  className="px-4 py-2 text-xs font-semibold text-gray-600 hover:bg-gray-100 rounded-xl cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-6 py-2.5 bg-[#009ac7] hover:bg-[#0089b3] text-white font-semibold text-xs rounded-xl shadow-xs cursor-pointer"
                >
                  Save Address & Proceed
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ======================================================== */}
      {/* MODAL: ADD ID & BANK INFORMATION                        */}
      {/* ======================================================== */}
      {showIdBankModal && (
        <div className="fixed inset-0 z-50 bg-black/40 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl p-6 sm:p-7 max-w-xl sm:max-w-2xl w-full shadow-2xl space-y-4 max-h-[90vh] overflow-y-auto animate-in zoom-in-95 duration-150">
            <div className="flex items-center justify-between pb-3 border-b border-gray-100">
              <div className="flex items-center gap-2 text-gray-900">
                <Building className="w-5 h-5 text-[#009ac7]" />
                <h3 className="text-base font-bold">
                  {sellerType === "corporate" ? "Corporate License & Bank" : "Government ID & Bank Information"}
                </h3>
              </div>
              <button
                onClick={() => setShowIdBankModal(false)}
                className="p-1.5 text-gray-400 hover:text-gray-700 rounded-lg cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {idBankModalStep === "form" ? (
              <form onSubmit={handleProceedToPreview} className="space-y-4">
                {previewError && (
                  <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-xs text-red-600 flex items-center gap-2">
                    <AlertTriangle className="w-4 h-4 shrink-0 text-red-500" />
                    <span>{previewError}</span>
                  </div>
                )}

                {/* ID Section */}
                <div className="p-4 bg-gray-50 rounded-2xl space-y-3.5 border border-gray-100">
                  <div className="text-xs font-bold text-gray-800 flex items-center gap-1.5">
                    <FileText className="w-3.5 h-3.5 text-[#009ac7]" />
                    {sellerType === "corporate" ? "1. Business Trade License / TIN" : "1. Personal Government ID"}
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-[11px] font-semibold text-gray-700 mb-1">
                        Document Type*
                      </label>
                      <select
                        value={idBankData.idType}
                        onChange={(e) => setIdBankData({ ...idBankData, idType: e.target.value })}
                        className="w-full px-3 py-2 rounded-xl border border-gray-300 text-xs bg-white focus:outline-none focus:border-[#009ac7]"
                      >
                        {sellerType === "corporate" ? (
                          <>
                            <option value="Trade License">Trade License</option>
                            <option value="TIN / BIN Certificate">TIN / BIN Certificate</option>
                          </>
                        ) : (
                          <>
                            <option value="National ID (NID)">National ID (NID)</option>
                            <option value="Passport">Passport</option>
                            <option value="Driving License">Driving License</option>
                          </>
                        )}
                      </select>
                    </div>

                    <div>
                      <label className="block text-[11px] font-semibold text-gray-700 mb-1">
                        {getDocNumberLabel(idBankData.idType)}
                      </label>
                      <input
                        type="text"
                        required
                        placeholder={getDocNumberPlaceholder(idBankData.idType)}
                        value={idBankData.idNumber}
                        onChange={(e) => setIdBankData({ ...idBankData, idNumber: e.target.value })}
                        className="w-full px-3 py-2 rounded-xl border border-gray-300 text-xs bg-white focus:outline-none focus:border-[#009ac7]"
                      />
                    </div>
                  </div>

                  {/* ID Photo Upload: Front & Back for NID or Driving License, Single for others */}
                  {(idBankData.idType === "National ID (NID)" || idBankData.idType === "Driving License") ? (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                      {/* Front Part */}
                      <div>
                        <div className="flex items-center justify-between mb-1">
                          <label className="text-[11px] font-semibold text-gray-700">
                            Front Part Photo*
                          </label>
                          {idFrontFile && (
                            <button
                              type="button"
                              onClick={() => setIdFrontFile(null)}
                              className="text-[10px] text-red-500 hover:text-red-700 flex items-center gap-0.5 cursor-pointer"
                            >
                              <X className="w-3 h-3" /> Remove
                            </button>
                          )}
                        </div>
                        <label className={`block border-2 border-dashed rounded-xl p-3 text-center cursor-pointer transition ${
                          idFrontFile
                            ? "border-emerald-400 bg-emerald-50/50"
                            : "border-gray-300 hover:border-[#009ac7] bg-white hover:bg-sky-50/20"
                        }`}>
                          <input
                            type="file"
                            accept="image/*,.pdf"
                            className="hidden"
                            onChange={(e) => {
                              if (e.target.files && e.target.files[0]) {
                                setIdFrontFile(e.target.files[0]);
                              }
                            }}
                          />
                          {idFrontFile ? (
                            <div className="flex items-center justify-center gap-2 text-emerald-700">
                              <Check className="w-4 h-4 text-emerald-600 shrink-0" />
                              <div className="text-left overflow-hidden">
                                <p className="text-xs font-semibold truncate max-w-[180px] text-gray-800">
                                  {idFrontFile.name}
                                </p>
                                <p className="text-[10px] text-emerald-600">Front Part Selected ✓</p>
                              </div>
                            </div>
                          ) : (
                            <div className="py-1">
                              <Upload className="w-5 h-5 text-[#009ac7] mx-auto mb-1" />
                              <p className="text-xs font-semibold text-gray-700">Upload Front Part</p>
                              <p className="text-[10px] text-gray-400 mt-0.5">Size between 330x330 and 5000x5000 px</p>
                            </div>
                          )}
                        </label>
                      </div>

                      {/* Back Part */}
                      <div>
                        <div className="flex items-center justify-between mb-1">
                          <label className="text-[11px] font-semibold text-gray-700">
                            Back Part Photo*
                          </label>
                          {idBackFile && (
                            <button
                              type="button"
                              onClick={() => setIdBackFile(null)}
                              className="text-[10px] text-red-500 hover:text-red-700 flex items-center gap-0.5 cursor-pointer"
                            >
                              <X className="w-3 h-3" /> Remove
                            </button>
                          )}
                        </div>
                        <label className={`block border-2 border-dashed rounded-xl p-3 text-center cursor-pointer transition ${
                          idBackFile
                            ? "border-emerald-400 bg-emerald-50/50"
                            : "border-gray-300 hover:border-[#009ac7] bg-white hover:bg-sky-50/20"
                        }`}>
                          <input
                            type="file"
                            accept="image/*,.pdf"
                            className="hidden"
                            onChange={(e) => {
                              if (e.target.files && e.target.files[0]) {
                                setIdBackFile(e.target.files[0]);
                              }
                            }}
                          />
                          {idBackFile ? (
                            <div className="flex items-center justify-center gap-2 text-emerald-700">
                              <Check className="w-4 h-4 text-emerald-600 shrink-0" />
                              <div className="text-left overflow-hidden">
                                <p className="text-xs font-semibold truncate max-w-[180px] text-gray-800">
                                  {idBackFile.name}
                                </p>
                                <p className="text-[10px] text-emerald-600">Back Part Selected ✓</p>
                              </div>
                            </div>
                          ) : (
                            <div className="py-1">
                              <Upload className="w-5 h-5 text-[#009ac7] mx-auto mb-1" />
                              <p className="text-xs font-semibold text-gray-700">Upload Back Part</p>
                              <p className="text-[10px] text-gray-400 mt-0.5">Size between 330x330 and 5000x5000 px</p>
                            </div>
                          )}
                        </label>
                      </div>
                    </div>
                  ) : (
                    <div className="pt-1">
                      <div className="flex items-center justify-between mb-1">
                        <label className="text-[11px] font-semibold text-gray-700">
                          Upload ID / License Document Copy*
                        </label>
                        {idSingleFile && (
                          <button
                            type="button"
                            onClick={() => setIdSingleFile(null)}
                            className="text-[10px] text-red-500 hover:text-red-700 flex items-center gap-0.5 cursor-pointer"
                          >
                            <X className="w-3 h-3" /> Remove
                          </button>
                        )}
                      </div>
                      <label className={`block border-2 border-dashed rounded-xl p-3 text-center cursor-pointer transition ${
                        idSingleFile
                          ? "border-emerald-400 bg-emerald-50/50"
                            : "border-gray-300 hover:border-[#009ac7] bg-white hover:bg-sky-50/20"
                      }`}>
                        <input
                          type="file"
                          accept="image/*,.pdf"
                          className="hidden"
                          onChange={(e) => {
                            if (e.target.files && e.target.files[0]) {
                              setIdSingleFile(e.target.files[0]);
                            }
                          }}
                        />
                        {idSingleFile ? (
                          <div className="flex items-center justify-center gap-2 text-emerald-700">
                            <Check className="w-4 h-4 text-emerald-600 shrink-0" />
                            <div className="text-left overflow-hidden">
                              <p className="text-xs font-semibold truncate max-w-[280px] text-gray-800">
                                {idSingleFile.name}
                              </p>
                              <p className="text-[10px] text-emerald-600">Document Uploaded ✓</p>
                            </div>
                          </div>
                        ) : (
                          <div className="py-1">
                            <Upload className="w-5 h-5 text-[#009ac7] mx-auto mb-1" />
                            <p className="text-xs font-semibold text-gray-700">Click to upload document photo/copy</p>
                            <p className="text-[10px] text-gray-400 mt-0.5">Size between 330x330 and 5000x5000 px (JPG, PNG, PDF)</p>
                          </div>
                        )}
                      </label>
                    </div>
                  )}
                </div>

                {/* Bank Details Section */}
                <div className="p-4 bg-gray-50 rounded-2xl space-y-3.5 border border-gray-100">
                  <div className="flex items-center justify-between">
                    <div className="text-xs font-bold text-gray-800 flex items-center gap-1.5">
                      <CreditCard className="w-3.5 h-3.5 text-[#009ac7]" />
                      2. Bank Details
                    </div>
                    <span className="text-[10px] text-gray-400">Used for processing payouts</span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {/* Bank Name */}
                    <div>
                      <label className="block text-[11px] font-semibold text-gray-700 mb-1">
                        Bank Name*
                      </label>
                      <select
                        required
                        value={idBankData.bankName}
                        onChange={(e) => setIdBankData({ ...idBankData, bankName: e.target.value })}
                        className="w-full px-3 py-2 rounded-xl border border-gray-300 text-xs bg-white focus:outline-none focus:border-[#009ac7]"
                      >
                        <option value="BRAC Bank">BRAC Bank</option>
                        <option value="City Bank">The City Bank</option>
                        <option value="Dutch-Bangla Bank">Dutch-Bangla Bank</option>
                        <option value="Islami Bank">Islami Bank Bangladesh</option>
                        <option value="Eastern Bank">Eastern Bank PLC</option>
                        <option value="Sonali Bank">Sonali Bank</option>
                        <option value="Dhaka Bank">Dhaka Bank</option>
                        <option value="Mutual Trust Bank">Mutual Trust Bank</option>
                        <option value="Prime Bank">Prime Bank</option>
                        <option value="United Commercial Bank (UCB)">United Commercial Bank (UCB)</option>
                        <option value="Pubali Bank">Pubali Bank</option>
                        <option value="Standard Chartered">Standard Chartered Bank</option>
                        <option value="bKash Merchant">bKash Merchant Account</option>
                        <option value="Nagad Merchant">Nagad Merchant Account</option>
                      </select>
                    </div>

                    {/* Branch */}
                    <div>
                      <label className="block text-[11px] font-semibold text-gray-700 mb-1">
                        Branch*
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. Dhanmondi Branch"
                        value={idBankData.branch}
                        onChange={(e) => setIdBankData({ ...idBankData, branch: e.target.value })}
                        className="w-full px-3 py-2 rounded-xl border border-gray-300 text-xs bg-white focus:outline-none focus:border-[#009ac7]"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {/* Routing No */}
                    <div>
                      <label className="block text-[11px] font-semibold text-gray-700 mb-1">
                        Routing No*
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. 060271829"
                        value={idBankData.routingNumber}
                        onChange={(e) => setIdBankData({ ...idBankData, routingNumber: e.target.value })}
                        className="w-full px-3 py-2 rounded-xl border border-gray-300 text-xs bg-white focus:outline-none focus:border-[#009ac7]"
                      />
                    </div>

                    {/* Account No */}
                    <div>
                      <label className="block text-[11px] font-semibold text-gray-700 mb-1">
                        Account No*
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. 150120XXXXXXXX"
                        value={idBankData.accountNumber}
                        onChange={(e) => setIdBankData({ ...idBankData, accountNumber: e.target.value })}
                        className="w-full px-3 py-2 rounded-xl border border-gray-300 text-xs bg-white focus:outline-none focus:border-[#009ac7]"
                      />
                    </div>
                  </div>

                  {/* Account Holder name */}
                  <div>
                    <label className="block text-[11px] font-semibold text-gray-700 mb-1">
                      Account Holder name*
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Enter account holder name as per bank document"
                      value={idBankData.accountHolderName}
                      onChange={(e) => setIdBankData({ ...idBankData, accountHolderName: e.target.value })}
                      className="w-full px-3 py-2 rounded-xl border border-gray-300 text-xs bg-white focus:outline-none focus:border-[#009ac7]"
                    />
                  </div>

                  {/* Bank Document Upload Box (Matching exact user specification) */}
                  <div className="pt-1">
                    <div className="flex items-center justify-between mb-1">
                      <label className="text-[11px] font-semibold text-gray-700">
                        Bank Document
                      </label>
                      {bankDocFile && (
                        <button
                          type="button"
                          onClick={() => setBankDocFile(null)}
                          className="text-[10px] text-red-500 hover:text-red-700 flex items-center gap-0.5 cursor-pointer"
                        >
                          <X className="w-3 h-3" /> Remove
                        </button>
                      )}
                    </div>

                    <label className={`block border-2 border-dashed rounded-xl p-4 text-center cursor-pointer transition ${
                      bankDocFile
                        ? "border-emerald-400 bg-emerald-50/50"
                        : "border-gray-300 hover:border-[#009ac7] bg-white hover:bg-sky-50/20"
                    }`}>
                      <input
                        type="file"
                        accept="image/*,.pdf"
                        className="hidden"
                        onChange={(e) => {
                          if (e.target.files && e.target.files[0]) {
                            setBankDocFile(e.target.files[0]);
                          }
                        }}
                      />
                      {bankDocFile ? (
                        <div className="flex items-center justify-center gap-2 text-emerald-700">
                          <Check className="w-4 h-4 text-emerald-600 shrink-0" />
                          <div className="text-left overflow-hidden">
                            <p className="text-xs font-semibold truncate max-w-[280px] text-gray-800">
                              {bankDocFile.name}
                            </p>
                            <p className="text-[10px] text-emerald-600">Bank Document Uploaded ✓</p>
                          </div>
                        </div>
                      ) : (
                        <div className="py-1">
                          <Upload className="w-5 h-5 text-[#009ac7] mx-auto mb-1" />
                          <p className="text-xs font-semibold text-gray-800">
                            Bank Information Document The first page of book bank*
                          </p>
                          <p className="text-[10px] text-gray-400 mt-1">
                            Size between 330x330 and 5000x5000 px
                          </p>
                        </div>
                      )}
                    </label>
                  </div>
                </div>

                <div className="flex items-center justify-end gap-2 pt-2 border-t border-gray-100">
                  <button
                    type="button"
                    onClick={() => setShowIdBankModal(false)}
                    className="px-4 py-2 text-xs font-semibold text-gray-600 hover:bg-gray-100 rounded-xl cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-6 py-2.5 bg-[#009ac7] hover:bg-[#0089b3] text-white font-semibold text-xs rounded-xl shadow-xs cursor-pointer flex items-center gap-1.5"
                  >
                    <span>Preview & Submit</span>
                    <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </form>
            ) : (
              /* Preview & Submit Screen */
              <div className="space-y-4 animate-in fade-in">
                <div className="bg-sky-50 border border-sky-200 rounded-2xl p-3.5 flex items-center gap-2 text-xs text-sky-900">
                  <Check className="w-4 h-4 text-[#009ac7] shrink-0" />
                  <div>
                    <span className="font-bold">আবেদন প্রিভিউ: </span>
                    <span>সাবমিট করার আগে তথ্যগুলো ভালোভাবে মিলিয়ে নিন।</span>
                  </div>
                </div>

                {/* Section 1: ID Information */}
                <div className="p-4 bg-gray-50 rounded-2xl border border-gray-200/80 space-y-2 text-xs">
                  <div className="font-bold text-gray-900 border-b border-gray-200 pb-2 flex items-center justify-between">
                    <span className="flex items-center gap-1.5">
                      <FileText className="w-4 h-4 text-[#009ac7]" />
                      ১. গভর্মেন্ট / বিজনেস আইডি তথ্য
                    </span>
                    <span className="text-[11px] font-semibold text-gray-600 bg-white px-2 py-0.5 rounded-full border border-gray-200">
                      {sellerType === "corporate" ? "Corporate" : "Individual"}
                    </span>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1">
                    <div>
                      <span className="text-gray-400 block text-[11px]">Document Type:</span>
                      <span className="font-semibold text-gray-800">{idBankData.idType}</span>
                    </div>
                    <div>
                      <span className="text-gray-400 block text-[11px]">{getDocNumberLabel(idBankData.idType)}:</span>
                      <span className="font-mono font-semibold text-gray-800">{idBankData.idNumber}</span>
                    </div>
                  </div>
                  <div className="pt-2 border-t border-gray-200/60">
                    <span className="text-gray-400 block text-[11px] mb-1">Attached Document(s):</span>
                    <div className="flex flex-wrap gap-2">
                      {idBankData.idType === "National ID (NID)" || idBankData.idType === "Driving License" ? (
                        <>
                          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-800 text-[11px] font-medium">
                            <Check className="w-3 h-3 text-emerald-600" />
                            Front: {idFrontFile ? idFrontFile.name : "Front Part attached ✓"}
                          </span>
                          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-800 text-[11px] font-medium">
                            <Check className="w-3 h-3 text-emerald-600" />
                            Back: {idBackFile ? idBackFile.name : "Back Part attached ✓"}
                          </span>
                        </>
                      ) : (
                        <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-800 text-[11px] font-medium">
                          <Check className="w-3 h-3 text-emerald-600" />
                          Doc: {idSingleFile ? idSingleFile.name : "Document copy attached ✓"}
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                {/* Section 2: Bank Information */}
                <div className="p-4 bg-gray-50 rounded-2xl border border-gray-200/80 space-y-2 text-xs">
                  <div className="font-bold text-gray-900 border-b border-gray-200 pb-2 flex items-center justify-between">
                    <span className="flex items-center gap-1.5">
                      <CreditCard className="w-4 h-4 text-[#009ac7]" />
                      ২. ব্যাংক এবং পেআউট অ্যাকাউন্ট
                    </span>
                    <span className="text-[11px] font-semibold text-[#009ac7] bg-sky-50 px-2 py-0.5 rounded-full border border-sky-200">
                      Bank Details
                    </span>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1">
                    <div>
                      <span className="text-gray-400 block text-[11px]">Bank Name:</span>
                      <span className="font-semibold text-gray-800">{idBankData.bankName}</span>
                    </div>
                    <div>
                      <span className="text-gray-400 block text-[11px]">Branch:</span>
                      <span className="font-semibold text-gray-800">{idBankData.branch}</span>
                    </div>
                    <div>
                      <span className="text-gray-400 block text-[11px]">Routing Number:</span>
                      <span className="font-mono font-semibold text-gray-800">{idBankData.routingNumber}</span>
                    </div>
                    <div>
                      <span className="text-gray-400 block text-[11px]">Account Number:</span>
                      <span className="font-mono font-semibold text-gray-800">{idBankData.accountNumber}</span>
                    </div>
                    <div className="sm:col-span-2">
                      <span className="text-gray-400 block text-[11px]">Account Holder Name:</span>
                      <span className="font-semibold text-gray-900">{idBankData.accountHolderName}</span>
                    </div>
                  </div>
                  <div className="pt-2 border-t border-gray-200/60">
                    <span className="text-gray-400 block text-[11px] mb-1">Attached Bank Document:</span>
                    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-800 text-[11px] font-medium">
                      <Check className="w-3 h-3 text-emerald-600" />
                      {bankDocFile ? bankDocFile.name : "First page of book bank attached ✓"}
                    </span>
                  </div>
                </div>

                {/* Section 3: Warehouse Address Summary */}
                <div className="p-3.5 bg-sky-50/60 rounded-2xl border border-sky-200 space-y-1 text-xs">
                  <div className="font-bold text-gray-800 flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-[#009ac7]" />
                    <span>৩. সংরক্ষিত ওয়্যারহাউস ঠিকানা</span>
                  </div>
                  <p className="text-gray-700 font-medium">
                    {addressData.address ? `${addressData.address}, ` : ""}
                    {addressData.thana ? `${addressData.thana}, ` : ""}
                    {addressData.city ? `${addressData.city}, ` : ""}
                    {addressData.division} {addressData.postalCode ? ` - ${addressData.postalCode}` : ""}
                  </p>
                </div>

                {/* Warning / Notice */}
                <div className="p-3 rounded-xl bg-amber-50 border border-amber-200 text-[11px] text-amber-900 flex items-start gap-2">
                  <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                  <p className="leading-relaxed">
                    সাবমিট সম্পন্ন হলে আপনার অ্যাকাউন্ট পর্যালোচনায় চলে যাবে (<b>Under Review</b>) এবং অ্যাডমিন অনুমোদনের সাথে সাথে সাইডবারের সকল অপশন আনলক হবে।
                  </p>
                </div>

                {/* Modal Footer Actions */}
                <div className="flex items-center justify-between pt-2 border-t border-gray-100">
                  <button
                    type="button"
                    onClick={() => setIdBankModalStep("form")}
                    className="px-4 py-2.5 border border-gray-300 text-xs font-semibold text-gray-700 hover:bg-gray-100 rounded-xl cursor-pointer"
                  >
                    ← Back / পরিবর্তন করুন
                  </button>
                  <button
                    type="button"
                    onClick={() => handleSaveIdBank()}
                    className="px-6 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-xs rounded-xl shadow-xs cursor-pointer flex items-center gap-1.5"
                  >
                    <Check className="w-4 h-4 stroke-[2.5]" />
                    <span>Confirm & Submit for Approval</span>
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

    </div>
  );
}
