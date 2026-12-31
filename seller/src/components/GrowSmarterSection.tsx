"use client";

import { PackageOpen, BarChart3, WalletCards, GraduationCap } from "lucide-react";

export default function GrowSmarterSection() {
  const features = [
    {
      icon: PackageOpen,
      title: "Express Fulfillment",
      desc: "Instant shipping labels, parcel barcodes, and automated courier handover with door-to-door tracking nationwide.",
      iconBg: "bg-blue-100 text-blue-600",
      border: "border-blue-100 hover:border-blue-300",
    },
    {
      icon: BarChart3,
      title: "Real-time Order Dashboard",
      desc: "Live visibility on pending orders, processed dispatches, returns, and inventory stock alert levels.",
      iconBg: "bg-amber-100 text-amber-600",
      border: "border-amber-100 hover:border-amber-300",
    },
    {
      icon: WalletCards,
      title: "Guaranteed Payout Cycles",
      desc: "Clear accounting breakdown, zero hidden commission cuts, and fast weekly settlements to your bank or bKash.",
      iconBg: "bg-emerald-100 text-emerald-600",
      border: "border-emerald-100 hover:border-emerald-300",
    },
    {
      icon: GraduationCap,
      title: "Seller Training Academy",
      desc: "Step-by-step masterclasses, product photography guides, and seasonal sale tips to boost your conversions.",
      iconBg: "bg-purple-100 text-purple-600",
      border: "border-purple-100 hover:border-purple-300",
    },
  ];

  return (
    <section className="py-14 lg:py-24 bg-gray-50/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 tracking-tight">
            Grow Smarter, Sell Faster! <br />
            <span className="text-cyan-600">All Inside Your Bekolpo Account</span>
          </h2>
          <p className="text-sm sm:text-base text-gray-600 mt-3 leading-relaxed">
            Managing an online business is effortless when all your inventory, packaging, payouts, and customer insights live in one intuitive dashboard.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
          {features.map((item, i) => {
            const Icon = item.icon;
            return (
              <div
                key={i}
                className={`bg-white p-6 sm:p-8 rounded-3xl border ${item.border} shadow-2xs hover:shadow-xl transition-all duration-300 flex items-start gap-5`}
              >
                <div className={`p-3.5 rounded-2xl shrink-0 ${item.iconBg}`}>
                  <Icon className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-base sm:text-lg font-bold text-gray-900 mb-1.5">
                    {item.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
