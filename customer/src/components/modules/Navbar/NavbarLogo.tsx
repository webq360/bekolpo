"use client";

import React, { useState, useEffect } from "react";
import MobileMenu from "./MobileMenu";
import Link from "next/link";
import Image from "next/image";
import { useGetSettingsQuery } from "@/redux/featured/setting/settingAPI";
import { Button } from "@/components/ui/button";
import { Menu } from "lucide-react";

interface NavbarLogoProps {
  showSidebar?: boolean;
  setSidebarOpen?: (value: boolean) => void;
  dashboardLocation?: boolean;
}

const NavbarLogo: React.FC<NavbarLogoProps> = ({
  showSidebar,  setSidebarOpen,  dashboardLocation,
}) => {
  const { data: settings, isLoading } = useGetSettingsQuery();

  const site: any = settings?.[0];
  const [imgSrc, setImgSrc] = useState<string>("/logo.png");

  useEffect(() => {
    if (site?.siteLogo) {
      setImgSrc(site.siteLogo);
    }
  }, [site?.siteLogo]);

  return (
    <div className="flex items-center gap-4">
      {showSidebar && dashboardLocation && (
        <div className="lg:hidden">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setSidebarOpen?.(true)}
          >
            <Menu className="h-5 w-5" />
          </Button>
        </div>
      )}

      {/* Logo Image */}
      <div className="flex items-center">
        <Link href="/" className="flex items-center">
          <Image
            src={imgSrc}
            alt={site?.siteName || "Bekolpo"}
            width={140}
            height={45}
            priority
            className="h-9 md:h-10 w-auto object-contain"
            onError={() => setImgSrc("/logo.png")}
          />
        </Link>
      </div>

      {/* Site Name */}
      {/* <Link
        href="/"
        className="hidden sm:inline-block text-2xl font-bold text-gray-800 leading-none tracking-tight"
      >
        {site?.siteName ?  site?.siteName : "Bekolpo"}
      </Link> */}
    </div>
  );
};

export default NavbarLogo;
