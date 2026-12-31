"use client";

import Link from "next/link";
import { ArrowRight, TrendingUp, Package, Users, ShieldCheck, CheckCircle2 } from "lucide-react";

export default function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-[#e5f6fd] via-[#f1faff] to-white pt-10 pb-16 lg:pt-16 lg:pb-24">
      {/* Decorative background glow */}
      <div className="absolute top-10 right-1/4 w-96 h-96 bg-cyan-200/40 rounded-full blur-3xl pointer-events-none -z-0" />
      <div className="absolute bottom-10 left-10 w-72 h-72 bg-blue-100/50 rounded-full blur-2xl pointer-events-none -z-0" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Column: Heading and CTA */}
          <div className="lg:col-span-5 text-left space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-cyan-100/80 border border-cyan-200 text-cyan-800 text-xs font-semibold">
              <span className="flex h-2 w-2 rounded-full bg-cyan-500 animate-pulse" />
              <span>Bangladesh's Fastest Growing Marketplace</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-gray-900 tracking-tight leading-[1.12]">
              Start your <br />
              <span className="text-cyan-600">online shop</span> <br />
              on Bekolpo in <br />
              minutes
            </h1>

            <p className="text-base sm:text-lg text-gray-600 max-w-md">
              Join thousands of successful sellers across Bangladesh. Start selling with zero setup fees, free onboarding, and nationwide courier reach.
            </p>

            <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
              <Link
                href="/register"
                className="inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-full bg-cyan-500 hover:bg-cyan-600 active:bg-cyan-700 text-white font-bold text-sm sm:text-base shadow-lg shadow-cyan-200/60 hover:shadow-cyan-300 transition-all hover:scale-[1.02] cursor-pointer"
              >
                <span>Sign up</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/login"
                className="inline-flex items-center justify-center px-6 py-3.5 rounded-full border border-gray-300 hover:border-gray-400 bg-white text-gray-700 font-semibold text-sm transition"
              >
                Existing Seller? Login
              </Link>
            </div>

            <div className="pt-2 flex items-center gap-6 text-xs text-gray-500 font-medium">
              <div className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-cyan-600" />
                <span>Zero registration fee</span>
              </div>
              <div className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-cyan-600" />
                <span>Instant activation</span>
              </div>
            </div>
          </div>

          {/* Right Column: Dashboard Mockup Showcase */}
          <div className="lg:col-span-7 relative flex justify-center items-center">
            {/* Laptop Mockup Wrapper */}
            <div className="relative w-full max-w-xl lg:max-w-none bg-white rounded-2xl shadow-2xl border border-gray-200/80 p-3 sm:p-4 backdrop-blur transition-all">
              {/* Browser / Window Header */}
              <div className="flex items-center justify-between pb-3 mb-3 border-b border-gray-100">
                <div className="flex items-center gap-1.5">
                  <div className="w-3 h-3 rounded-full bg-red-400" />
                  <div className="w-3 h-3 rounded-full bg-amber-400" />
                  <div className="w-3 h-3 rounded-full bg-green-400" />
                </div>
                <div className="text-[11px] font-mono text-gray-400 bg-gray-50 px-3 py-0.5 rounded-md border border-gray-100">
                  seller.bekolpo.com/dashboard
                </div>
                <div className="w-12" />
              </div>

              {/* Dashboard Content Mockup */}
              <div className="space-y-4">
                {/* Stats mini bar */}
                <div className="grid grid-cols-3 gap-2.5">
                  <div className="bg-gradient-to-br from-cyan-50 to-blue-50/40 p-3 rounded-xl border border-cyan-100/60">
                    <div className="flex items-center justify-between text-cyan-700 text-xs font-semibold mb-1">
                      <span>Total Revenue</span>
                      <TrendingUp className="w-3.5 h-3.5" />
                    </div>
                    <div className="text-base sm:text-xl font-bold text-gray-900">৳ 2,48,500</div>
                    <div className="text-[10px] text-green-600 font-medium">+18.4% this month</div>
                  </div>

                  <div className="bg-gradient-to-br from-amber-50 to-orange-50/40 p-3 rounded-xl border border-amber-100/60">
                    <div className="flex items-center justify-between text-amber-700 text-xs font-semibold mb-1">
                      <span>Pending Orders</span>
                      <Package className="w-3.5 h-3.5" />
                    </div>
                    <div className="text-base sm:text-xl font-bold text-gray-900">142</div>
                    <div className="text-[10px] text-amber-600 font-medium">96 ready to ship</div>
                  </div>

                  <div className="bg-gradient-to-br from-purple-50 to-pink-50/40 p-3 rounded-xl border border-purple-100/60">
                    <div className="flex items-center justify-between text-purple-700 text-xs font-semibold mb-1">
                      <span>Customers</span>
                      <Users className="w-3.5 h-3.5" />
                    </div>
                    <div className="text-base sm:text-xl font-bold text-gray-900">1,820</div>
                    <div className="text-[10px] text-purple-600 font-medium">94% positive rating</div>
                  </div>
                </div>

                {/* Table preview */}
                <div className="rounded-xl border border-gray-100 overflow-hidden bg-gray-50/40 text-[11px]">
                  <div className="grid grid-cols-4 bg-gray-100/70 p-2 font-semibold text-gray-600">
                    <span>Order ID</span>
                    <span>Customer</span>
                    <span>Amount</span>
                    <span className="text-right">Status</span>
                  </div>
                  <div className="divide-y divide-gray-100">
                    <div className="grid grid-cols-4 p-2 items-center text-gray-700">
                      <span className="font-mono text-cyan-600 font-semibold">#BK-9281</span>
                      <span>Rahim Ahmed</span>
                      <span className="font-semibold">৳ 3,450</span>
                      <span className="text-right">
                        <span className="inline-block px-2 py-0.5 rounded-full bg-green-100 text-green-700 text-[10px] font-semibold">Delivered</span>
                      </span>
                    </div>
                    <div className="grid grid-cols-4 p-2 items-center text-gray-700">
                      <span className="font-mono text-cyan-600 font-semibold">#BK-9282</span>
                      <span>Farhana Yeasmin</span>
                      <span className="font-semibold">৳ 1,200</span>
                      <span className="text-right">
                        <span className="inline-block px-2 py-0.5 rounded-full bg-blue-100 text-blue-700 text-[10px] font-semibold">In Transit</span>
                      </span>
                    </div>
                    <div className="grid grid-cols-4 p-2 items-center text-gray-700">
                      <span className="font-mono text-cyan-600 font-semibold">#BK-9283</span>
                      <span>Tanvir Hasan</span>
                      <span className="font-semibold">৳ 6,800</span>
                      <span className="text-right">
                        <span className="inline-block px-2 py-0.5 rounded-full bg-amber-100 text-amber-700 text-[10px] font-semibold">Processing</span>
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Overlapping Mobile Phone Mockup */}
            <div className="absolute -bottom-6 -right-2 sm:-right-6 w-36 sm:w-44 bg-gray-900 rounded-3xl p-1.5 shadow-2xl border-2 border-gray-700 hidden sm:block transform rotate-1 hover:rotate-0 transition-transform">
              <div className="bg-white rounded-[20px] p-2.5 overflow-hidden text-[10px]">
                {/* Phone speaker notch */}
                <div className="w-12 h-1 bg-gray-300 rounded-full mx-auto mb-2" />
                <div className="flex items-center justify-between mb-2">
                  <span className="font-bold text-gray-800 text-[11px]">Bekolpo Seller</span>
                  <div className="w-2 h-2 rounded-full bg-green-500" />
                </div>
                <div className="bg-cyan-50 p-2 rounded-lg mb-2 text-center">
                  <div className="text-[9px] text-cyan-700">Today's Sales</div>
                  <div className="text-sm font-bold text-gray-900">৳ 14,250</div>
                </div>
                <div className="space-y-1.5">
                  <div className="flex justify-between items-center p-1 bg-gray-50 rounded">
                    <span>New Orders</span>
                    <span className="font-bold text-cyan-600">8</span>
                  </div>
                  <div className="flex justify-between items-center p-1 bg-gray-50 rounded">
                    <span>Low Stock</span>
                    <span className="font-bold text-amber-500">2</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
