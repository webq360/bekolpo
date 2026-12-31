"use client";

import Link from "next/link";
import { ArrowRight, Sparkles, LayoutDashboard, ShoppingCart, Layers, TrendingUp } from "lucide-react";

export default function SellerCenterPreview() {
  return (
    <section className="py-16 lg:py-24 bg-gradient-to-b from-white via-cyan-50/40 to-cyan-100/30 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 tracking-tight mb-4">
          Take a Look Inside the Bekolpo Seller Center
        </h2>
        <p className="text-sm sm:text-base text-gray-600 max-w-2xl mx-auto mb-12">
          Experience an interface engineered for speed, high-volume order management, and detailed sales analytics.
        </p>

        {/* Big Preview Banner */}
        <div className="relative mx-auto max-w-5xl rounded-3xl bg-white p-4 sm:p-8 shadow-2xl border border-cyan-100">
          <div className="bg-gradient-to-br from-[#0c2f3b] via-[#104353] to-[#0a232c] rounded-2xl p-6 sm:p-12 text-white text-left relative overflow-hidden">
            {/* Background glowing rings */}
            <div className="absolute top-0 right-0 w-96 h-96 bg-cyan-400/10 rounded-full blur-3xl pointer-events-none" />

            <div className="max-w-xl space-y-4 relative z-10">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-cyan-500/20 border border-cyan-400/40 text-cyan-300 text-xs font-semibold">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Version 3.0 Platform Upgrade</span>
              </div>
              <h3 className="text-2xl sm:text-4xl font-extrabold tracking-tight leading-tight">
                The All New Homepage. <br />
                <span className="text-cyan-400">Personalized just for you!</span>
              </h3>
              <p className="text-xs sm:text-sm text-cyan-100/80 leading-relaxed">
                Smart notifications alert you when orders need dispatching, stock runs low, or special campaign promotions open up.
              </p>
              <div className="pt-2">
                <Link
                  href="/register"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-cyan-500 hover:bg-cyan-400 text-white font-bold text-xs sm:text-sm transition shadow-lg shadow-cyan-500/30"
                >
                  <span>Open Your Store Today</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

            {/* Floating Live KPI Badges on the right */}
            <div className="hidden lg:grid grid-cols-2 gap-3 absolute right-8 top-1/2 -translate-y-1/2 w-80 text-gray-800 text-xs">
              <div className="bg-white/95 backdrop-blur p-3.5 rounded-2xl shadow-xl border border-white/40">
                <div className="flex items-center gap-2 text-cyan-600 font-semibold mb-1">
                  <LayoutDashboard className="w-4 h-4" />
                  <span>Real-time Sync</span>
                </div>
                <div className="font-bold text-gray-900 text-sm">Automated Inventory</div>
              </div>
              <div className="bg-white/95 backdrop-blur p-3.5 rounded-2xl shadow-xl border border-white/40">
                <div className="flex items-center gap-2 text-emerald-600 font-semibold mb-1">
                  <TrendingUp className="w-4 h-4" />
                  <span>Daily Sales</span>
                </div>
                <div className="font-bold text-gray-900 text-sm">৳ 45,000+ Avg</div>
              </div>
              <div className="bg-white/95 backdrop-blur p-3.5 rounded-2xl shadow-xl border border-white/40">
                <div className="flex items-center gap-2 text-amber-600 font-semibold mb-1">
                  <ShoppingCart className="w-4 h-4" />
                  <span>Fast Dispatch</span>
                </div>
                <div className="font-bold text-gray-900 text-sm">1-Click Courier</div>
              </div>
              <div className="bg-white/95 backdrop-blur p-3.5 rounded-2xl shadow-xl border border-white/40">
                <div className="flex items-center gap-2 text-purple-600 font-semibold mb-1">
                  <Layers className="w-4 h-4" />
                  <span>Bulk Tools</span>
                </div>
                <div className="font-bold text-gray-900 text-sm">Excel & CSV Upload</div>
              </div>
            </div>
          </div>

          {/* Carousel Pagination Dots */}
          <div className="flex justify-center items-center gap-2 pt-6">
            <span className="w-6 h-2 rounded-full bg-cyan-500 transition-all" />
            <span className="w-2 h-2 rounded-full bg-gray-300" />
            <span className="w-2 h-2 rounded-full bg-gray-300" />
          </div>
        </div>
      </div>
    </section>
  );
}
