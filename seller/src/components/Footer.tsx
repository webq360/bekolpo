"use client";

import Link from "next/link";
import Image from "next/image";
import { useState, useEffect } from "react";
import { ArrowUp, Facebook, Youtube, Linkedin, Mail, Phone } from "lucide-react";
import { useSettings } from "@/hooks/useSettings";

export default function Footer() {
  const { settings, isLoading } = useSettings();
  const [logoSrc, setLogoSrc] = useState<string>("/bekolpo logo.png");

  useEffect(() => {
    if (settings?.siteLogo) {
      setLogoSrc(settings.siteLogo);
    }
  }, [settings?.siteLogo]);

  const scrollToTop = () => {
    if (typeof window !== "undefined") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  return (
    <footer className="bg-[#0c2f3b] text-gray-300 pt-16 pb-8 border-t border-cyan-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-cyan-900/60">
          {/* Col 1: Brand & Support Info */}
          <div className="lg:col-span-2 space-y-4">
            <div className="relative h-11 w-44 bg-white/95 rounded-xl px-2.5 py-1 shadow-xs">
              {isLoading ? (
                <div className="h-9 w-36 bg-gray-200 rounded animate-pulse" />
              ) : (
                <Image
                  src={logoSrc}
                  alt={settings?.siteName ? `${settings.siteName} Seller Center` : "Bekolpo Seller Center"}
                  fill
                  className="object-contain object-left p-1"
                  onError={() => setLogoSrc("/bekolpo logo.png")}
                />
              )}
            </div>
            <p className="text-xs sm:text-sm text-gray-400 max-w-sm leading-relaxed">
              {settings?.about ||
                "Empowering merchants, wholesalers, and small businesses throughout Bangladesh with state-of-the-art e-commerce tools, logistics, and transparent payouts."}
            </p>
            <div className="space-y-2 text-xs text-gray-300 pt-2">
              <div className="flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 text-cyan-400" />
                <span>
                  Seller Helpline: {settings?.sitePhone || "+880 9612-000000"} (9 AM - 10 PM)
                </span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-3.5 h-3.5 text-cyan-400" />
                <span>
                  Support Email: {settings?.siteEmail || "seller-support@bekolpo.com"}
                </span>
              </div>
            </div>
          </div>

          {/* Col 2: Sell */}
          <div>
            <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-4">
              Sell on Bekolpo
            </h4>
            <ul className="space-y-2.5 text-xs text-gray-400">
              <li>
                <Link href="/register" className="hover:text-cyan-400 transition">
                  Create Account
                </Link>
              </li>
              <li>
                <Link href="/login" className="hover:text-cyan-400 transition">
                  Seller Login
                </Link>
              </li>
              <li>
                <span className="hover:text-cyan-400 transition cursor-pointer">
                  List Your Products
                </span>
              </li>
              <li>
                <span className="hover:text-cyan-400 transition cursor-pointer">
                  Shipping & Courier Rates
                </span>
              </li>
              <li>
                <span className="hover:text-cyan-400 transition cursor-pointer">
                  Fee Structure (0% for 30 days)
                </span>
              </li>
            </ul>
          </div>

          {/* Col 3: Policies & Guides */}
          <div>
            <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-4">
              Seller Policies
            </h4>
            <ul className="space-y-2.5 text-xs text-gray-400">
              <li>
                <span className="hover:text-cyan-400 transition cursor-pointer">
                  Merchant Code of Conduct
                </span>
              </li>
              <li>
                <span className="hover:text-cyan-400 transition cursor-pointer">
                  Return & Refund Guidelines
                </span>
              </li>
              <li>
                <span className="hover:text-cyan-400 transition cursor-pointer">
                  Seller Protection Guarantee
                </span>
              </li>
              <li>
                <span className="hover:text-cyan-400 transition cursor-pointer">
                  Dispute & Arbitration Policy
                </span>
              </li>
              <li>
                <span className="hover:text-cyan-400 transition cursor-pointer">
                  Seller FAQs
                </span>
              </li>
            </ul>
          </div>

          {/* Col 4: Download App & Social */}
          <div>
            <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-4">
              Download Seller App
            </h4>
            <div className="space-y-2.5">
              <div className="relative h-10 w-32 cursor-pointer opacity-90 hover:opacity-100 transition">
                <Image
                  src="/googleplay.png"
                  alt="Google Play"
                  fill
                  className="object-contain object-left"
                />
              </div>
              <div className="relative h-10 w-32 cursor-pointer opacity-90 hover:opacity-100 transition">
                <Image
                  src="/appstore.png"
                  alt="App Store"
                  fill
                  className="object-contain object-left"
                />
              </div>
            </div>

            <div className="mt-5">
              <div className="text-xs font-semibold text-gray-400 mb-2">Connect With Us</div>
              <div className="flex items-center gap-2.5">
                <a
                  href={settings?.socialLinks?.facebook || "https://facebook.com"}
                  target="_blank"
                  rel="noreferrer"
                  className="w-8 h-8 rounded-full bg-cyan-900/60 hover:bg-cyan-500 hover:text-white flex items-center justify-center text-cyan-300 transition"
                  aria-label="Facebook"
                >
                  <Facebook className="w-4 h-4" />
                </a>
                <a
                  href={settings?.socialLinks?.youtube || "https://youtube.com"}
                  target="_blank"
                  rel="noreferrer"
                  className="w-8 h-8 rounded-full bg-cyan-900/60 hover:bg-red-500 hover:text-white flex items-center justify-center text-cyan-300 transition"
                  aria-label="YouTube"
                >
                  <Youtube className="w-4 h-4" />
                </a>
                <a
                  href={settings?.socialLinks?.linkedin || "https://linkedin.com"}
                  target="_blank"
                  rel="noreferrer"
                  className="w-8 h-8 rounded-full bg-cyan-900/60 hover:bg-blue-600 hover:text-white flex items-center justify-center text-cyan-300 transition"
                  aria-label="LinkedIn"
                >
                  <Linkedin className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Sub-bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-gray-400">
          <div>
            © {new Date().getFullYear()} {settings?.siteName || "Bekolpo"} Seller Center. All rights reserved.
          </div>
          <div className="flex items-center gap-6">
            <span className="hover:text-cyan-400 transition cursor-pointer">Privacy Policy</span>
            <span className="hover:text-cyan-400 transition cursor-pointer">Terms of Service</span>
            <button
              onClick={scrollToTop}
              className="w-8 h-8 rounded-full bg-cyan-500 hover:bg-cyan-400 text-white flex items-center justify-center shadow-lg transition hover:scale-105 active:scale-95"
              title="Scroll to top"
              aria-label="Scroll to top"
            >
              <ArrowUp className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
