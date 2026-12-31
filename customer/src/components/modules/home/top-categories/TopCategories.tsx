'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ChevronRight, ChevronLeft } from 'lucide-react';
import { useGetAllCategoryQuery } from '@/redux/featured/category/categoryApi';

const TopCategories = () => {
  const { data: allCategories, isLoading } = useGetAllCategoryQuery();
  const [currentIndex, setCurrentIndex] = useState(0);

  // Filter only ACTIVE categories (all of them, not just featured)
  const activeCategories = allCategories?.filter((cat: any) => cat.status === 'active') || [];

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev === 0 ? Math.max(0, activeCategories.length - 7) : prev - 1));
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev >= activeCategories.length - 7 ? 0 : prev + 1));
  };

  const visibleCategories = activeCategories.slice(currentIndex, currentIndex + 7).length < 7
    ? [...activeCategories.slice(currentIndex), ...activeCategories.slice(0, Math.max(0, (currentIndex + 7) - activeCategories.length))]
    : activeCategories.slice(currentIndex, currentIndex + 7);

  if (isLoading) {
    return (
      <div className="w-full">
        <div className="h-40 bg-gray-200 rounded-lg animate-pulse"></div>
      </div>
    );
  }

  if (!activeCategories || activeCategories.length === 0) {
    return null;
  }

  return (
    <section className="w-full">
      {/* Header */}
      <div className="flex items-center justify-between px-0 py-4 md:py-6 mb-4 md:mb-6">
        <h2 className="text-xl md:text-2xl font-bold text-gray-900">Top Categories</h2>
        <Link href="/category/all">
          <button className="flex items-center gap-1 text-orange-600 hover:text-orange-700 font-semibold text-sm md:text-base transition">
            View All
            <ChevronRight className="w-4 h-4 md:w-5 md:h-5" />
          </button>
        </Link>
      </div>

      {/* Categories Carousel */}
      <div className="relative">
        {/* Grid */}
        <div className="grid grid-cols-3 md:grid-cols-7 gap-4 md:gap-6">
          {visibleCategories.map((category: any) => (
            <Link key={category._id} href={`/category/${category.slug}`}>
              <div className="flex flex-col items-center text-center hover:opacity-80 transition cursor-pointer group">
                {/* Category Image - Circular */}
                <div className="relative w-full aspect-square mb-2 md:mb-4 rounded-full overflow-hidden bg-white border-2 border-gray-200 group-hover:border-orange-500 transition">
                  <Image
                    src={category.image || '/placeholder.svg'}
                    alt={category.name}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                </div>

                {/* Category Title */}
                <h3 className="font-semibold text-gray-900 text-xs md:text-sm line-clamp-2">
                  {category.name}
                </h3>
              </div>
            </Link>
          ))}
        </div>

        {/* Navigation Arrows */}
        {activeCategories.length > 7 && (
          <>
            <button
              onClick={handlePrev}
              className="absolute -left-5 md:-left-8 top-1/3 -translate-y-1/2 bg-white text-gray-600 rounded-full p-2 shadow-lg hover:bg-orange-50 hover:text-orange-500 transition z-10 border border-gray-200"
            >
              <ChevronLeft className="w-5 h-5 md:w-6 md:h-6" />
            </button>
            <button
              onClick={handleNext}
              className="absolute -right-5 md:-right-8 top-1/3 -translate-y-1/2 bg-white text-gray-600 rounded-full p-2 shadow-lg hover:bg-orange-50 hover:text-orange-500 transition z-10 border border-gray-200"
            >
              <ChevronRight className="w-5 h-5 md:w-6 md:h-6" />
            </button>
          </>
        )}
      </div>
    </section>
  );
};

export default TopCategories;
