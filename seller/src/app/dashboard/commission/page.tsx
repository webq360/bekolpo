"use client";

import { useState, useEffect } from "react";
import {
  Percent,
  Store,
  Layers,
  Package,
  ShieldCheck,
  Search,
  Filter,
  ArrowUpRight,
  TrendingUp,
  DollarSign,
  AlertCircle,
  CheckCircle2,
  HelpCircle,
  Wallet,
  Sparkles,
} from "lucide-react";
import { useMainCategories } from "@/hooks/useCategories";

type CommissionTab = "seller" | "category" | "product";

export default function CommissionPage() {
  const [activeTab, setActiveTab] = useState<CommissionTab>("seller");
  const [searchQuery, setSearchQuery] = useState("");
  const { categories, isLoading: categoriesLoading } = useMainCategories();

  // Load seller info from localStorage / API
  const [sellerData, setSellerData] = useState<{
    shopName: string;
    commissionRate: number;
    tier: string;
    totalEarnings: number;
    totalCommissionPaid: number;
  }>({
    shopName: "Bekolpo Official Store",
    commissionRate: 5.0,
    tier: "Standard Gold Verified",
    totalEarnings: 84500,
    totalCommissionPaid: 4225,
  });

  useEffect(() => {
    if (typeof window !== "undefined") {
      const stored = localStorage.getItem("bekolpo_seller_user");
      if (stored) {
        try {
          const u = JSON.parse(stored);
          if (u.shopName) {
            setSellerData((prev) => ({ ...prev, shopName: u.shopName }));
          }
        } catch {
          // ignore
        }
      }
    }
  }, []);

  // Category wise rates
  const categoryRates = [
    { id: "1", name: "Consumer Electronics & Gadgets", rate: "4.5%", gatewayFee: "1.5%", payoutCycle: "7 Days", status: "Active" },
    { id: "2", name: "Men & Women Fashion Wear", rate: "6.0%", gatewayFee: "1.5%", payoutCycle: "7 Days", status: "Active" },
    { id: "3", name: "Footwear & Shoes", rate: "6.0%", gatewayFee: "1.5%", payoutCycle: "7 Days", status: "Active" },
    { id: "4", name: "Home & Kitchen Appliances", rate: "5.0%", gatewayFee: "1.5%", payoutCycle: "7 Days", status: "Active" },
    { id: "5", name: "Beauty, Health & Personal Care", rate: "5.5%", gatewayFee: "1.5%", payoutCycle: "7 Days", status: "Active" },
    { id: "6", name: "Groceries & Daily Essentials", rate: "3.5%", gatewayFee: "1.5%", payoutCycle: "3 Days", status: "Active" },
    { id: "7", name: "Watches & Accessories", rate: "5.0%", gatewayFee: "1.5%", payoutCycle: "7 Days", status: "Active" },
  ];

  // Product wise commission sample list
  const productRates = [
    {
      id: "p1",
      name: "Wireless Noise-Cancelling Headphones Pro",
      sku: "BK-EL-901",
      category: "Electronics & Gadgets",
      price: 2450,
      commissionPercent: "4.5%",
      commissionAmount: 110.25,
      netEarnings: 2339.75,
      specialRate: false,
    },
    {
      id: "p2",
      name: "Cotton Premium Polo T-Shirt",
      sku: "BK-FS-420",
      category: "Fashion Wear",
      price: 850,
      commissionPercent: "6.0%",
      commissionAmount: 51.0,
      netEarnings: 799.0,
      specialRate: false,
    },
    {
      id: "p3",
      name: "Smart Fitness Tracker Band 7",
      sku: "BK-EL-881",
      category: "Electronics & Gadgets",
      price: 1890,
      commissionPercent: "3.5%", // Promotional discounted rate
      commissionAmount: 66.15,
      netEarnings: 1823.85,
      specialRate: true,
    },
    {
      id: "p4",
      name: "Stainless Steel Insulated Water Bottle (750ml)",
      sku: "BK-HK-109",
      category: "Home & Kitchen",
      price: 650,
      commissionPercent: "5.0%",
      commissionAmount: 32.5,
      netEarnings: 617.5,
      specialRate: false,
    },
    {
      id: "p5",
      name: "Formal Leather Casual Shoes",
      sku: "BK-FW-311",
      category: "Footwear & Shoes",
      price: 3200,
      commissionPercent: "6.0%",
      commissionAmount: 192.0,
      netEarnings: 3008.0,
      specialRate: false,
    },
  ];

  // Filter categories
  const filteredCategoryRates = categoryRates.filter((c) =>
    c.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  // Filter products
  const filteredProductRates = productRates.filter(
    (p) =>
      p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.sku.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-gray-900">Commission Policy & Rates</h2>
          <p className="text-xs text-gray-500">
            View transparent commission breakdown across your store, product categories, and individual items.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-cyan-50 border border-cyan-100 text-[#009ac7] text-xs font-semibold">
            <ShieldCheck className="w-4 h-4" />
            <span>Verified Seller Rates</span>
          </div>
        </div>
      </div>

      {/* Top 3 Metric Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-white p-5 rounded-3xl border border-gray-100 shadow-2xs">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs text-gray-400 font-semibold">Base Store Rate</span>
            <div className="w-8 h-8 rounded-xl bg-cyan-50 text-[#009ac7] flex items-center justify-center">
              <Store className="w-4 h-4" />
            </div>
          </div>
          <div className="text-2xl font-extrabold text-gray-900">{sellerData.commissionRate}%</div>
          <p className="text-[11px] text-gray-500 mt-1">Default flat commission applied to your shop</p>
        </div>

        <div className="bg-white p-5 rounded-3xl border border-gray-100 shadow-2xs">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs text-gray-400 font-semibold">Payment Gateway Fee</span>
            <div className="w-8 h-8 rounded-xl bg-purple-50 text-purple-600 flex items-center justify-center">
              <Percent className="w-4 h-4" />
            </div>
          </div>
          <div className="text-2xl font-extrabold text-gray-900">1.5%</div>
          <p className="text-[11px] text-gray-500 mt-1">bKash, Nagad, Visa & Mastercard checkout fee</p>
        </div>

        <div className="bg-white p-5 rounded-3xl border border-gray-100 shadow-2xs">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs text-gray-400 font-semibold">Payout Disbursement</span>
            <div className="w-8 h-8 rounded-xl bg-green-50 text-green-600 flex items-center justify-center">
              <Wallet className="w-4 h-4" />
            </div>
          </div>
          <div className="text-2xl font-extrabold text-green-600">Every 7 Days</div>
          <p className="text-[11px] text-gray-500 mt-1">Direct EFT transfer into your bank account</p>
        </div>
      </div>

      {/* 3 Main Tabs Selection */}
      <div className="flex items-center gap-2 border-b border-gray-200/80 pb-2 overflow-x-auto scrollbar-none">
        <button
          onClick={() => {
            setActiveTab("seller");
            setSearchQuery("");
          }}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-2xl text-xs sm:text-sm font-semibold transition cursor-pointer shrink-0 ${
            activeTab === "seller"
              ? "bg-[#009ac7] text-white shadow-sm"
              : "bg-white text-gray-600 hover:bg-gray-100 border border-gray-200"
          }`}
        >
          <Store className="w-4 h-4" />
          <span>Seller Wise Commission</span>
        </button>

        <button
          onClick={() => {
            setActiveTab("category");
            setSearchQuery("");
          }}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-2xl text-xs sm:text-sm font-semibold transition cursor-pointer shrink-0 ${
            activeTab === "category"
              ? "bg-[#009ac7] text-white shadow-sm"
              : "bg-white text-gray-600 hover:bg-gray-100 border border-gray-200"
          }`}
        >
          <Layers className="w-4 h-4" />
          <span>Category Wise Commission</span>
        </button>

        <button
          onClick={() => {
            setActiveTab("product");
            setSearchQuery("");
          }}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-2xl text-xs sm:text-sm font-semibold transition cursor-pointer shrink-0 ${
            activeTab === "product"
              ? "bg-[#009ac7] text-white shadow-sm"
              : "bg-white text-gray-600 hover:bg-gray-100 border border-gray-200"
          }`}
        >
          <Package className="w-4 h-4" />
          <span>Product Wise Commission</span>
        </button>
      </div>

      {/* TAB 1: SELLER WISE COMMISSION */}
      {activeTab === "seller" && (
        <div className="space-y-4 animate-in fade-in duration-200">
          <div className="bg-white rounded-3xl p-6 border border-gray-100 shadow-2xs space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-gray-100">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-2xl bg-[#e5f7fd] text-[#009ac7] flex items-center justify-center font-bold text-xl shrink-0">
                  {sellerData.shopName.charAt(0).toUpperCase()}
                </div>
                <div>
                  <h3 className="text-base font-bold text-gray-900">{sellerData.shopName}</h3>
                  <div className="flex items-center gap-2 mt-1">
                    <span className="text-xs text-gray-500">Tier Status:</span>
                    <span className="text-xs font-semibold text-[#009ac7] bg-cyan-50 px-2 py-0.5 rounded-md border border-cyan-100">
                      {sellerData.tier}
                    </span>
                  </div>
                </div>
              </div>

              <div className="text-left sm:text-right">
                <span className="text-xs text-gray-400 font-medium">Assigned Store Commission</span>
                <div className="text-2xl font-black text-[#009ac7]">{sellerData.commissionRate}% Flat</div>
              </div>
            </div>

            {/* Seller Commission Details Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-4 rounded-2xl bg-gray-50/70 border border-gray-100 space-y-2">
                <div className="text-xs font-bold text-gray-800 flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-green-600" />
                  <span>Seller Agreement & Terms</span>
                </div>
                <p className="text-xs text-gray-600 leading-relaxed">
                  Your store is operating under the Bekolpo Verified Merchant agreement. The standard base commission rate is deducted only from successfully delivered customer orders.
                </p>
                <div className="pt-2 text-[11px] text-gray-400">
                  • Zero monthly subscription fee<br />
                  • Automatic payout every Wednesday<br />
                  • No commission charged on returned or cancelled orders
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-gray-50/70 border border-gray-100 space-y-3">
                <div className="text-xs font-bold text-gray-800 flex items-center gap-1.5">
                  <Sparkles className="w-4 h-4 text-amber-500" />
                  <span>Performance Tier Benefits</span>
                </div>
                <div className="space-y-1.5 text-xs text-gray-600">
                  <div className="flex justify-between py-1 border-b border-gray-200/50">
                    <span>Order Fulfillment Rate</span>
                    <span className="font-semibold text-green-600">99.2% (Excellent)</span>
                  </div>
                  <div className="flex justify-between py-1 border-b border-gray-200/50">
                    <span>Target for 0.5% Commission Discount</span>
                    <span className="font-semibold text-gray-800">500 Orders / Month</span>
                  </div>
                  <div className="flex justify-between py-1">
                    <span>Dedicated Merchant Manager</span>
                    <span className="font-semibold text-[#009ac7]">Enabled</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: CATEGORY WISE COMMISSION */}
      {activeTab === "category" && (
        <div className="space-y-4 animate-in fade-in duration-200">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <h3 className="text-sm font-bold text-gray-900">Marketplace Category Breakdown</h3>
              <p className="text-xs text-gray-500">Commission rates set by administration for product categories.</p>
            </div>

            <div className="relative">
              <Search className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Search categories..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-9 pr-3 py-2 text-xs rounded-xl border border-gray-200 bg-white focus:outline-none focus:ring-2 focus:ring-cyan-500 w-52 sm:w-64"
              />
            </div>
          </div>

          <div className="bg-white rounded-3xl border border-gray-100 shadow-2xs overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-gray-50/80 text-gray-500 font-semibold border-b border-gray-100">
                  <tr>
                    <th className="py-3.5 px-5">Category Name</th>
                    <th className="py-3.5 px-4">Commission Rate</th>
                    <th className="py-3.5 px-4">Payment Gateway Fee</th>
                    <th className="py-3.5 px-4">Payout Schedule</th>
                    <th className="py-3.5 px-4 text-right">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100 text-gray-700">
                  {filteredCategoryRates.length === 0 ? (
                    <tr>
                      <td colSpan={5} className="py-8 text-center text-gray-400">
                        No categories found matching "{searchQuery}".
                      </td>
                    </tr>
                  ) : (
                    filteredCategoryRates.map((cat) => (
                      <tr key={cat.id} className="hover:bg-gray-50/60 transition">
                        <td className="py-3.5 px-5 font-semibold text-gray-900 flex items-center gap-2.5">
                          <div className="w-2 h-2 rounded-full bg-[#009ac7]" />
                          <span>{cat.name}</span>
                        </td>
                        <td className="py-3.5 px-4 font-bold text-[#009ac7]">{cat.rate}</td>
                        <td className="py-3.5 px-4 text-gray-500">{cat.gatewayFee}</td>
                        <td className="py-3.5 px-4 text-gray-700 font-medium">{cat.payoutCycle}</td>
                        <td className="py-3.5 px-4 text-right">
                          <span className="px-2.5 py-0.5 rounded-full bg-green-50 text-green-700 border border-green-200 font-semibold text-[11px]">
                            {cat.status}
                          </span>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* TAB 3: PRODUCT WISE COMMISSION */}
      {activeTab === "product" && (
        <div className="space-y-4 animate-in fade-in duration-200">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <h3 className="text-sm font-bold text-gray-900">Per-Product Commission & Net Calculation</h3>
              <p className="text-xs text-gray-500">Estimate your net earnings after commission for each item in your catalog.</p>
            </div>

            <div className="relative">
              <Search className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Search products or SKU..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-9 pr-3 py-2 text-xs rounded-xl border border-gray-200 bg-white focus:outline-none focus:ring-2 focus:ring-cyan-500 w-52 sm:w-64"
              />
            </div>
          </div>

          <div className="bg-white rounded-3xl border border-gray-100 shadow-2xs overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-gray-50/80 text-gray-500 font-semibold border-b border-gray-100">
                  <tr>
                    <th className="py-3.5 px-5">Product Details</th>
                    <th className="py-3.5 px-4">Category</th>
                    <th className="py-3.5 px-3">Selling Price</th>
                    <th className="py-3.5 px-3">Commission %</th>
                    <th className="py-3.5 px-3">Deduction</th>
                    <th className="py-3.5 px-4 text-right">Net Payout</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100 text-gray-700">
                  {filteredProductRates.length === 0 ? (
                    <tr>
                      <td colSpan={6} className="py-8 text-center text-gray-400">
                        No products found matching "{searchQuery}".
                      </td>
                    </tr>
                  ) : (
                    filteredProductRates.map((prod) => (
                      <tr key={prod.id} className="hover:bg-gray-50/60 transition">
                        <td className="py-3.5 px-5">
                          <div className="font-bold text-gray-900 line-clamp-1">{prod.name}</div>
                          <div className="text-[10px] text-gray-400 font-mono mt-0.5">SKU: {prod.sku}</div>
                        </td>
                        <td className="py-3.5 px-4 text-gray-600 font-medium">{prod.category}</td>
                        <td className="py-3.5 px-3 font-semibold text-gray-900">৳{prod.price.toLocaleString()}</td>
                        <td className="py-3.5 px-3">
                          <div className="flex items-center gap-1.5">
                            <span className="font-bold text-[#009ac7]">{prod.commissionPercent}</span>
                            {prod.specialRate && (
                              <span className="px-1.5 py-0.2 rounded bg-amber-50 text-amber-700 border border-amber-200 text-[10px] font-semibold">
                                Special
                              </span>
                            )}
                          </div>
                        </td>
                        <td className="py-3.5 px-3 font-medium text-red-500">
                          -৳{prod.commissionAmount.toFixed(2)}
                        </td>
                        <td className="py-3.5 px-4 text-right">
                          <span className="font-bold text-green-600 bg-green-50/80 px-2.5 py-1 rounded-xl border border-green-100">
                            ৳{prod.netEarnings.toFixed(2)}
                          </span>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
