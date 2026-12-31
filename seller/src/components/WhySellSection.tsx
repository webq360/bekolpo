"use client";

import Image from "next/image";
import { Store, Truck, DollarSign, LifeBuoy } from "lucide-react";

export default function WhySellSection() {
  const points = [
    {
      icon: Store,
      title: "Convenient Store Management",
      desc: "Manage products, inventory, prices, and seasonal discounts from an easy-to-use desktop and mobile dashboard.",
      iconBg: "bg-blue-50 text-blue-600 border-blue-200",
    },
    {
      icon: Truck,
      title: "Easy Delivery & Doorstep Pickup",
      desc: "Seamless courier integration with automated parcel tracking and reliable doorstep pickup across Bangladesh.",
      iconBg: "bg-cyan-50 text-cyan-600 border-cyan-200",
    },
    {
      icon: DollarSign,
      title: "Transparent 7-Day Fast Payouts",
      desc: "Direct bank or mobile financial service (bKash/Nagad) payouts every week with no surprise deductions.",
      iconBg: "bg-emerald-50 text-emerald-600 border-emerald-200",
    },
    {
      icon: LifeBuoy,
      title: "24/7 Dedicated Partner Care",
      desc: "Instant seller support team to answer questions, guide your shop setup, and resolve delivery matters swiftly.",
      iconBg: "bg-amber-50 text-amber-600 border-amber-200",
    },
  ];

  return (
    <section className="py-14 lg:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Left Column: Heading and 4 Key Points */}
          <div className="lg:col-span-7 space-y-6">
            <div className="space-y-3">
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-gray-900 tracking-tight leading-tight">
                Why do sellers love <br />
                <span className="text-cyan-600">selling on Bekolpo?</span>
              </h2>
              <p className="text-sm sm:text-base text-gray-600 max-w-xl">
                More than 5,000 retail merchants and manufacturers grow their revenue on Bekolpo. Here is why entrepreneurs choose us over any other marketplace:
              </p>
            </div>

            <div className="space-y-4 pt-2">
              {points.map((item, idx) => {
                const Icon = item.icon;
                return (
                  <div
                    key={idx}
                    className="flex items-start gap-4 p-4 rounded-2xl border border-gray-100 hover:border-cyan-200 hover:bg-cyan-50/20 transition-all duration-200"
                  >
                    <div className={`p-3 rounded-xl border shrink-0 ${item.iconBg}`}>
                      <Icon className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="text-sm sm:text-base font-bold text-gray-900">
                        {item.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-gray-600 mt-1 leading-relaxed">
                        {item.desc}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right Column: Merchant Portrait */}
          <div className="lg:col-span-5 flex justify-center">
            <div className="relative w-full max-w-md h-[440px] sm:h-[500px] rounded-3xl overflow-hidden shadow-2xl border border-gray-100 group">
              <Image
                src="/man-model.png"
                alt="Bekolpo Merchant Partner"
                fill
                className="object-cover group-hover:scale-105 transition duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-gray-900/60 via-transparent to-transparent" />
              <div className="absolute bottom-6 left-6 right-6 bg-white/95 backdrop-blur-md rounded-2xl p-4 shadow-lg border border-white/80">
                <div className="text-xs font-semibold text-cyan-600 uppercase tracking-wider mb-0.5">
                  Featured Top Merchant
                </div>
                <div className="text-sm font-bold text-gray-900">
                  Rafiqul Islam — Dhaka Leather Works
                </div>
                <div className="text-xs text-gray-500 mt-0.5">
                  Grew monthly turnover by 4× in 6 months on Bekolpo
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
