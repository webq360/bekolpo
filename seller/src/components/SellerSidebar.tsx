"use client";

import Link from "next/link";
import Image from "next/image";
import { useState, useEffect } from "react";
import { useRouter, usePathname } from "next/navigation";
import {
  UserCheck,
  LayoutGrid,
  Bell,
  ShoppingBag,
  Award,
  Percent,
  Store,
  CircleDollarSign,
  Box,
  PieChart,
  AlertCircle,
  MessageCircle,
  Settings,
  ChevronRight,
  ChevronDown,
  Menu,
  X,
  Lock,
  LogOut,
} from "lucide-react";
import { useSettings } from "@/hooks/useSettings";

interface SellerSidebarProps {
  currentTab?: string;
  onTabChange?: (tab: string) => void;
  isOnboardingComplete?: boolean;
}

export interface SubMenuItem {
  id: string;
  label: string;
  href: string;
}

export interface MenuItem {
  id: string;
  label: string;
  icon: any;
  href: string;
  hasChevron?: boolean;
  badge?: string | number;
  subItems?: SubMenuItem[];
}

export const sellerNavItems: MenuItem[] = [
  { id: "onboarding", label: "Onboarding", icon: UserCheck, href: "/dashboard/onboarding" },
  { id: "dashboard", label: "DashBoard", icon: LayoutGrid, href: "/dashboard" },
  { id: "notifications", label: "Notifications", icon: Bell, href: "/dashboard/notifications" },
  { id: "product", label: "Product", icon: ShoppingBag, hasChevron: true, href: "/dashboard/product" },
  {
    id: "order-reviews",
    label: "Order & Reviews",
    icon: Award,
    hasChevron: true,
    href: "/dashboard/order-reviews",
    subItems: [
      { id: "order", label: "Order", href: "/dashboard/order" },
      { id: "review", label: "Review", href: "/dashboard/review" },
      { id: "faq", label: "Q&A", href: "/dashboard/qa" },
    ],
  },
  { id: "commission", label: "Commission", icon: Percent, href: "/dashboard/commission" },
  { id: "store", label: "Store", icon: Store, hasChevron: true, href: "/dashboard/store" },
  { id: "seller-finance", label: "Seller Finance", icon: CircleDollarSign, hasChevron: true, href: "/dashboard/seller-finance" },
  {
    id: "consignment",
    label: "Consignment",
    icon: Box,
    hasChevron: true,
    href: "/dashboard/consignment/manage-shop-product",
    subItems: [
      { id: "manage-shop-product", label: "Manage shop Product", href: "/dashboard/consignment/manage-shop-product" },
      { id: "sent-to-warehouse", label: "Sent to Warehouse", href: "/dashboard/consignment/sent-to-warehouse" },
      { id: "return-from-warehouse", label: "Return From Warehouse", href: "/dashboard/consignment/return-from-warehouse" },
      { id: "manage-return-orders", label: "Manage Return Orders", href: "/dashboard/consignment/manage-return-orders" },
    ],
  },
  { id: "consignment-reports", label: "Consignment Reports", icon: PieChart, hasChevron: true, href: "/dashboard/consignment-reports" },
  { id: "chat", label: "Chat", icon: MessageCircle, href: "/dashboard/chat" },
  {
    id: "settings",
    label: "Settings",
    icon: Settings,
    hasChevron: true,
    href: "/dashboard/settings/profile",
    subItems: [
      { id: "profile", label: "Profile", href: "/dashboard/settings/profile" },
      { id: "change-password", label: "Change Password", href: "/dashboard/settings/change-password" },
    ],
  },
];

export default function SellerSidebar({
  currentTab,
  onTabChange,
  isOnboardingComplete = false,
}: SellerSidebarProps) {
  const router = useRouter();
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const { settings, isLoading } = useSettings();
  const [logoSrc, setLogoSrc] = useState<string>("/bekolpo logo.png");
  const [sellerUser, setSellerUser] = useState<{
    name?: string;
    shopName?: string;
    email?: string;
  } | null>(null);

  useEffect(() => {
    if (typeof window !== "undefined") {
      const stored = localStorage.getItem("bekolpo_seller_user");
      if (stored) {
        try {
          setSellerUser(JSON.parse(stored));
        } catch {
          // ignore
        }
      }
    }
  }, []);

  const handleLogout = () => {
    if (typeof window !== "undefined") {
      localStorage.removeItem("bekolpo_seller_user");
      localStorage.removeItem("bekolpo_seller_token");
    }
    router.push("/login");
  };

  // When onboarding is finished, hide "Onboarding" from sidebar
  const navItems = isOnboardingComplete
    ? sellerNavItems.filter((item) => item.id !== "onboarding")
    : sellerNavItems;

  // Track opened submenus
  const [openSubMenus, setOpenSubMenus] = useState<Record<string, boolean>>({
    "order-reviews": true,
  });

  // Auto-expand if current route matches subitem
  useEffect(() => {
    if (!pathname) return;
    const matchingParent = sellerNavItems.find((item) =>
      item.subItems?.some((sub) => pathname.startsWith(sub.href.split("?")[0]))
    );
    if (matchingParent) {
      setOpenSubMenus((prev) => {
        if (prev[matchingParent.id]) return prev;
        return { ...prev, [matchingParent.id]: true };
      });
    }
  }, [pathname]);

  const toggleSubMenu = (itemId: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setOpenSubMenus((prev) => ({
      ...prev,
      [itemId]: !prev[itemId],
    }));
  };

  const handleSelect = (item: MenuItem) => {
    // If onboarding is NOT complete, keep all other items locked
    if (!isOnboardingComplete && item.id !== "onboarding") {
      return;
    }
    if (item.subItems && item.subItems.length > 0) {
      setOpenSubMenus((prev) => ({
        ...prev,
        [item.id]: !prev[item.id],
      }));
      return;
    }
    onTabChange?.(item.id);
    router.push(item.href);
    setMobileOpen(false);
  };

  const handleSelectSub = (sub: SubMenuItem) => {
    router.push(sub.href);
    setMobileOpen(false);
  };

  const navContent = (
    <div className="flex flex-col h-full bg-white">
      {/* Brand Header */}
      <div className="h-16 px-5 flex items-center justify-between border-b border-gray-100">
        <Link href="/" className="flex items-center gap-2">
          <div className="relative h-9 w-32">
            {isLoading ? (
              <div className="h-8 w-28 bg-gray-100 rounded-lg animate-pulse" />
            ) : (
              <Image
                src={settings?.siteLogo || logoSrc}
                alt={settings?.siteName || "Bekolpo Seller"}
                fill
                className="object-contain object-left"
                onError={() => setLogoSrc("/bekolpo logo.png")}
              />
            )}
          </div>
        </Link>
        <button
          onClick={() => setMobileOpen(false)}
          className="md:hidden p-1.5 text-gray-500 hover:text-gray-900 rounded-lg"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      {/* Navigation List */}
      <div className="flex-1 overflow-y-auto px-3 py-4 space-y-1 scrollbar-thin">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isSubActiveAny = item.subItems?.some((sub) => pathname?.startsWith(sub.href));
          const isPathActive =
            item.href === "/dashboard"
              ? pathname === "/dashboard"
              : pathname?.startsWith(item.href) || isSubActiveAny;
          const isActive = currentTab ? currentTab === item.id : isPathActive;
          const isLocked = !isOnboardingComplete && item.id !== "onboarding";
          const hasSubs = item.subItems && item.subItems.length > 0;
          const isOpen = openSubMenus[item.id];

          return (
            <div key={item.id} className="space-y-1">
              <button
                disabled={isLocked}
                onClick={() => handleSelect(item)}
                title={isLocked ? "Complete onboarding to unlock" : item.label}
                className={`w-full flex items-center justify-between px-3.5 py-3 rounded-2xl text-xs sm:text-sm font-medium transition-all ${
                  isActive && !hasSubs
                    ? "bg-[#e5f7fd] text-[#009ac7] font-semibold"
                    : isActive && hasSubs
                    ? "bg-[#f1f9fc] text-[#0c2f3b] font-semibold"
                    : isLocked
                    ? "text-gray-400 opacity-50 cursor-not-allowed hover:bg-transparent"
                    : "text-gray-600 hover:text-gray-900 hover:bg-gray-50/80 cursor-pointer"
                }`}
              >
                <div className="flex items-center gap-3.5 min-w-0">
                  <Icon
                    className={`w-4 h-4 sm:w-5 sm:h-5 shrink-0 transition-colors ${
                      isActive
                        ? "text-[#009ac7]"
                        : isLocked
                        ? "text-gray-400"
                        : "text-gray-500"
                    }`}
                  />
                  <span className="truncate">{item.label}</span>
                </div>

                {isLocked ? (
                  <Lock className="w-3.5 h-3.5 text-gray-400 shrink-0" />
                ) : hasSubs ? (
                  <div
                    onClick={(e) => toggleSubMenu(item.id, e)}
                    className="p-1 rounded-md hover:bg-black/5 transition"
                  >
                    {isOpen ? (
                      <ChevronDown className="w-4 h-4 text-gray-500" />
                    ) : (
                      <ChevronRight className="w-4 h-4 text-gray-400" />
                    )}
                  </div>
                ) : item.hasChevron ? (
                  <ChevronRight
                    className={`w-4 h-4 shrink-0 transition-colors ${
                      isActive ? "text-[#009ac7]" : "text-gray-400"
                    }`}
                  />
                ) : null}
              </button>

              {/* Sub Menu Items */}
              {hasSubs && isOpen && !isLocked && (
                <div className="pl-6 pr-2 py-1 space-y-1 animate-in slide-in-from-top-1 duration-150">
                  {item.subItems?.map((sub) => {
                    const isSubActive = pathname === sub.href;

                    return (
                      <button
                        key={sub.id}
                        onClick={() => handleSelectSub(sub)}
                        className={`w-full flex items-center px-4 py-2 rounded-xl text-xs sm:text-sm font-medium transition cursor-pointer text-left ${
                          isSubActive
                            ? "bg-[#e5f7fd] text-[#009ac7] font-semibold"
                            : "text-gray-600 hover:text-[#009ac7] hover:bg-cyan-50/50"
                        }`}
                      >
                        {sub.label}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Bottom Profile & Logout */}
      <div className="p-3 border-t border-gray-100">
        <div className="flex items-center justify-between p-2 rounded-xl bg-gray-50 hover:bg-gray-100/70 transition">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="w-8 h-8 rounded-full bg-cyan-600 text-white flex items-center justify-center font-bold text-xs shrink-0">
              {(sellerUser?.shopName || sellerUser?.name || "S").charAt(0).toUpperCase()}
            </div>
            <div className="overflow-hidden">
              <div className="text-xs font-bold text-gray-800 truncate">
                {sellerUser?.shopName || sellerUser?.name || "Bekolpo Seller"}
              </div>
              <div className="text-[10px] text-green-600 font-medium">● Online</div>
            </div>
          </div>

          <button
            onClick={handleLogout}
            title="Log out of seller account"
            className="p-1.5 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition shrink-0 cursor-pointer"
          >
            <LogOut className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );

  return (
    <>
      {/* Mobile Toggle Button */}
      <div className="md:hidden fixed top-3 left-3 z-40">
        <button
          onClick={() => setMobileOpen(true)}
          className="p-2 rounded-xl bg-white border border-gray-200 shadow-sm text-gray-700"
          aria-label="Open sidebar"
        >
          <Menu className="w-5 h-5" />
        </button>
      </div>

      {/* Desktop Fixed Sidebar */}
      <aside className="w-64 bg-white border-r border-gray-200/70 hidden md:block shrink-0 h-screen sticky top-0">
        {navContent}
      </aside>

      {/* Mobile Overlay & Drawer */}
      {mobileOpen && (
        <div className="md:hidden fixed inset-0 z-50 flex">
          <div
            className="fixed inset-0 bg-black/40 backdrop-blur-xs transition-opacity"
            onClick={() => setMobileOpen(false)}
          />
          <div className="relative w-64 max-w-xs bg-white h-full shadow-2xl z-10 animate-in slide-in-from-left duration-200">
            {navContent}
          </div>
        </div>
      )}
    </>
  );
}
