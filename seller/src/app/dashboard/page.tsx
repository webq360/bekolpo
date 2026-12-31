"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import {
  TrendingUp,
  Package,
  ShoppingCart,
  Wallet,
  CheckCircle2,
  Plus,
  ArrowUpRight,
  Eye,
  ShoppingBag,
  Clock,
  ChevronRight,
  Sparkles,
} from "lucide-react";
import OnboardingDashboard from "@/components/OnboardingDashboard";

export default function SellerDashboardPage() {
  const [isOnboardingComplete, setIsOnboardingComplete] = useState<boolean>(false);
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
    const onboarded = localStorage.getItem("bekolpo_seller_onboarded") === "true";
    setIsOnboardingComplete(onboarded);
  }, []);

  const handleCompleteOnboarding = () => {
    setIsOnboardingComplete(true);
    if (typeof window !== "undefined") {
      localStorage.setItem("bekolpo_seller_onboarded", "true");
    }
  };

  if (!isClient) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="w-8 h-8 border-4 border-cyan-500 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  // If Onboarding is not yet complete: Show 4-step Onboarding Screen
  if (!isOnboardingComplete) {
    return <OnboardingDashboard onComplete={handleCompleteOnboarding} />;
  }

  // Once Onboarding is finished: Full Dashboard Overview
  return (
    <div className="space-y-6 animate-in fade-in duration-200">
      {/* Welcome Banner */}
      <div className="bg-gradient-to-r from-cyan-600 via-sky-600 to-blue-700 rounded-3xl p-6 sm:p-8 text-white shadow-lg relative overflow-hidden">
        <div className="relative z-10 max-w-2xl space-y-2">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/20 backdrop-blur-md text-xs font-semibold">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Store is Active & Live</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
            Welcome to Bekolpo Seller Center!
          </h2>
          <p className="text-xs sm:text-sm text-cyan-100 leading-relaxed">
            Your store setup is complete. You now have full access to all seller tools, order fulfillment, product management, and payouts.
          </p>
          <div className="pt-2 flex flex-wrap items-center gap-3">
            <Link
              href="/dashboard/product"
              className="px-5 py-2.5 rounded-xl bg-white text-cyan-700 font-bold text-xs sm:text-sm shadow-md hover:bg-cyan-50 transition flex items-center gap-1.5"
            >
              <Plus className="w-4 h-4" />
              <span>Add New Product</span>
            </Link>
            <Link
              href="/dashboard/order-reviews"
              className="px-5 py-2.5 rounded-xl bg-cyan-700/60 hover:bg-cyan-700 border border-white/30 text-white font-semibold text-xs sm:text-sm transition flex items-center gap-1.5"
            >
              <ShoppingBag className="w-4 h-4" />
              <span>Manage Orders</span>
            </Link>
          </div>
        </div>
      </div>

      {/* 4 Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
        <div className="bg-white p-5 rounded-2xl border border-gray-100 shadow-2xs hover:shadow-md transition">
          <div className="flex items-center justify-between text-xs text-gray-500 font-semibold mb-2">
            <span>Today's Sales</span>
            <span className="p-2 rounded-xl bg-green-50 text-green-600">
              <TrendingUp className="w-4 h-4" />
            </span>
          </div>
          <div className="text-2xl font-bold text-gray-900">৳ 0.00</div>
          <div className="text-[11px] text-gray-400 mt-1 flex items-center gap-1">
            <Clock className="w-3 h-3" />
            <span>Updated just now</span>
          </div>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-gray-100 shadow-2xs hover:shadow-md transition">
          <div className="flex items-center justify-between text-xs text-gray-500 font-semibold mb-2">
            <span>Active Orders</span>
            <span className="p-2 rounded-xl bg-cyan-50 text-cyan-600">
              <ShoppingCart className="w-4 h-4" />
            </span>
          </div>
          <div className="text-2xl font-bold text-gray-900">0</div>
          <div className="text-[11px] text-gray-400 mt-1">Ready to receive orders</div>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-gray-100 shadow-2xs hover:shadow-md transition">
          <div className="flex items-center justify-between text-xs text-gray-500 font-semibold mb-2">
            <span>Total Products</span>
            <span className="p-2 rounded-xl bg-amber-50 text-amber-600">
              <Package className="w-4 h-4" />
            </span>
          </div>
          <div className="text-2xl font-bold text-gray-900">1</div>
          <div className="text-[11px] text-green-600 font-medium">1 product published</div>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-gray-100 shadow-2xs hover:shadow-md transition">
          <div className="flex items-center justify-between text-xs text-gray-500 font-semibold mb-2">
            <span>Available Balance</span>
            <span className="p-2 rounded-xl bg-purple-50 text-purple-600">
              <Wallet className="w-4 h-4" />
            </span>
          </div>
          <div className="text-2xl font-bold text-gray-900">৳ 0.00</div>
          <div className="text-[11px] text-gray-400 mt-1">Disbursement cycle: 7 days</div>
        </div>
      </div>

      {/* Main Grid: Recent Orders & Quick Shortcuts */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left 2 Cols: Recent Orders */}
        <div className="lg:col-span-2 bg-white rounded-3xl p-6 border border-gray-100 shadow-2xs space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-base font-bold text-gray-900">Recent Orders</h3>
              <p className="text-xs text-gray-400">Track and fulfill customer orders</p>
            </div>
            <Link
              href="/dashboard/order-reviews"
              className="text-xs font-semibold text-cyan-600 hover:text-cyan-700 flex items-center gap-1"
            >
              <span>View All</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-gray-50/80 text-gray-500 font-semibold rounded-xl">
                <tr>
                  <th className="py-3 px-3 rounded-l-xl">Order ID</th>
                  <th className="py-3 px-3">Customer</th>
                  <th className="py-3 px-3">Date</th>
                  <th className="py-3 px-3">Amount</th>
                  <th className="py-3 px-3">Status</th>
                  <th className="py-3 px-3 rounded-r-xl">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 text-gray-700">
                <tr className="hover:bg-gray-50/50 transition">
                  <td className="py-3.5 px-3 font-semibold text-cyan-700">#BK-94821</td>
                  <td className="py-3.5 px-3">Rafiqul Islam</td>
                  <td className="py-3.5 px-3 text-gray-400">Today, 2:30 PM</td>
                  <td className="py-3.5 px-3 font-semibold">৳ 1,450</td>
                  <td className="py-3.5 px-3">
                    <span className="px-2 py-0.5 rounded-full bg-amber-50 text-amber-700 font-medium text-[11px] border border-amber-200">
                      Processing
                    </span>
                  </td>
                  <td className="py-3.5 px-3">
                    <Link
                      href="/dashboard/order-reviews"
                      className="p-1.5 hover:bg-gray-100 rounded-lg text-gray-400 hover:text-gray-800 transition inline-block"
                      title="View Details"
                    >
                      <Eye className="w-3.5 h-3.5" />
                    </Link>
                  </td>
                </tr>
                <tr className="hover:bg-gray-50/50 transition">
                  <td className="py-3.5 px-3 font-semibold text-cyan-700">#BK-94819</td>
                  <td className="py-3.5 px-3">Nasreen Sultana</td>
                  <td className="py-3.5 px-3 text-gray-400">Yesterday</td>
                  <td className="py-3.5 px-3 font-semibold">৳ 3,200</td>
                  <td className="py-3.5 px-3">
                    <span className="px-2 py-0.5 rounded-full bg-blue-50 text-blue-700 font-medium text-[11px] border border-blue-200">
                      Shipped
                    </span>
                  </td>
                  <td className="py-3.5 px-3">
                    <Link
                      href="/dashboard/order-reviews"
                      className="p-1.5 hover:bg-gray-100 rounded-lg text-gray-400 hover:text-gray-800 transition inline-block"
                      title="View Details"
                    >
                      <Eye className="w-3.5 h-3.5" />
                    </Link>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* Right 1 Col: Store Health & Quick Actions */}
        <div className="space-y-6">
          {/* Verification Badge */}
          <div className="bg-white rounded-3xl p-6 border border-gray-100 shadow-2xs space-y-3">
            <h3 className="text-sm font-bold text-gray-900">Store Verification</h3>
            <div className="flex items-center gap-3 p-3 rounded-2xl bg-green-50 border border-green-100">
              <div className="w-7 h-7 rounded-full bg-green-500 text-white flex items-center justify-center shrink-0">
                <CheckCircle2 className="w-4 h-4" />
              </div>
              <div>
                <div className="text-xs font-bold text-green-900">Onboarding Complete</div>
                <div className="text-[11px] text-green-700">Address, Bank & Products verified</div>
              </div>
            </div>
          </div>

          {/* Quick Shortcuts */}
          <div className="bg-white rounded-3xl p-6 border border-gray-100 shadow-2xs space-y-3">
            <h3 className="text-sm font-bold text-gray-900">Quick Shortcuts</h3>
            <div className="grid grid-cols-2 gap-2.5">
              <Link
                href="/dashboard/product"
                className="p-3 rounded-2xl bg-gray-50 hover:bg-cyan-50/80 border border-gray-100 hover:border-cyan-200 text-left transition group"
              >
                <div className="w-7 h-7 rounded-xl bg-cyan-100 text-cyan-700 flex items-center justify-center mb-2 group-hover:scale-105 transition">
                  <Package className="w-4 h-4" />
                </div>
                <div className="text-xs font-bold text-gray-800">Add Product</div>
                <div className="text-[10px] text-gray-400">Upload new items</div>
              </Link>

              <Link
                href="/dashboard/commission"
                className="p-3 rounded-2xl bg-gray-50 hover:bg-cyan-50/80 border border-gray-100 hover:border-cyan-200 text-left transition group"
              >
                <div className="w-7 h-7 rounded-xl bg-purple-100 text-purple-700 flex items-center justify-center mb-2 group-hover:scale-105 transition">
                  <TrendingUp className="w-4 h-4" />
                </div>
                <div className="text-xs font-bold text-gray-800">Commission</div>
                <div className="text-[10px] text-gray-400">Rates & Earnings</div>
              </Link>

              <Link
                href="/dashboard/seller-finance"
                className="p-3 rounded-2xl bg-gray-50 hover:bg-cyan-50/80 border border-gray-100 hover:border-cyan-200 text-left transition group"
              >
                <div className="w-7 h-7 rounded-xl bg-green-100 text-green-700 flex items-center justify-center mb-2 group-hover:scale-105 transition">
                  <Wallet className="w-4 h-4" />
                </div>
                <div className="text-xs font-bold text-gray-800">Withdraw</div>
                <div className="text-[10px] text-gray-400">Payout requests</div>
              </Link>

              <Link
                href="/dashboard/store"
                className="p-3 rounded-2xl bg-gray-50 hover:bg-cyan-50/80 border border-gray-100 hover:border-cyan-200 text-left transition group"
              >
                <div className="w-7 h-7 rounded-xl bg-amber-100 text-amber-700 flex items-center justify-center mb-2 group-hover:scale-105 transition">
                  <ArrowUpRight className="w-4 h-4" />
                </div>
                <div className="text-xs font-bold text-gray-800">Store Profile</div>
                <div className="text-[10px] text-gray-400">Branding & Logo</div>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
