"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { ChevronRight, Search } from "lucide-react";
import { useGetAllBrandsQuery } from "@/redux/featured/brand/brandApi";
import { Input } from "@/components/ui/input";

export default function AllBrandsPage() {
  const { data: brands = [], isLoading } = useGetAllBrandsQuery();
  const [searchTerm, setSearchTerm] = useState("");

  // Filter brands
  const filteredBrands = brands.filter((brand: any) =>
    brand.name?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Breadcrumb */}
      <div className="bg-white border-b border-gray-200 py-3 px-4 md:px-8">
        <div className="flex items-center gap-2 text-sm text-gray-600">
          <Link href="/" className="hover:text-blue-600">
            Home
          </Link>
          <ChevronRight className="w-4 h-4" />
          <span className="text-gray-900 font-medium">All Brands</span>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex flex-col md:flex-row gap-6 py-6 px-4 md:px-8">
        
        {/* Sidebar */}
        <aside className="w-full md:w-64 lg:w-80 flex-shrink-0">
          <div className="bg-white rounded-lg border border-gray-200 p-4 md:p-6 sticky top-4">
            <h2 className="text-lg font-bold text-gray-900 mb-4">Filters</h2>
            
            {/* Search */}
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <Input
                placeholder="Search brands..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 py-2 text-sm border-gray-200 focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
              />
            </div>

            {/* Brand Count */}
            <div className="mt-6 pt-6 border-t border-gray-200">
              <div className="flex items-center justify-between text-sm">
                <span className="text-gray-600">Total Brands</span>
                <span className="font-bold text-gray-900">{filteredBrands.length}</span>
              </div>
            </div>
          </div>
        </aside>

        {/* Main Content */}
        <main className="flex-1">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">
              All Brands
            </h1>
            <p className="text-gray-600">
              Discover premium brands and explore their exclusive collections.
            </p>
          </div>

          {/* Banner */}
          <div className="bg-gradient-to-r from-blue-600 to-blue-500 rounded-lg md:rounded-2xl p-6 md:p-8 mb-8 text-white relative overflow-hidden">
            <div className="relative z-10">
              <h2 className="text-2xl md:text-3xl font-bold mb-2">
                Explore Premium Brands
              </h2>
              <h3 className="text-lg md:text-xl font-semibold mb-4 opacity-90">
                Your favorite brands in one place
              </h3>
              <Link href="/">
                <button className="bg-white text-blue-600 font-semibold px-6 py-2 rounded-lg hover:bg-gray-100 transition">
                  Browse Now
                </button>
              </Link>
            </div>
            
            {/* Decorative circles */}
            <div className="absolute -right-20 -top-20 w-40 h-40 bg-white/10 rounded-full"></div>
            <div className="absolute -right-10 bottom-0 w-32 h-32 bg-white/10 rounded-full"></div>
          </div>

          {/* Brands Grid */}
          {filteredBrands.length > 0 ? (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
              {filteredBrands.map((brand: any) => (
                <Link key={brand._id} href={`/all-product-brand/${brand._id}`}>
                  <div className="bg-white rounded-lg border border-gray-200 p-4 hover:shadow-lg transition-all h-full flex flex-col items-center text-center group">
                    {/* Brand Image */}
                    {brand.image ? (
                      <div className="relative w-24 h-24 md:w-32 md:h-32 mb-4 rounded-lg overflow-hidden bg-gray-100">
                        <Image
                          src={brand.image}
                          alt={brand.name}
                          fill
                          className="object-contain p-2 group-hover:scale-110 transition-transform"
                          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                        />
                      </div>
                    ) : (
                      <div className="w-24 h-24 md:w-32 md:h-32 mb-4 rounded-lg bg-gray-100 flex items-center justify-center">
                        <div className="text-center">
                          <div className="w-12 h-12 bg-gray-200 rounded mx-auto mb-1" />
                        </div>
                      </div>
                    )}

                    {/* Brand Name */}
                    <h3 className="font-semibold text-gray-900 text-sm md:text-base mb-1 line-clamp-2">
                      {brand.name}
                    </h3>

                    {/* Explore Link */}
                    <p className="text-xs text-blue-600 font-medium group-hover:underline">
                      Explore →
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center py-12">
              <div className="text-center">
                <Search className="w-12 h-12 text-gray-300 mx-auto mb-4" />
                <p className="text-gray-600 text-lg font-medium">No brands found</p>
                <p className="text-gray-500 text-sm mt-1">
                  Try adjusting your search criteria
                </p>
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
