"use client";

import Link from "next/link";
import Image from "next/image";
import { useState, useEffect } from "react";
import { Globe, Menu, X, ArrowUpRight } from "lucide-react";
import { useSettings } from "@/hooks/useSettings";

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { settings, isLoading } = useSettings();
  const [logoSrc, setLogoSrc] = useState<string>("/bekolpo logo.png");

  useEffect(() => {
    if (settings?.siteLogo) {
      setLogoSrc(settings.siteLogo);
    }
  }, [settings?.siteLogo]);

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-gray-100 transition-all">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-18 flex items-center justify-between">
        {/* Left: Brand Logo */}
        <Link href="/" className="flex items-center gap-2 group">
          <div className="relative h-10 w-36 sm:w-44">
            {isLoading ? (
              <div className="h-9 w-32 bg-gray-100 rounded-lg animate-pulse" />
            ) : (
              <Image
                src={logoSrc}
                alt={settings?.siteName ? `${settings.siteName} Seller` : "Bekolpo Seller"}
                fill
                className="object-contain object-left"
                priority
                onError={() => setLogoSrc("/bekolpo logo.png")}
              />
            )}
          </div>
          <span className="hidden sm:inline-block px-2 py-0.5 text-[11px] font-bold uppercase tracking-wider text-cyan-700 bg-cyan-50 rounded-full border border-cyan-200">
            Seller Center
          </span>
        </Link>

        {/* Right: Actions */}
        <div className="hidden md:flex items-center gap-3 lg:gap-4">
          {/* Customer Portal Link */}
          <a
            href={process.env.NEXT_PUBLIC_CUSTOMER_URL || "http://localhost:3000"}
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs text-gray-500 hover:text-gray-900 flex items-center gap-1 font-medium transition mr-2"
          >
            <span>Customer Site</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>

          {/* Country / Region */}
          <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-gray-50 border border-gray-200 text-xs font-medium text-gray-700">
            <span className="text-sm">🇧🇩</span>
            <span>Bangladesh</span>
          </div>

          {/* Language */}
          <div className="flex items-center gap-1 text-xs font-medium text-gray-600 px-2 py-1">
            <Globe className="w-3.5 h-3.5 text-gray-500" />
            <span>English</span>
          </div>

          <div className="h-4 w-px bg-gray-200 mx-1" />

          {/* Log In Button */}
          <Link
            href="/login"
            className="px-5 py-2 rounded-full border border-cyan-500 text-cyan-600 hover:bg-cyan-50 text-xs sm:text-sm font-semibold transition shadow-2xs"
          >
            Log In
          </Link>

          {/* Sign Up Button */}
          <Link
            href="/register"
            className="px-6 py-2 rounded-full bg-cyan-500 hover:bg-cyan-600 active:bg-cyan-700 text-white text-xs sm:text-sm font-semibold transition shadow-xs hover:shadow-cyan-100 hover:shadow-lg"
          >
            Sign Up
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <div className="flex md:hidden items-center gap-2">
          <Link
            href="/register"
            className="px-3.5 py-1.5 rounded-full bg-cyan-500 text-white text-xs font-semibold"
          >
            Sign Up
          </Link>
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 text-gray-600 hover:text-black rounded-lg focus:outline-none"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden border-b border-gray-100 bg-white px-4 py-4 space-y-3 animate-in fade-in slide-in-from-top-2">
          <div className="flex items-center justify-between py-2 border-b border-gray-100 text-xs text-gray-600">
            <div className="flex items-center gap-1.5">
              <span>🇧🇩 Bangladesh</span>
            </div>
            <div className="flex items-center gap-1">
              <Globe className="w-3.5 h-3.5" />
              <span>English</span>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-2 pt-2">
            <Link
              href="/login"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full text-center py-2.5 rounded-xl border border-cyan-500 text-cyan-600 font-semibold text-xs"
            >
              Log In
            </Link>
            <Link
              href="/register"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full text-center py-2.5 rounded-xl bg-cyan-500 text-white font-semibold text-xs"
            >
              Sign Up
            </Link>
          </div>
          <a
            href={process.env.NEXT_PUBLIC_CUSTOMER_URL || "http://localhost:3000"}
            target="_blank"
            rel="noopener noreferrer"
            className="block text-center text-xs text-gray-500 hover:text-gray-900 py-1"
          >
            Go to Customer Site →
          </a>
        </div>
      )}
    </header>
  );
}
