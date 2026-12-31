"use client";

import { UserPlus, PackagePlus, ShoppingBag, Banknote, ShieldCheck, Check } from "lucide-react";

export default function JourneySection() {
  const steps = [
    {
      num: "01",
      icon: UserPlus,
      title: "Create Account",
      desc: "Register in 2 minutes with your phone number, email, and trade license or national ID.",
      highlight: false,
    },
    {
      num: "02",
      icon: PackagePlus,
      title: "Add Products",
      desc: "Upload product photos, set competitive prices, and manage variants with bulk listing tools.",
      highlight: false,
    },
    {
      num: "03",
      icon: ShoppingBag,
      title: "Receive Orders",
      desc: "Get instant app notifications when customers purchase. Pack the parcel and hand it to our courier.",
      highlight: true, // highlighted cyan card in the design
    },
    {
      num: "04",
      icon: Banknote,
      title: "Get Disbursed",
      desc: "Receive guaranteed weekly payments directly into your registered bank account or mobile wallet.",
      highlight: false,
    },
  ];

  return (
    <section className="py-14 lg:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-16">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 tracking-tight">
            Your Journey on Bekolpo
          </h2>
          <p className="text-sm sm:text-base text-gray-600 mt-2">
            Start your eCommerce business in 4 simple steps — no technical experience required.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* Left Column: Visual Security / Account Card */}
          <div className="lg:col-span-5 flex justify-center">
            <div className="w-full max-w-md bg-gradient-to-br from-cyan-50 via-white to-blue-50/50 p-6 sm:p-8 rounded-3xl border border-cyan-100 shadow-xl">
              <div className="w-14 h-14 rounded-2xl bg-cyan-500 text-white flex items-center justify-center mb-6 shadow-md shadow-cyan-200">
                <ShieldCheck className="w-7 h-7" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">
                Fast & Secure Onboarding
              </h3>
              <p className="text-xs sm:text-sm text-gray-600 mb-6 leading-relaxed">
                Our verification system protects your brand integrity and provides instant credibility to millions of shoppers.
              </p>

              <div className="space-y-3 bg-white p-4 rounded-2xl border border-gray-100 shadow-2xs">
                <div className="flex items-center gap-2.5 text-xs font-semibold text-gray-800">
                  <div className="w-4 h-4 rounded-full bg-green-500 text-white flex items-center justify-center text-[10px]">
                    <Check className="w-3 h-3 stroke-[3]" />
                  </div>
                  <span>Instant National ID / Trade License Check</span>
                </div>
                <div className="flex items-center gap-2.5 text-xs font-semibold text-gray-800">
                  <div className="w-4 h-4 rounded-full bg-green-500 text-white flex items-center justify-center text-[10px]">
                    <Check className="w-3 h-3 stroke-[3]" />
                  </div>
                  <span>Automated Bank Account Validation</span>
                </div>
                <div className="flex items-center gap-2.5 text-xs font-semibold text-gray-800">
                  <div className="w-4 h-4 rounded-full bg-green-500 text-white flex items-center justify-center text-[10px]">
                    <Check className="w-3 h-3 stroke-[3]" />
                  </div>
                  <span>Ready to Sell in Under 24 Hours</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: 4 Steps */}
          <div className="lg:col-span-7 space-y-3.5">
            {steps.map((s, idx) => {
              const Icon = s.icon;
              return (
                <div
                  key={idx}
                  className={`p-5 sm:p-6 rounded-2xl border transition-all duration-200 flex items-start gap-4 ${
                    s.highlight
                      ? "bg-cyan-50/80 border-cyan-300 shadow-md ring-1 ring-cyan-400/30"
                      : "bg-white border-gray-100 hover:border-gray-200 hover:bg-gray-50/50"
                  }`}
                >
                  <div
                    className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 font-bold text-xs ${
                      s.highlight
                        ? "bg-cyan-500 text-white shadow-xs"
                        : "bg-gray-100 text-gray-600"
                    }`}
                  >
                    <Icon className="w-5 h-5" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between">
                      <h4
                        className={`text-sm sm:text-base font-bold ${
                          s.highlight ? "text-cyan-900" : "text-gray-900"
                        }`}
                      >
                        {s.title}
                      </h4>
                      <span className="text-[11px] font-mono font-bold text-gray-400">
                        {s.num}
                      </span>
                    </div>
                    <p
                      className={`text-xs sm:text-sm mt-1 leading-relaxed ${
                        s.highlight ? "text-cyan-800" : "text-gray-600"
                      }`}
                    >
                      {s.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
