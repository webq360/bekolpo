'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ChevronDown, ChevronRight } from 'lucide-react';
import { useGetAllCategoryQuery } from '@/redux/featured/category/categoryApi';

const AllCategoriesPage = () => {
  const { data: allCategories, isLoading } = useGetAllCategoryQuery();
  const [expandedCategory, setExpandedCategory] = useState<string | null>(null);

  // Filter active categories
  const activeCategories = allCategories?.filter((cat: any) => cat.status === 'active') || [];

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-orange-500"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Breadcrumb */}
      <div className="bg-white border-b border-gray-200 py-3 px-4 md:px-8">
        <div className="flex items-center gap-2 text-sm text-gray-600">
          <Link href="/" className="hover:text-orange-600">Home</Link>
          <ChevronRight className="w-4 h-4" />
          <span className="text-gray-900 font-medium">All Categories</span>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex flex-col md:flex-row gap-6 py-6 px-4 md:px-8">
        
        {/* Sidebar */}
        <aside className="w-full md:w-64 lg:w-80 flex-shrink-0">
          <div className="bg-white rounded-lg border border-gray-200 p-4 md:p-6 sticky top-4">
            <h2 className="text-lg font-bold text-gray-900 mb-4">Categories</h2>
            
            <div className="space-y-2">
              {activeCategories.map((category: any) => (
                <div key={category._id} className="border border-gray-200 rounded-lg">
                  {/* Main Category */}
                  <button
                    onClick={() => setExpandedCategory(
                      expandedCategory === category._id ? null : category._id
                    )}
                    className="w-full flex items-center justify-between p-3 hover:bg-orange-50 transition"
                  >
                    <span className="font-medium text-gray-900 text-sm">{category.name}</span>
                    {category.subCategories && category.subCategories.length > 0 && (
                      <ChevronDown
                        className={`w-4 h-4 text-gray-600 transition-transform ${
                          expandedCategory === category._id ? 'rotate-180' : ''
                        }`}
                      />
                    )}
                  </button>

                  {/* Subcategories */}
                  {expandedCategory === category._id && category.subCategories && category.subCategories.length > 0 && (
                    <div className="bg-gray-50 border-t border-gray-200 p-3 space-y-2">
                      {category.subCategories.map((subCat: any, idx: number) => (
                        <Link
                          key={idx}
                          href={`/category/${subCat.slug}`}
                          className="block text-sm text-gray-700 hover:text-orange-600 hover:pl-2 transition-all pl-0"
                        >
                          → {subCat.name}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </aside>

        {/* Main Content */}
        <main className="flex-1">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">All Categories</h1>
            <p className="text-gray-600">Explore our wide range of categories and find exactly what you need.</p>
          </div>

          {/* Banner */}
          <div className="bg-gradient-to-r from-blue-600 to-orange-500 rounded-lg md:rounded-2xl p-6 md:p-8 mb-8 text-white relative overflow-hidden">
            <div className="relative z-10">
              <h2 className="text-2xl md:text-3xl font-bold mb-2">Everything You Need,</h2>
              <h3 className="text-xl md:text-2xl font-bold mb-4">All in One Place!</h3>
              <button className="bg-white text-orange-600 font-semibold px-6 py-2 rounded-lg hover:bg-gray-100 transition">
                Shop Now
              </button>
            </div>
            
            {/* Decorative circles */}
            <div className="absolute -right-20 -top-20 w-40 h-40 bg-white/10 rounded-full"></div>
            <div className="absolute -right-10 bottom-0 w-32 h-32 bg-white/10 rounded-full"></div>
          </div>

          {/* Categories Grid */}
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
            {activeCategories.map((category: any) => (
              <Link key={category._id} href={`/category/${category.slug}`}>
                <div className="bg-white rounded-lg border border-gray-200 p-4 hover:shadow-lg transition-all h-full flex flex-col items-center text-center group">
                  {/* Category Image */}
                  {category.image && (
                    <div className="relative w-24 h-24 md:w-32 md:h-32 mb-4 rounded-full overflow-hidden bg-gray-100">
                      <Image
                        src={category.image}
                        alt={category.name}
                        fill
                        className="object-cover group-hover:scale-110 transition-transform"
                      />
                    </div>
                  )}

                  {/* Category Name */}
                  <h3 className="font-semibold text-gray-900 text-sm md:text-base mb-1 line-clamp-2">
                    {category.name}
                  </h3>

                  {/* Product Count */}
                  <p className="text-xs md:text-sm text-gray-600">
                    {category.products?.length || 0} Products
                  </p>

                  {/* Subcategory Count */}
                  {category.subCategories && category.subCategories.length > 0 && (
                    <p className="text-xs text-gray-500 mt-1">
                      {category.subCategories.length} Sub-categories
                    </p>
                  )}
                </div>
              </Link>
            ))}
          </div>

          {/* Empty State */}
          {activeCategories.length === 0 && (
            <div className="flex flex-col items-center justify-center py-12">
              <div className="text-center">
                <p className="text-gray-600 text-lg">No categories found</p>
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
};

export default AllCategoriesPage;
