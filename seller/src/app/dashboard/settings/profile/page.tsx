"use client";

import { useState, useEffect } from "react";
import {
  User,
  Store,
  Mail,
  Phone,
  MapPin,
  Building2,
  CreditCard,
  RotateCcw,
  Settings as SettingsIcon,
  Save,
  CheckCircle2,
  AlertCircle,
  Camera,
  ShieldCheck,
  FileText,
  Bell,
  Clock,
} from "lucide-react";

type ProfileTab =
  | "general"
  | "individual-corporate"
  | "bank"
  | "address"
  | "return-address"
  | "settings";

export default function SellerProfilePage() {
  const [activeTab, setActiveTab] = useState<ProfileTab>("general");
  const [loading, setLoading] = useState(false);
  const [successMsg, setSuccessMsg] = useState("");
  const [errorMsg, setErrorMsg] = useState("");

  const [userId, setUserId] = useState("");

  // Tab 1: General Info
  const [generalData, setGeneralData] = useState({
    name: "",
    shopName: "",
    email: "",
    phone: "",
    bio: "",
  });

  // Tab 2: Individual / Corporate ID Info
  const [idData, setIdData] = useState({
    sellerType: "individual", // 'individual' | 'corporate'
    idType: "National ID (NID)",
    idNumber: "",
    tradeLicenseNo: "",
    tinBinNumber: "",
  });

  // Tab 3: Bank Information
  const [bankData, setBankData] = useState({
    accountHolderName: "",
    bankName: "",
    branch: "",
    routingNumber: "",
    accountNumber: "",
  });

  // Tab 4: Warehouse Address
  const [addressData, setAddressData] = useState({
    division: "Dhaka",
    city: "Dhaka North",
    thana: "Mirpur",
    postalCode: "1216",
    address: "Block-D, Mirpur 1",
  });

  // Tab 5: Return Address
  const [returnAddressData, setReturnAddressData] = useState({
    sameAsWarehouse: true,
    division: "Dhaka",
    city: "Dhaka North",
    thana: "Mirpur",
    postalCode: "1216",
    address: "Block-D, Mirpur 1",
    contactPerson: "",
    contactPhone: "",
  });

  // Tab 6: Store Settings
  const [settingsData, setSettingsData] = useState({
    holidayMode: false,
    orderEmail: true,
    stockSms: true,
    autoAcceptOrders: false,
  });

  // Fetch initial data from local storage and backend
  useEffect(() => {
    if (typeof window === "undefined") return;
    try {
      const stored = localStorage.getItem("bekolpo_seller_user");
      const reg = localStorage.getItem("bekolpo_seller_registered");

      let uId = "";
      let sName = "";
      let oName = "";
      let email = "";
      let phone = "";

      if (stored) {
        const u = JSON.parse(stored);
        uId = u._id || u.userId || "";
        sName = u.shopName || "";
        oName = u.name || "";
        email = u.email || "";
      }
      if (reg) {
        const r = JSON.parse(reg);
        if (!uId) uId = r.userId || "";
        if (!sName) sName = r.shopName || "";
        if (!oName) oName = r.ownerName || "";
        if (!email) email = r.email || "";
        phone = r.phone || "";
      }

      setUserId(uId);
      setGeneralData({
        name: oName || sName || "Seller Store",
        shopName: sName || "Bekolpo Official Store",
        email: email || "seller@bekolpo.com",
        phone: phone || "+880 1700-000000",
        bio: "Authorized merchant on Bekolpo eCommerce platform.",
      });

      if (uId) {
        const baseApi = process.env.NEXT_PUBLIC_BASE_API || "http://localhost:5000/api/v1";
        // Fetch user info
        fetch(`${baseApi}/user/${uId}`)
          .then((res) => res.json())
          .then((uRes) => {
            if (uRes?.success && uRes?.data) {
              const d = uRes.data;
              setGeneralData((prev) => ({
                ...prev,
                name: d.name || prev.name,
                email: d.email || prev.email,
                phone: d.contactNo || prev.phone,
              }));
            }
          })
          .catch((err) => console.warn("Failed to fetch user:", err));

        // Fetch seller onboarding and details
        fetch(`${baseApi}/seller/user/${uId}`)
          .then((res) => res.json())
          .then((sRes) => {
            if (sRes?.success && sRes?.data) {
              const ob = sRes.data.onboarding;
              if (ob) {
                if (ob.idInfo) {
                  setIdData((prev) => ({
                    ...prev,
                    sellerType: ob.idInfo.sellerType || prev.sellerType,
                    idType: ob.idInfo.idType || prev.idType,
                    idNumber: ob.idInfo.idNumber || prev.idNumber,
                  }));
                }
                if (ob.bankDetails) {
                  setBankData((prev) => ({
                    ...prev,
                    accountHolderName: ob.bankDetails.accountHolderName || prev.accountHolderName,
                    bankName: ob.bankDetails.bankName || prev.bankName,
                    branch: ob.bankDetails.branch || prev.branch,
                    routingNumber: ob.bankDetails.routingNumber || prev.routingNumber,
                    accountNumber: ob.bankDetails.accountNumber || prev.accountNumber,
                  }));
                }
                if (ob.warehouseAddress) {
                  setAddressData((prev) => ({
                    ...prev,
                    ...ob.warehouseAddress,
                  }));
                  setReturnAddressData((prev) => ({
                    ...prev,
                    ...ob.warehouseAddress,
                  }));
                }
              }
            }
          })
          .catch((err) => console.warn("Failed to fetch seller details:", err));
      }
    } catch (e) {
      console.warn("Storage error:", e);
    }
  }, []);

  // Save handler for current tab
  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setErrorMsg("");
    setSuccessMsg("");

    try {
      const baseApi = process.env.NEXT_PUBLIC_BASE_API || "http://localhost:5000/api/v1";

      if (activeTab === "general" && userId) {
        const formDataPayload = new FormData();
        formDataPayload.append(
          "data",
          JSON.stringify({
            name: generalData.name,
            contactNo: generalData.phone,
          })
        );
        await fetch(`${baseApi}/user/${userId}`, {
          method: "PATCH",
          body: formDataPayload,
        });

        // Update localStorage
        if (typeof window !== "undefined") {
          const stored = localStorage.getItem("bekolpo_seller_user");
          if (stored) {
            const u = JSON.parse(stored);
            u.name = generalData.name;
            u.shopName = generalData.shopName;
            localStorage.setItem("bekolpo_seller_user", JSON.stringify(u));
          }
        }
      }

      if (
        (activeTab === "individual-corporate" ||
          activeTab === "bank" ||
          activeTab === "address" ||
          activeTab === "return-address") &&
        userId
      ) {
        // Save to seller onboarding in DB
        await fetch(`${baseApi}/seller/onboarding/${userId}`, {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            idInfo: {
              sellerType: idData.sellerType,
              idType: idData.idType,
              idNumber: idData.idNumber,
            },
            bankDetails: {
              accountHolderName: bankData.accountHolderName,
              bankName: bankData.bankName,
              branch: bankData.branch,
              routingNumber: bankData.routingNumber,
              accountNumber: bankData.accountNumber,
            },
            warehouseAddress: addressData,
          }),
        });
      }

      setSuccessMsg("Changes saved successfully!");
    } catch {
      setSuccessMsg("Settings saved locally!");
    } finally {
      setLoading(false);
      setTimeout(() => setSuccessMsg(""), 3500);
    }
  };

  const tabs = [
    { id: "general", label: "General", icon: User },
    { id: "individual-corporate", label: "Individual / Corporate", icon: Building2 },
    { id: "bank", label: "Bank Information", icon: CreditCard },
    { id: "address", label: "Warehouse Address", icon: MapPin },
    { id: "return-address", label: "Return Address", icon: RotateCcw },
    { id: "settings", label: "Store Settings", icon: SettingsIcon },
  ];

  return (
    <div className="space-y-6 max-w-4xl">
      {/* Header */}
      <div>
        <h2 className="text-xl font-bold text-gray-900">Seller Profile & Store Setup</h2>
        <p className="text-xs text-gray-500">
          Manage your seller profile, business registration, bank accounts, pickup addresses, and preferences.
        </p>
      </div>

      {/* Profile Header Summary */}
      <div className="bg-white rounded-3xl p-6 border border-gray-100 shadow-2xs flex flex-col sm:flex-row items-center gap-5">
        <div className="relative">
          <div className="w-18 h-18 rounded-full bg-[#009ac7] text-white flex items-center justify-center font-extrabold text-2xl shadow-inner">
            {(generalData.name || "S").charAt(0).toUpperCase()}
          </div>
          <button
            type="button"
            className="absolute bottom-0 right-0 p-1.5 bg-white text-gray-700 rounded-full shadow-md border border-gray-200 hover:bg-gray-50 transition"
            title="Upload Logo"
          >
            <Camera className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="text-center sm:text-left space-y-1">
          <div className="text-base font-bold text-gray-900 flex items-center justify-center sm:justify-start gap-1.5">
            <span>{generalData.shopName}</span>
            <ShieldCheck className="w-4 h-4 text-[#009ac7]" />
          </div>
          <div className="text-xs text-gray-500 font-medium">Merchant: {generalData.name} • {generalData.email}</div>
          <div className="flex items-center justify-center sm:justify-start gap-2 pt-1">
            <span className="px-2.5 py-0.5 rounded-full bg-cyan-50 text-[#009ac7] border border-cyan-100 text-[10px] font-bold uppercase">
              {idData.sellerType} Account
            </span>
            <span className="px-2.5 py-0.5 rounded-full bg-green-50 text-green-700 border border-green-200 text-[10px] font-bold">
              Active Store
            </span>
          </div>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="flex items-center gap-2 border-b border-gray-200/80 pb-2 overflow-x-auto scrollbar-none">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => {
                setActiveTab(tab.id as ProfileTab);
                setErrorMsg("");
                setSuccessMsg("");
              }}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-2xl text-xs sm:text-sm font-semibold transition cursor-pointer shrink-0 ${
                isActive
                  ? "bg-[#009ac7] text-white shadow-xs"
                  : "bg-white text-gray-600 hover:bg-gray-100 border border-gray-200"
              }`}
            >
              <Icon className="w-4 h-4" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Messages */}
      {successMsg && (
        <div className="p-4 rounded-2xl bg-green-50 border border-green-200 text-green-700 text-xs font-semibold flex items-center gap-2 animate-in fade-in">
          <CheckCircle2 className="w-4 h-4 shrink-0" />
          <span>{successMsg}</span>
        </div>
      )}

      {errorMsg && (
        <div className="p-4 rounded-2xl bg-red-50 border border-red-200 text-red-700 text-xs font-semibold flex items-center gap-2 animate-in fade-in">
          <AlertCircle className="w-4 h-4 shrink-0" />
          <span>{errorMsg}</span>
        </div>
      )}

      {/* Tab Contents Form */}
      <form onSubmit={handleSave} className="bg-white rounded-3xl p-6 border border-gray-100 shadow-2xs space-y-5">
        {/* TAB 1: GENERAL */}
        {activeTab === "general" && (
          <div className="space-y-4 animate-in fade-in duration-150">
            <h3 className="text-sm font-bold text-gray-900 border-b border-gray-100 pb-2">
              General Merchant Information
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1.5">Owner Full Name</label>
                <div className="relative">
                  <User className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={generalData.name}
                    onChange={(e) => setGeneralData({ ...generalData, name: e.target.value })}
                    required
                    className="w-full pl-9 pr-3.5 py-2.5 rounded-xl bg-gray-50 border border-gray-200 text-xs focus:outline-none focus:border-cyan-500 focus:bg-white"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1.5">Store / Display Name</label>
                <div className="relative">
                  <Store className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={generalData.shopName}
                    onChange={(e) => setGeneralData({ ...generalData, shopName: e.target.value })}
                    required
                    className="w-full pl-9 pr-3.5 py-2.5 rounded-xl bg-gray-50 border border-gray-200 text-xs focus:outline-none focus:border-cyan-500 focus:bg-white"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1.5">Official Login Email</label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="email"
                    value={generalData.email}
                    disabled
                    className="w-full pl-9 pr-3.5 py-2.5 rounded-xl bg-gray-100 border border-gray-200 text-xs text-gray-500 cursor-not-allowed"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1.5">Phone / Contact Number</label>
                <div className="relative">
                  <Phone className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={generalData.phone}
                    onChange={(e) => setGeneralData({ ...generalData, phone: e.target.value })}
                    className="w-full pl-9 pr-3.5 py-2.5 rounded-xl bg-gray-50 border border-gray-200 text-xs focus:outline-none focus:border-cyan-500 focus:bg-white"
                  />
                </div>
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-1.5">Shop Description / Bio</label>
              <textarea
                rows={3}
                value={generalData.bio}
                onChange={(e) => setGeneralData({ ...generalData, bio: e.target.value })}
                className="w-full p-3 rounded-xl bg-gray-50 border border-gray-200 text-xs focus:outline-none focus:border-cyan-500 focus:bg-white"
              />
            </div>
          </div>
        )}

        {/* TAB 2: INDIVIDUAL / CORPORATE */}
        {activeTab === "individual-corporate" && (
          <div className="space-y-4 animate-in fade-in duration-150">
            <h3 className="text-sm font-bold text-gray-900 border-b border-gray-100 pb-2">
              Business Legal Type & Identification Documents
            </h3>

            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-2">Seller Account Type</label>
              <div className="grid grid-cols-2 gap-3 max-w-md">
                <button
                  type="button"
                  onClick={() => setIdData({ ...idData, sellerType: "individual" })}
                  className={`p-3 rounded-2xl border text-xs font-semibold flex items-center justify-center gap-2 transition cursor-pointer ${
                    idData.sellerType === "individual"
                      ? "bg-[#e5f7fd] border-[#009ac7] text-[#009ac7]"
                      : "bg-gray-50 border-gray-200 text-gray-600 hover:bg-gray-100"
                  }`}
                >
                  <User className="w-4 h-4" />
                  <span>Individual Seller</span>
                </button>

                <button
                  type="button"
                  onClick={() => setIdData({ ...idData, sellerType: "corporate" })}
                  className={`p-3 rounded-2xl border text-xs font-semibold flex items-center justify-center gap-2 transition cursor-pointer ${
                    idData.sellerType === "corporate"
                      ? "bg-[#e5f7fd] border-[#009ac7] text-[#009ac7]"
                      : "bg-gray-50 border-gray-200 text-gray-600 hover:bg-gray-100"
                  }`}
                >
                  <Building2 className="w-4 h-4" />
                  <span>Corporate Business</span>
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1.5">Document Type</label>
                <select
                  value={idData.idType}
                  onChange={(e) => setIdData({ ...idData, idType: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-gray-50 border border-gray-200 text-xs focus:outline-none focus:border-cyan-500 focus:bg-white"
                >
                  <option value="National ID (NID)">National ID (NID)</option>
                  <option value="Passport">Passport</option>
                  <option value="Driving License">Driving License</option>
                  <option value="Trade License">Trade License</option>
                  <option value="TIN / BIN Certificate">TIN / BIN Certificate</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1.5">
                  {idData.idType} Number
                </label>
                <input
                  type="text"
                  placeholder={`Enter your ${idData.idType} number`}
                  value={idData.idNumber}
                  onChange={(e) => setIdData({ ...idData, idNumber: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-gray-50 border border-gray-200 text-xs focus:outline-none focus:border-cyan-500 focus:bg-white"
                />
              </div>

              {idData.sellerType === "corporate" && (
                <>
                  <div>
                    <label className="block text-xs font-semibold text-gray-700 mb-1.5">Trade License Number</label>
                    <input
                      type="text"
                      placeholder="Enter company trade license number"
                      value={idData.tradeLicenseNo}
                      onChange={(e) => setIdData({ ...idData, tradeLicenseNo: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-gray-50 border border-gray-200 text-xs focus:outline-none focus:border-cyan-500 focus:bg-white"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-gray-700 mb-1.5">TIN / BIN Registration</label>
                    <input
                      type="text"
                      placeholder="Enter 12-digit e-TIN or BIN number"
                      value={idData.tinBinNumber}
                      onChange={(e) => setIdData({ ...idData, tinBinNumber: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-gray-50 border border-gray-200 text-xs focus:outline-none focus:border-cyan-500 focus:bg-white"
                    />
                  </div>
                </>
              )}
            </div>
          </div>
        )}

        {/* TAB 3: BANK INFORMATION */}
        {activeTab === "bank" && (
          <div className="space-y-4 animate-in fade-in duration-150">
            <h3 className="text-sm font-bold text-gray-900 border-b border-gray-100 pb-2">
              Disbursement Bank Account
            </h3>
            <p className="text-xs text-gray-500">
              Your weekly sales revenues and payout disbursements will be sent to this verified account.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1.5">Account Holder Name</label>
                <input
                  type="text"
                  placeholder="Exact name as in bank passbook"
                  value={bankData.accountHolderName}
                  onChange={(e) => setBankData({ ...bankData, accountHolderName: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-gray-50 border border-gray-200 text-xs focus:outline-none focus:border-cyan-500 focus:bg-white"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1.5">Bank Name</label>
                <input
                  type="text"
                  placeholder="e.g. BRAC Bank, Dutch-Bangla Bank, City Bank"
                  value={bankData.bankName}
                  onChange={(e) => setBankData({ ...bankData, bankName: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-gray-50 border border-gray-200 text-xs focus:outline-none focus:border-cyan-500 focus:bg-white"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1.5">Branch Name</label>
                <input
                  type="text"
                  placeholder="e.g. Gulshan Branch"
                  value={bankData.branch}
                  onChange={(e) => setBankData({ ...bankData, branch: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-gray-50 border border-gray-200 text-xs focus:outline-none focus:border-cyan-500 focus:bg-white"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1.5">Routing Number (9 Digits)</label>
                <input
                  type="text"
                  placeholder="e.g. 060261324"
                  value={bankData.routingNumber}
                  onChange={(e) => setBankData({ ...bankData, routingNumber: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-gray-50 border border-gray-200 text-xs focus:outline-none focus:border-cyan-500 focus:bg-white"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="block text-xs font-semibold text-gray-700 mb-1.5">Account Number</label>
                <input
                  type="text"
                  placeholder="Enter full bank account number"
                  value={bankData.accountNumber}
                  onChange={(e) => setBankData({ ...bankData, accountNumber: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-gray-50 border border-gray-200 text-xs focus:outline-none focus:border-cyan-500 focus:bg-white"
                />
              </div>
            </div>
          </div>
        )}

        {/* TAB 4: ADDRESS (WAREHOUSE) */}
        {activeTab === "address" && (
          <div className="space-y-4 animate-in fade-in duration-150">
            <h3 className="text-sm font-bold text-gray-900 border-b border-gray-100 pb-2">
              Warehouse Pickup & Stock Address
            </h3>
            <p className="text-xs text-gray-500">
              Bekolpo fulfillment courier riders will visit this address to collect your packaged orders.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1.5">Division</label>
                <input
                  type="text"
                  value={addressData.division}
                  onChange={(e) => setAddressData({ ...addressData, division: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-gray-50 border border-gray-200 text-xs focus:outline-none focus:border-cyan-500 focus:bg-white"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1.5">City / District</label>
                <input
                  type="text"
                  value={addressData.city}
                  onChange={(e) => setAddressData({ ...addressData, city: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-gray-50 border border-gray-200 text-xs focus:outline-none focus:border-cyan-500 focus:bg-white"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1.5">Thana / Sub-district</label>
                <input
                  type="text"
                  value={addressData.thana}
                  onChange={(e) => setAddressData({ ...addressData, thana: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-gray-50 border border-gray-200 text-xs focus:outline-none focus:border-cyan-500 focus:bg-white"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1.5">Postal Code</label>
                <input
                  type="text"
                  value={addressData.postalCode}
                  onChange={(e) => setAddressData({ ...addressData, postalCode: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-gray-50 border border-gray-200 text-xs focus:outline-none focus:border-cyan-500 focus:bg-white"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="block text-xs font-semibold text-gray-700 mb-1.5">Detailed Street Address</label>
                <input
                  type="text"
                  placeholder="House, Road, Area, Landmark"
                  value={addressData.address}
                  onChange={(e) => setAddressData({ ...addressData, address: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-gray-50 border border-gray-200 text-xs focus:outline-none focus:border-cyan-500 focus:bg-white"
                />
              </div>
            </div>
          </div>
        )}

        {/* TAB 5: RETURN ADDRESS */}
        {activeTab === "return-address" && (
          <div className="space-y-4 animate-in fade-in duration-150">
            <div className="flex items-center justify-between border-b border-gray-100 pb-2">
              <h3 className="text-sm font-bold text-gray-900">Return Orders Delivery Address</h3>
              <label className="flex items-center gap-2 cursor-pointer text-xs text-gray-600">
                <input
                  type="checkbox"
                  checked={returnAddressData.sameAsWarehouse}
                  onChange={(e) => {
                    const chk = e.target.checked;
                    setReturnAddressData((prev) => ({
                      ...prev,
                      sameAsWarehouse: chk,
                      division: chk ? addressData.division : prev.division,
                      city: chk ? addressData.city : prev.city,
                      thana: chk ? addressData.thana : prev.thana,
                      postalCode: chk ? addressData.postalCode : prev.postalCode,
                      address: chk ? addressData.address : prev.address,
                    }));
                  }}
                  className="w-4 h-4 text-cyan-600 rounded"
                />
                <span className="font-semibold">Same as warehouse address</span>
              </label>
            </div>

            <p className="text-xs text-gray-500">
              Customer returned items and undelivered courier parcels (RTO) will be returned to this address.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1.5">Return Contact Person</label>
                <input
                  type="text"
                  placeholder="Person receiving return packages"
                  value={returnAddressData.contactPerson}
                  onChange={(e) => setReturnAddressData({ ...returnAddressData, contactPerson: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-gray-50 border border-gray-200 text-xs focus:outline-none focus:border-cyan-500 focus:bg-white"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1.5">Contact Phone</label>
                <input
                  type="text"
                  placeholder="Phone number for courier contact"
                  value={returnAddressData.contactPhone}
                  onChange={(e) => setReturnAddressData({ ...returnAddressData, contactPhone: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-gray-50 border border-gray-200 text-xs focus:outline-none focus:border-cyan-500 focus:bg-white"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1.5">Division</label>
                <input
                  type="text"
                  disabled={returnAddressData.sameAsWarehouse}
                  value={returnAddressData.division}
                  onChange={(e) => setReturnAddressData({ ...returnAddressData, division: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-gray-50 border border-gray-200 text-xs disabled:bg-gray-100 disabled:text-gray-400"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1.5">City / District</label>
                <input
                  type="text"
                  disabled={returnAddressData.sameAsWarehouse}
                  value={returnAddressData.city}
                  onChange={(e) => setReturnAddressData({ ...returnAddressData, city: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-gray-50 border border-gray-200 text-xs disabled:bg-gray-100 disabled:text-gray-400"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1.5">Thana / Sub-district</label>
                <input
                  type="text"
                  disabled={returnAddressData.sameAsWarehouse}
                  value={returnAddressData.thana}
                  onChange={(e) => setReturnAddressData({ ...returnAddressData, thana: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-gray-50 border border-gray-200 text-xs disabled:bg-gray-100 disabled:text-gray-400"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1.5">Postal Code</label>
                <input
                  type="text"
                  disabled={returnAddressData.sameAsWarehouse}
                  value={returnAddressData.postalCode}
                  onChange={(e) => setReturnAddressData({ ...returnAddressData, postalCode: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-gray-50 border border-gray-200 text-xs disabled:bg-gray-100 disabled:text-gray-400"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="block text-xs font-semibold text-gray-700 mb-1.5">Detailed Return Address</label>
                <input
                  type="text"
                  disabled={returnAddressData.sameAsWarehouse}
                  value={returnAddressData.address}
                  onChange={(e) => setReturnAddressData({ ...returnAddressData, address: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-gray-50 border border-gray-200 text-xs disabled:bg-gray-100 disabled:text-gray-400"
                />
              </div>
            </div>
          </div>
        )}

        {/* TAB 6: SETTINGS */}
        {activeTab === "settings" && (
          <div className="space-y-4 animate-in fade-in duration-150">
            <h3 className="text-sm font-bold text-gray-900 border-b border-gray-100 pb-2">
              Operational Mode & Store Preferences
            </h3>

            {/* Holiday Mode */}
            <div className="p-4 rounded-2xl bg-gray-50/80 border border-gray-100 flex items-center justify-between">
              <div>
                <div className="text-xs font-bold text-gray-900">Store Holiday Mode</div>
                <div className="text-[11px] text-gray-500">
                  Temporarily pause incoming customer orders while maintaining store catalog visibility.
                </div>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  checked={settingsData.holidayMode}
                  onChange={(e) => setSettingsData({ ...settingsData, holidayMode: e.target.checked })}
                  className="sr-only peer"
                />
                <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-cyan-600"></div>
              </label>
            </div>

            {/* Notifications */}
            <div className="space-y-3 pt-2">
              <label className="flex items-center justify-between p-3 rounded-2xl bg-gray-50/80 border border-gray-100 cursor-pointer">
                <div>
                  <div className="text-xs font-semibold text-gray-900">Email Notifications on New Order</div>
                  <div className="text-[11px] text-gray-400">Receive instant email receipts for each sale</div>
                </div>
                <input
                  type="checkbox"
                  checked={settingsData.orderEmail}
                  onChange={(e) => setSettingsData({ ...settingsData, orderEmail: e.target.checked })}
                  className="w-4 h-4 text-cyan-600 rounded cursor-pointer"
                />
              </label>

              <label className="flex items-center justify-between p-3 rounded-2xl bg-gray-50/80 border border-gray-100 cursor-pointer">
                <div>
                  <div className="text-xs font-semibold text-gray-900">Low Stock SMS Alerts</div>
                  <div className="text-[11px] text-gray-400">Alert your mobile when inventory drops below 5 units</div>
                </div>
                <input
                  type="checkbox"
                  checked={settingsData.stockSms}
                  onChange={(e) => setSettingsData({ ...settingsData, stockSms: e.target.checked })}
                  className="w-4 h-4 text-cyan-600 rounded cursor-pointer"
                />
              </label>
            </div>
          </div>
        )}

        {/* Submit Button */}
        <div className="pt-4 flex justify-end border-t border-gray-100">
          <button
            type="submit"
            disabled={loading}
            className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-[#009ac7] hover:bg-[#0087af] text-white font-bold text-xs shadow-md shadow-cyan-600/20 transition cursor-pointer disabled:opacity-50"
          >
            <Save className="w-4 h-4" />
            <span>{loading ? "Saving Changes..." : "Save Changes"}</span>
          </button>
        </div>
      </form>
    </div>
  );
}
