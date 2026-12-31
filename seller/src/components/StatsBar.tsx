"use client";

import { Users, Headphones, Clock, PackageCheck } from "lucide-react";

export default function StatsBar() {
  const stats = [
    {
      icon: Users,
      value: "5.6K+",
      label: "Active Sellers",
      bg: "bg-blue-50/70 border-blue-100",
      textColor: "text-blue-700",
      iconColor: "text-blue-600 bg-blue-100",
    },
    {
      icon: Headphones,
      value: "24×7",
      label: "Dedicated Support",
      bg: "bg-cyan-50/70 border-cyan-100",
      textColor: "text-cyan-700",
      iconColor: "text-cyan-600 bg-cyan-100",
    },
    {
      icon: Clock,
      value: "7",
      label: "Days Fast Payout",
      bg: "bg-amber-50/70 border-amber-100",
      textColor: "text-amber-700",
      iconColor: "text-amber-600 bg-amber-100",
    },
    {
      icon: PackageCheck,
      value: "240,037+",
      label: "Products Listed",
      bg: "bg-purple-50/70 border-purple-100",
      textColor: "text-purple-700",
      iconColor: "text-purple-600 bg-purple-100",
    },
  ];

  return (
    <section className="py-8 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {stats.map((stat, i) => {
            const Icon = stat.icon;
            return (
              <div
                key={i}
                className={`p-6 sm:p-7 rounded-2xl border ${stat.bg} flex flex-col items-center text-center transition-all duration-300 hover:shadow-md hover:-translate-y-0.5`}
              >
                <div className={`w-11 h-11 rounded-xl flex items-center justify-center mb-3 shadow-2xs ${stat.iconColor}`}>
                  <Icon className="w-5 h-5" />
                </div>
                <div className={`text-2xl sm:text-3xl font-extrabold ${stat.textColor} tracking-tight`}>
                  {stat.value}
                </div>
                <div className="text-xs sm:text-sm font-semibold text-gray-600 mt-1">
                  {stat.label}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
