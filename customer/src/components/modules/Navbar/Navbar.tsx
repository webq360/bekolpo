"use client";

import NavbarLogo from "./NavbarLogo";
import { useEffect } from "react";
import NavbarSearch from "./NavbarSearch";
import NavbarActions from "./NavbarActions";
import { useAppDispatch, useAppSelector } from "@/redux/hooks";
import { useGetSingleCustomerQuery } from "@/redux/featured/customer/customerApi";
import { selectCurrentUser, setUser } from "@/redux/featured/auth/authSlice";
import { setCustomer } from "@/redux/featured/customer/customerSlice";
import { useGetMeQuery } from "@/redux/featured/auth/authApi";

export interface MegaMenuItem {
  title: string;
  link?: string;
  items?: { label: string; link: string }[];
}

const Navbar = ({
  showSidebar,
  setSidebarOpen,
}: {
  showSidebar?: any;
  setSidebarOpen?: any;
  dashboardLocation?: boolean;
}) => {
  const dispatch = useAppDispatch();
  const { data: user } = useGetMeQuery(undefined);

  useEffect(() => {
    if (user) {
      dispatch(setUser(user?.data));
    }
  }, [user, dispatch]);

  const currentUser = useAppSelector(selectCurrentUser);

  const { data: CustomerData } = useGetSingleCustomerQuery(
    currentUser?._id as string,
    {
      skip: !currentUser?._id,
    }
  );

  useEffect(() => {
    if (CustomerData) {
      dispatch(setCustomer(CustomerData));
    }
  }, [CustomerData, dispatch]);

  return (
    <nav className="w-full fixed z-50 top-2 md:top-3 2xl:px-0 md:px-8 px-3 sm:px-4">
      <div className="2xl:max-w-7xl rounded-2xl bg-white mx-auto flex items-center justify-between px-3 md:px-6 lg:px-8 py-2 md:py-4 min-h-[58px] md:min-h-[76px] gap-2 md:gap-4 shadow-sm border border-gray-100">
        {/* Left: Logo */}
        <div className="flex-1 flex items-center justify-start min-w-0">
          <NavbarLogo
            showSidebar={showSidebar}
            setSidebarOpen={setSidebarOpen}
            dashboardLocation
          />
        </div>

        {/* Center: Category & Search Bar (Desktop only) */}
        <div className="hidden md:flex shrink-0 items-center justify-center px-1 sm:px-2">
          <NavbarSearch className="w-[230px] sm:w-[270px] md:w-[320px] lg:w-[380px]" />
        </div>

        {/* Right: Become a Seller + Cart + Signup/Login */}
        <div className="flex-1 flex items-center justify-end min-w-0">
          <NavbarActions />
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
