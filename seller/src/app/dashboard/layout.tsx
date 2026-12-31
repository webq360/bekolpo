"use client";

import { useState, useEffect } from "react";
import { useRouter, usePathname } from "next/navigation";
import Link from "next/link";
import {
  Bell,
  ExternalLink,
  RotateCcw,
  LogOut,
} from "lucide-react";
import SellerSidebar, { sellerNavItems } from "@/components/SellerSidebar";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const router = useRouter();
  const pathname = usePathname();
  const [isOnboardingComplete, setIsOnboardingComplete] = useState<boolean>(false);
  const [isUnderReview, setIsUnderReview] = useState<boolean>(false);
  const [sellerUser, setSellerUser] = useState<{
    name?: string;
    shopName?: string;
    email?: string;
  } | null>(null);

  useEffect(() => {
    let uId = "";
    const storedUser = localStorage.getItem("bekolpo_seller_user");
    const regUser = localStorage.getItem("bekolpo_seller_registered");

    if (storedUser) {
      try {
        const u = JSON.parse(storedUser);
        setSellerUser(u);
        uId = u._id || u.userId || "";
      } catch {
        // ignore
      }
    } else if (regUser) {
      try {
        const r = JSON.parse(regUser);
        uId = r.userId || "";
      } catch {
        // ignore
      }
    }

    if (uId) {
      const baseApi = process.env.NEXT_PUBLIC_BASE_API || "http://localhost:5000/api/v1";
      fetch(`${baseApi}/seller/user/${uId}`)
        .then((res) => res.json())
        .then((data) => {
          if (data?.success && data?.data) {
            const seller = data.data;
            const st = (seller.status || "").toLowerCase();
            const approved = st === "approved" || st === "active";
            setIsOnboardingComplete(approved);

            if (approved) {
              localStorage.setItem("bekolpo_seller_onboarded", "true");
              setIsUnderReview(false);
            } else {
              localStorage.removeItem("bekolpo_seller_onboarded");
              const underRev = Boolean(seller.onboarding?.isIdBankSaved);
              setIsUnderReview(underRev);

              if (pathname !== "/dashboard" && pathname !== "/dashboard/onboarding") {
                router.replace("/dashboard/onboarding");
              }
            }
          }
        })
        .catch((err) => {
          console.warn("Status check failed:", err);
          const onboarded = localStorage.getItem("bekolpo_seller_onboarded") === "true";
          setIsOnboardingComplete(onboarded);
          if (!onboarded && pathname !== "/dashboard" && pathname !== "/dashboard/onboarding") {
            router.replace("/dashboard/onboarding");
          }
        });
    } else {
      const onboarded = localStorage.getItem("bekolpo_seller_onboarded") === "true";
      setIsOnboardingComplete(onboarded);
      if (!onboarded && pathname !== "/dashboard" && pathname !== "/dashboard/onboarding") {
        router.replace("/dashboard/onboarding");
      }
    }
  }, [pathname, router]);

  const handleLogout = () => {
    if (typeof window !== "undefined") {
      localStorage.removeItem("bekolpo_seller_user");
      localStorage.removeItem("bekolpo_seller_token");
    }
    router.push("/login");
  };

  const handleResetOnboarding = () => {
    setIsOnboardingComplete(false);
    if (typeof window !== "undefined") {
      localStorage.removeItem("bekolpo_seller_onboarded");
    }
    router.push("/dashboard/onboarding");
  };

  // Find active item for header title
  const currentItem =
    sellerNavItems.find((item) =>
      item.href === "/dashboard"
        ? pathname === "/dashboard"
        : pathname?.startsWith(item.href)
    ) || sellerNavItems[1];

  const pageTitle = !isOnboardingComplete
    ? "Onboarding Dashboard"
    : currentItem?.label || "Seller Dashboard";

  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Seller Sidebar with lock & hide logic */}
      <SellerSidebar isOnboardingComplete={isOnboardingComplete} />

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top Header Bar */}
        <header className="h-16 sm:h-18 bg-white border-b border-gray-100 px-4 sm:px-8 flex items-center justify-between sticky top-0 z-20">
          <div className="flex items-center gap-3 pl-12 md:pl-0">
            <h1 className="text-base sm:text-xl font-bold text-gray-900">
              {pageTitle}
            </h1>
            {isOnboardingComplete ? (
              <span className="hidden sm:inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs font-semibold">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                Store Active & Approved
              </span>
            ) : isUnderReview ? (
              <span className="hidden sm:inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full bg-amber-50 border border-amber-200 text-amber-800 text-xs font-semibold">
                <span className="w-1.5 h-1.5 rounded-full bg-amber-500 animate-ping" />
                Verification Under Review
              </span>
            ) : (
              <span className="hidden sm:inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full bg-sky-50 border border-sky-200 text-sky-700 text-xs font-semibold">
                <span className="w-1.5 h-1.5 rounded-full bg-sky-500 animate-pulse" />
                Onboarding Required
              </span>
            )}
          </div>

          <div className="flex items-center gap-2 sm:gap-3">
            {/* Reset Onboarding button for testing */}
            {isOnboardingComplete && (
              <button
                onClick={handleResetOnboarding}
                title="Restart Onboarding for testing"
                className="hidden lg:flex items-center gap-1 text-[11px] text-gray-400 hover:text-cyan-700 px-2 py-1 rounded border border-dashed border-gray-200 cursor-pointer"
              >
                <RotateCcw className="w-3 h-3" />
                <span>Test Onboarding Again</span>
              </button>
            )}

            <a
              href={process.env.NEXT_PUBLIC_CUSTOMER_URL || "http://localhost:3000"}
              target="_blank"
              rel="noreferrer"
              className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-gray-200 text-xs font-semibold text-gray-700 hover:bg-gray-50 transition"
            >
              <span>Customer Site</span>
              <ExternalLink className="w-3.5 h-3.5 text-gray-400" />
            </a>

            <Link
              href="/dashboard/notifications"
              className="relative p-2 rounded-xl text-gray-500 hover:text-gray-900 hover:bg-gray-100 transition"
              title="Notifications"
            >
              <Bell className="w-5 h-5" />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-red-500" />
            </Link>

            {/* Seller profile info & Logout */}
            <div className="flex items-center gap-2 pl-2 border-l border-gray-200">
              <div className="hidden lg:flex flex-col text-right">
                <span className="text-xs font-bold text-gray-800 leading-tight">
                  {sellerUser?.shopName || sellerUser?.name || "Seller Store"}
                </span>
                <span className="text-[10px] text-gray-400">
                  {sellerUser?.email || "seller@bekolpo.com"}
                </span>
              </div>

              <button
                onClick={handleLogout}
                title="Log out of seller account"
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-red-50 hover:bg-red-100 border border-red-200 text-red-600 text-xs font-semibold transition cursor-pointer"
              >
                <LogOut className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Logout</span>
              </button>
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 p-4 sm:p-8 space-y-6 max-w-7xl w-full mx-auto">
          {children}
        </main>
      </div>
    </div>
  );
}
