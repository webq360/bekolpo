"use client";

import Image from "next/image";
import { Check, Sparkles } from "lucide-react";

export default function BenefitsSection() {
  const benefits = [
    "Zero commission on all sales for your first 30 days",
    "Priority merchant onboarding and store verification in 24 hours",
    "Nationwide door-to-door courier pickup across 64 districts",
    "Dedicated 1-on-1 seller support manager to scale your shop",
  ];

  return (
    <section className="py-12 lg:py-20 bg-white">
      {/* Intro Bar */}
      <div className="max-w-4xl mx-auto px-4 text-center mb-16">
        <p className="text-base sm:text-xl font-medium text-gray-700 leading-relaxed">
          Bekolpo helps you reach your first customer faster — and build a lasting business.
        </p>
      </div>

      {/* Main Exclusive Benefits Showcase */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center">
          {/* Left: Professional Merchant Photo */}
          <div className="lg:col-span-5 flex justify-center">
            <div className="relative w-full max-w-md h-80 sm:h-96 rounded-3xl overflow-hidden shadow-xl border border-gray-100 group">
              <Image
                src="/girl.png"
                alt="Entrepreneur on Bekolpo"
                fill
                className="object-cover group-hover:scale-105 transition duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
              <div className="absolute bottom-4 left-4 right-4 bg-white/90 backdrop-blur-md rounded-2xl p-3 shadow-md border border-white/60">
                <div className="flex items-center gap-2">
                  <div className="w-2.5 h-2.5 rounded-full bg-green-500 animate-ping" />
                  <span className="text-xs font-semibold text-gray-800">
                    Verified Seller Partner: Craft & Trend BD
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Exclusive Benefits Content */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-1.5 text-xs font-bold text-amber-600 tracking-wide uppercase">
              <Sparkles className="w-4 h-4 text-amber-500" />
              <span>Grow with us, and unlock rewards along the way</span>
            </div>

            <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 tracking-tight">
              Exclusive Seller Benefits — <br />
              <span className="text-cyan-600">Coming Soon</span>
            </h2>

            <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
              We empower local businesses, manufacturers, and entrepreneurs to succeed online. From day one, gain access to essential growth tools designed specifically for the Bangladeshi market.
            </p>

            {/* Cyan Benefits List Card */}
            <div className="bg-[#e5f7fd] rounded-2xl p-6 sm:p-7 border border-cyan-100 space-y-3.5 shadow-2xs">
              {benefits.map((item, index) => (
                <div key={index} className="flex items-start gap-3">
                  <div className="mt-0.5 w-5 h-5 rounded-full bg-cyan-500 text-white flex items-center justify-center shrink-0 shadow-2xs">
                    <Check className="w-3 h-3 stroke-[3]" />
                  </div>
                  <span className="text-xs sm:text-sm font-semibold text-gray-800">
                    {item}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
