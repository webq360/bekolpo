"use client";

import Image from "next/image";
import SectionHeader from "../new-arrivals/SectionHeader";
import { useGetAllBrandsQuery } from "@/redux/featured/brand/brandApi";
import { TopBrandsSkeleton } from "./TopBrandsSkeleton";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import { useRef } from "react";

const TopBrands = () => {
  const { data, isLoading, error } = useGetAllBrandsQuery();
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  if (isLoading) {
    return <TopBrandsSkeleton />;
  }

  if (error || !data || data.length === 0) {
    return (
      <section className="w-full">
        <div className="mb-6 flex items-center justify-between px-4 sm:px-6">
          <SectionHeader title="Top Brands" />
        </div>
        <div className="flex items-center justify-center h-32 bg-gray-100 rounded-lg">
          <p className="text-gray-500">No brands available</p>
        </div>
      </section>
    );
  }

  const scroll = (direction: "left" | "right") => {
    if (scrollContainerRef.current) {
      const scrollAmount = 300;
      scrollContainerRef.current.scrollBy({
        left: direction === "left" ? -scrollAmount : scrollAmount,
        behavior: "smooth",
      });
    }
  };

  return (
    <section className="w-full">
      {/* Header with View All Button */}
      <div className="mb-6 flex items-center justify-between px-4 sm:px-6">
        <SectionHeader title="Top Brands" />
        <Link href="/all-brands">
          <Button
            variant="ghost"
            className="gap-1 text-blue-600 hover:text-blue-700 hover:bg-blue-50 px-3"
          >
            View All
            <ArrowRight className="w-4 h-4" />
          </Button>
        </Link>
      </div>

      {/* Carousel Container */}
      <div className="relative px-4 sm:px-6">
        {/* Scroll Container */}
        <div
          ref={scrollContainerRef}
          className="flex gap-3 overflow-x-auto scroll-smooth pb-2"
          style={{
            scrollbarWidth: "none",
            msOverflowStyle: "none",
          }}
        >
          {data?.map((brand: any, index: number) => (
            <Link key={index} href={`/all-product-brand/${brand._id}`}>
              <div className="flex-shrink-0 w-32 sm:w-40 md:w-44 group cursor-pointer">
                <div className="flex flex-col items-center gap-2">
                  {/* Brand Image */}
                  <div className="relative w-full aspect-square bg-white border border-gray-100 rounded-lg overflow-hidden flex items-center justify-center group-hover:border-gray-300 transition-colors">
                    {brand?.image ? (
                      <Image
                        src={brand.image}
                        alt={brand.name}
                        fill
                        className="object-contain p-2 group-hover:scale-105 transition-transform duration-200"
                        sizes="(max-width: 640px) 128px, (max-width: 1024px) 160px, 176px"
                      />
                    ) : (
                      <div className="text-gray-300 text-center">
                        <div className="w-10 h-10 bg-gray-200 rounded mx-auto" />
                      </div>
                    )}
                  </div>

                  {/* Brand Name */}
                  <p className="text-xs sm:text-sm font-medium text-gray-900 text-center line-clamp-1 w-full px-1 group-hover:text-blue-600 transition-colors">
                    {brand.name}
                  </p>
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* Left Arrow */}
        <button
          onClick={() => scroll("left")}
          className="absolute left-0 top-1/2 -translate-y-1/2 z-10 bg-white border border-gray-200 rounded-full p-2 hover:bg-gray-50 hover:border-gray-300 transition-all hidden sm:flex items-center justify-center shadow-sm"
        >
          <ChevronLeft className="w-5 h-5 text-gray-700" />
        </button>

        {/* Right Arrow */}
        <button
          onClick={() => scroll("right")}
          className="absolute right-0 top-1/2 -translate-y-1/2 z-10 bg-white border border-gray-200 rounded-full p-2 hover:bg-gray-50 hover:border-gray-300 transition-all hidden sm:flex items-center justify-center shadow-sm"
        >
          <ChevronRight className="w-5 h-5 text-gray-700" />
        </button>
      </div>

      {/* Hide scrollbar CSS */}
      <style jsx>{`
        div::-webkit-scrollbar {
          display: none;
        }
      `}</style>
    </section>
  );
};

export default TopBrands;
