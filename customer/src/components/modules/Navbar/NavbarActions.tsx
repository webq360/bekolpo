"use client";

import Link from "next/link";
import {
  ShoppingCart as CartIcon,
  User,
  LayoutDashboard,
  Store,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { useAppDispatch, useAppSelector } from "@/redux/hooks";
import { logoutUser, selectCurrentUser } from "@/redux/featured/auth/authSlice";
import { useLogoutMutation } from "@/redux/featured/auth/authApi";
import { signOut, useSession } from "next-auth/react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { useState } from "react";
import Image from "next/image";
import { selectCustomer } from "@/redux/featured/customer/customerSlice";
import CartSidebar from "@/components/navBer/CartSidebar";
import { Badge } from "@/components/ui/badge";

import MobileSearch from "./MobileSearch";

// TypeScript types
interface CartItem {
  productInfo?: any[];
}

interface Customer {
  cartItem?: CartItem[];
}

interface CurrentUser {
  _id?: string;
  name?: string | null;
  email?: string | null;
}

const NavbarActions: React.FC = () => {
  const [isCartOpen, setIsCartOpen] = useState<boolean>(false);

  const customerData: Customer = useAppSelector(selectCustomer) || {};
  const cartItems = customerData?.cartItem?.[0]?.productInfo || [];
  const currentUser: CurrentUser | null = useAppSelector(selectCurrentUser);
  const dispatch = useAppDispatch();
  const [logout] = useLogoutMutation();
  const { data: session } = useSession();

  const handleLogout = async () => {
    if (currentUser?._id) {
      try {
        await logout(currentUser._id).unwrap();
      } catch (err) {
        console.error(err);
      }
    }
    dispatch(logoutUser());
    await signOut({ callbackUrl: "/auth/login" });
  };

  // Helper to get safe string
  const safeString = (value: string | null | undefined) => value || "";

  const becomeSellerUrl =
    process.env.NEXT_PUBLIC_BECOME_A_SELLER_URL ||
    process.env.BECOME_A_SELLER_URL ||
    "#";

  return (
    <div className="flex items-center gap-1 sm:gap-2 md:gap-3 shrink-0">
      {/* 1. Mobile Search Icon (only visible on mobile) */}
      <MobileSearch />

      {/* 2. Desktop "Become a Seller" Button */}
      <Link
        href={becomeSellerUrl}
        target={becomeSellerUrl.startsWith("http") ? "_blank" : undefined}
        rel={becomeSellerUrl.startsWith("http") ? "noopener noreferrer" : undefined}
        className="hidden md:inline-flex items-center gap-1.5 px-3 py-1.5 lg:px-4 lg:py-2 rounded-full text-xs lg:text-sm font-semibold text-gray-700 bg-gray-100/90 hover:bg-indigo-50/80 hover:text-indigo-600 border border-gray-200/80 hover:border-indigo-200 transition-all duration-200 whitespace-nowrap shadow-2xs"
      >
        <Store className="h-4 w-4 text-indigo-600 shrink-0" />
        <span>Become a Seller</span>
      </Link>

      {/* 3. Cart Icon */}
      <Button
        variant="ghost"
        size="icon"
        onClick={() => setIsCartOpen(true)}
        className="relative h-9 w-9 md:h-10 md:w-10 rounded-full hover:bg-gray-100 text-gray-700 hover:text-black transition cursor-pointer"
        aria-label="View shopping cart"
      >
        <CartIcon className="h-5 w-5" />
        {cartItems.length > 0 && (
          <Badge
            variant="destructive"
            className="absolute -top-1 -right-1 h-5 w-5 rounded-full p-0 flex items-center justify-center text-xs bg-orange-500 hover:bg-orange-600 shadow-sm"
          >
            {cartItems.length}
          </Badge>
        )}
      </Button>

      {/* 4. User Profile / Login & Signup */}
      {currentUser || session ? (
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <div
              className="
                flex items-center gap-2.5 cursor-pointer
                rounded-full p-0.5 md:px-3 md:py-1.5
                bg-gradient-to-r from-violet-600/90 to-indigo-600/90
                hover:from-violet-600 hover:to-indigo-600
                transition-all duration-300
                shadow-sm hover:shadow-md
              "
            >
              <Avatar className="h-8 w-8 ring-2 ring-white/50">
                {session?.user?.image ? (
                  <div className="w-full h-full rounded-full overflow-hidden">
                    <Image
                      src={session.user.image}
                      alt={safeString(session.user.name)}
                      width={32}
                      height={32}
                      className="object-cover w-full h-full"
                    />
                  </div>
                ) : (
                  <AvatarFallback className="bg-white text-indigo-600 text-xs font-bold">
                    <User className="h-4 w-4" />
                  </AvatarFallback>
                )}
              </Avatar>

              {/* User Info (hidden on mobile) */}
              <div className="hidden lg:flex flex-col leading-tight min-w-0">
                <span
                  className="text-xs font-semibold text-white truncate max-w-[120px]"
                  title={safeString(currentUser?.name || session?.user?.name)}
                >
                  {currentUser?.name || session?.user?.name}
                </span>
                <span
                  className="text-[11px] text-white/80 truncate max-w-[120px]"
                  title={safeString(currentUser?.email || session?.user?.email)}
                >
                  {currentUser?.email || session?.user?.email}
                </span>
              </div>
            </div>
          </DropdownMenuTrigger>

          <DropdownMenuContent
            align="end"
            className="
              w-60 rounded-xl
              bg-white/95 backdrop-blur-xl
              shadow-xl border border-gray-200
              overflow-hidden
            "
          >
            {/* Header */}
            <div className="px-4 py-3 bg-gradient-to-r from-indigo-50 to-violet-50">
              <p
                className="text-sm font-semibold text-gray-900 truncate"
                title={safeString(currentUser?.name || session?.user?.name)}
              >
                {currentUser?.name || session?.user?.name}
              </p>
              <p
                className="text-xs text-gray-500 truncate"
                title={safeString(currentUser?.email || session?.user?.email)}
              >
                {currentUser?.email || session?.user?.email}
              </p>
            </div>

            {/* Dashboard */}
            <DropdownMenuItem
              className="
                flex items-center gap-3 px-4 py-2.5
                text-sm font-medium text-gray-700
                hover:bg-indigo-50 hover:text-indigo-600
                transition-colors cursor-pointer
              "
              asChild
            >
              <Link href="/dashboard/user-dashboard" className="flex items-center gap-3">
                <LayoutDashboard className="h-4 w-4" />
                <span>Dashboard</span>
              </Link>
            </DropdownMenuItem>

            {/* Divider */}
            <div className="h-px bg-gray-200 my-1" />

            {/* Logout */}
            <DropdownMenuItem
              onClick={handleLogout}
              className="
                flex items-center gap-3 px-4 py-2.5
                text-sm font-medium text-red-600
                hover:bg-red-50
                transition-colors cursor-pointer
              "
            >
              <span className="text-base">🚪</span>
              <span>Logout</span>
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      ) : (
        <>
          {/* Desktop: Sign Up & Log In Capsule */}
          <div className="hidden md:flex items-center rounded-full bg-gray-100/90 p-0.5 border border-gray-200/90 shadow-2xs">
            <Link href="/auth/register">
              <Button
                size="sm"
                variant="ghost"
                className="h-8 md:h-8.5 px-3 md:px-4 rounded-full text-xs md:text-sm font-medium text-gray-700 hover:text-black hover:bg-gray-200/60 transition shadow-none cursor-pointer"
              >
                Sign Up
              </Button>
            </Link>
            <Link href="/auth/login">
              <Button
                size="sm"
                className="h-8 md:h-8.5 px-3.5 md:px-5 rounded-full text-xs md:text-sm font-semibold bg-black hover:bg-gray-800 text-white shadow-xs transition cursor-pointer"
              >
                Log In
              </Button>
            </Link>
          </div>

          {/* Mobile: Profile Icon with Auth Dropdown */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button
                variant="ghost"
                size="icon"
                className="md:hidden h-9 w-9 rounded-full hover:bg-gray-100 text-gray-700 hover:text-black transition cursor-pointer"
                aria-label="Profile"
              >
                <User className="h-5 w-5" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent
              align="end"
              className="w-48 rounded-2xl p-1.5 shadow-xl border border-gray-200 bg-white"
            >
              <DropdownMenuItem asChild>
                <Link
                  href="/auth/login"
                  className="flex items-center gap-2 px-3 py-2 text-xs font-semibold text-gray-800 hover:bg-gray-100 rounded-xl"
                >
                  <span>Log In</span>
                </Link>
              </DropdownMenuItem>
              <DropdownMenuItem asChild>
                <Link
                  href="/auth/register"
                  className="flex items-center gap-2 px-3 py-2 text-xs font-medium text-gray-600 hover:bg-gray-100 rounded-xl"
                >
                  <span>Sign Up</span>
                </Link>
              </DropdownMenuItem>
              <div className="h-px bg-gray-100 my-1" />
              <DropdownMenuItem asChild>
                <Link
                  href={becomeSellerUrl}
                  target={becomeSellerUrl.startsWith("http") ? "_blank" : undefined}
                  rel={becomeSellerUrl.startsWith("http") ? "noopener noreferrer" : undefined}
                  className="flex items-center gap-2 px-3 py-2 text-xs font-medium text-indigo-600 hover:bg-indigo-50 rounded-xl"
                >
                  <Store className="h-3.5 w-3.5" />
                  <span>Become a Seller</span>
                </Link>
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </>
      )}

      {/* Cart Sidebar */}
      <CartSidebar
        isCartOpen={isCartOpen}
        setIsCartOpen={setIsCartOpen}
        cartItems={cartItems}
      />
    </div>
  );
};

export default NavbarActions;
