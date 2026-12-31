"use client";

import {
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
} from "@/components/ui/navigation-menu";
import Link from "next/link";
import Masonry from "react-masonry-css";

type MenuItem = {
  label: string;
  link?: string;
};

const breakpointColumnsObj = {
  default: 4,
  1280: 4,
  1024: 3,
  768: 2,
  640: 1,
};

const MegaMenu = () => {
  const becomeSellerUrl =
    process.env.NEXT_PUBLIC_BECOME_A_SELLER_URL ||
    process.env.BECOME_A_SELLER_URL ||
    "#";

  // Static menu items
  const items: MenuItem[] = [
    { label: "All Product Brand", link: "/all-product-brand" },
    { label: "Contact Us", link: "/contact-us" },
    { label: "Become a Seller", link: becomeSellerUrl },
    { label: "Product Collection", link: "/product-collection" },
    { label: "Product Listing", link: "/product-listing" },
    { label: "Terms Conditions", link: "/terms-conditions" },
  ];

  return (
    <NavigationMenuItem>
      <div className="flex gap-2">
        <NavigationMenuLink asChild>
          <Link href={"/about"} className="text-gray-700 bg-white hover:text-black">About</Link>
        </NavigationMenuLink>
      </div>

      <NavigationMenuContent className="p-3 shadow-lg border bg-white rounded-lg">
        <Masonry
          breakpointCols={breakpointColumnsObj}
          className=""
        >
          {items.map((item, idx) => (
            <div key={idx} className="min-w-[150px]">
              <Link
                href={item.link || "#"}
                className="block px-3 py-2 rounded hover:text-black transition-colors text-sm font-medium"
              >
                {item.label}
              </Link>
            </div>
          ))}
        </Masonry>
      </NavigationMenuContent>
    </NavigationMenuItem>
  );
};

export default MegaMenu;
