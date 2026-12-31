"use client";

import React from "react";
import Footer from "@/components/modules/Footer/Footer";
import Navbar from "@/components/modules/Navbar/Navbar";
import SmallNavbar from "@/components/SmallNavbar/SmallNavbar";

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="overflow-x-hidden relative min-h-screen flex flex-col justify-between bg-gradient-to-b from-gray-50/80 via-white to-gray-50/50">
      {/* Floating Navbar */}
      <Navbar />

      {/* Main Content Area */}
      <main className="flex-1 w-full 2xl:max-w-7xl 2xl:px-0 md:px-8 px-4 mx-auto pt-24 md:pt-28 lg:pt-32 pb-16 flex items-center justify-center">
        {children}
      </main>

      {/* Mobile Bottom Navbar */}
      <div className="fixed bottom-0 inset-x-0 z-40 lg:hidden">
        <SmallNavbar />
      </div>

      {/* Footer */}
      <Footer />
    </div>
  );
}
