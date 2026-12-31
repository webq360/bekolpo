'use client';

import React, { useState, useEffect } from 'react';
import { Zap, ChevronLeft, ChevronRight, Heart, ShoppingCart } from 'lucide-react';
import { useGetAllProductsQuery } from '@/redux/featured/product/productApi';
import Image from 'next/image';
import Link from 'next/link';

const FlashDeals = () => {
  const { data: allProducts } = useGetAllProductsQuery({ limit: 50 });
  const [currentIndex, setCurrentIndex] = useState(0);
  const [timeLeft, setTimeLeft] = useState(86400 + 8 * 3600 + 34 * 60 + 56);

  // Mock data
  const mockProducts = [
    {
      _id: 'mock-1',
      description: { name: 'Wireless Airbuds' },
      featuredImg: '/wireless-airbuds.jpg',
      price: 1690,
      salePrice: 1190,
    },
    {
      _id: 'mock-2',
      description: { name: 'Bluetooth Speakers' },
      featuredImg: '/bluetooth-speakers.webp',
      price: 4990,
      salePrice: 2990,
    },
    {
      _id: 'mock-3',
      description: { name: 'Portable Power Bank' },
      featuredImg: '/portable-power-bank.webp',
      price: 3999,
      salePrice: 2499,
    },
    {
      _id: 'mock-4',
      description: { name: 'Smart Watch Series 8' },
      featuredImg: '/wireless-airbuds.jpg',
      price: 4990,
      salePrice: 2990,
    },
    {
      _id: 'mock-5',
      description: { name: 'Wireless Headphone' },
      featuredImg: '/bluetooth-speakers.webp',
      price: 1990,
      salePrice: 1490,
    },
    {
      _id: 'mock-6',
      description: { name: 'USB-C Fast Charger' },
      featuredImg: '/portable-power-bank.webp',
      price: 2499,
      salePrice: 1299,
    },
    {
      _id: 'mock-7',
      description: { name: 'Premium Headphones' },
      featuredImg: '/wireless-airbuds.jpg',
      price: 5999,
      salePrice: 3999,
    },
    {
      _id: 'mock-8',
      description: { name: 'Portable Speaker Pro' },
      featuredImg: '/bluetooth-speakers.webp',
      price: 3499,
      salePrice: 2199,
    },
    {
      _id: 'mock-9',
      description: { name: 'Power Bank 20000mAh' },
      featuredImg: '/portable-power-bank.webp',
      price: 2999,
      salePrice: 1899,
    },
  ];

  const productsToDisplay = allProducts && allProducts.length > 0 ? allProducts : mockProducts;
  const flashProducts = productsToDisplay?.filter((product: any) => 
    product.salePrice && product.salePrice < product.price
  ).slice(0, 12) || [];

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => (prev > 0 ? prev - 1 : 86400 + 8 * 3600 + 34 * 60 + 56));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const days = Math.floor(timeLeft / 86400);
  const hours = Math.floor((timeLeft % 86400) / 3600);
  const minutes = Math.floor((timeLeft % 3600) / 60);
  const seconds = timeLeft % 60;

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev === 0 ? Math.max(0, flashProducts.length - 3) : prev - 1));
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev >= flashProducts.length - 3 ? 0 : prev + 1));
  };

  // Auto slide every 5 seconds
  useEffect(() => {
    const autoSlide = setInterval(() => {
      setCurrentIndex((prev) => (prev >= flashProducts.length - 3 ? 0 : prev + 1));
    }, 5000);
    return () => clearInterval(autoSlide);
  }, [flashProducts.length]);

  if (!flashProducts || flashProducts.length === 0) return null;

  const visibleProducts = flashProducts.slice(currentIndex, currentIndex + 3).length < 3
    ? [...flashProducts.slice(currentIndex), ...flashProducts.slice(0, Math.max(0, (currentIndex + 3) - flashProducts.length))]
    : flashProducts.slice(currentIndex, currentIndex + 3);

  return (
    <section className="w-full">
      <div className="bg-white rounded-lg md:rounded-2xl border border-gray-200 overflow-hidden">
        
        {/* Header with Timer - Clean Modern Design */}
        <div className="relative bg-gradient-to-r from-slate-900 to-slate-800 py-6 md:py-8 px-4 md:px-8 overflow-hidden">
          {/* Subtle background pattern */}
          <div className="absolute inset-0 opacity-5">
            <div className="absolute top-0 right-0 w-96 h-96 bg-orange-400 rounded-full blur-3xl"></div>
          </div>
          
          {/* Content */}
          <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-6">
            {/* Left: Title */}
            <div className="flex items-center gap-3">
              <div className="bg-orange-500/20 p-2.5 rounded-lg">
                <Zap className="w-6 h-6 md:w-7 md:h-7 text-orange-500 fill-orange-500" />
              </div>
              <div>
                <h2 className="text-2xl md:text-3xl font-bold text-white tracking-tight">
                  Flash <span className="text-orange-500">Deals</span>
                </h2>
              </div>
            </div>

            {/* Right: Timer - Compact */}
            <div className="flex items-center gap-3">
              <div className="text-right text-sm hidden md:block">
                <p className="text-gray-400 text-xs uppercase tracking-wide">Offer ends in</p>
              </div>
              
              <div className="flex items-center gap-1.5">
                {/* DAY */}
                <div className="bg-slate-700/60 backdrop-blur rounded-lg px-2.5 py-1.5 text-center border border-slate-600/50">
                  <div className="text-2xl font-bold text-white font-mono">
                    {String(days).padStart(2, '0')}
                  </div>
                  <div className="text-xs text-gray-400 font-semibold mt-0.5">d</div>
                </div>

                <div className="text-gray-600 font-light">:</div>

                {/* HOURS */}
                <div className="bg-slate-700/60 backdrop-blur rounded-lg px-2.5 py-1.5 text-center border border-slate-600/50">
                  <div className="text-2xl font-bold text-white font-mono">
                    {String(hours).padStart(2, '0')}
                  </div>
                  <div className="text-xs text-gray-400 font-semibold mt-0.5">h</div>
                </div>

                <div className="text-gray-600 font-light">:</div>

                {/* MINUTES */}
                <div className="bg-slate-700/60 backdrop-blur rounded-lg px-2.5 py-1.5 text-center border border-slate-600/50">
                  <div className="text-2xl font-bold text-white font-mono">
                    {String(minutes).padStart(2, '0')}
                  </div>
                  <div className="text-xs text-gray-400 font-semibold mt-0.5">m</div>
                </div>

                <div className="text-gray-600 font-light">:</div>

                {/* SECONDS */}
                <div className="bg-slate-700/60 backdrop-blur rounded-lg px-2.5 py-1.5 text-center border border-slate-600/50">
                  <div className="text-2xl font-bold text-white font-mono">
                    {String(seconds).padStart(2, '0')}
                  </div>
                  <div className="text-xs text-gray-400 font-semibold mt-0.5">s</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Products Section */}
        <div className="px-4 md:px-8 py-8 md:py-10 bg-gray-50">
          <div className="relative">
            {/* Products Grid - 3 items with center emphasis */}
            <div className="flex items-center justify-center gap-4 md:gap-6">
              {visibleProducts.map((product: any, index: number) => {
                const discountPercent = product.salePrice && product.price
                  ? Math.round(((product.price - product.salePrice) / product.price) * 100)
                  : 0;

                const isCenter = index === 1;

                return (
                  <Link key={index} href={`/product-details/${product._id}`} className={`flex-1 ${isCenter ? 'md:scale-110' : 'md:scale-90'}`}>
                    <div className={`bg-white rounded-lg border border-gray-200 overflow-hidden hover:shadow-xl transition-all h-full flex flex-col ${isCenter ? 'border-2 border-orange-500' : ''}`}>
                      {/* Product Image */}
                      <div className="relative w-full aspect-[4/3] bg-white overflow-hidden group">
                        <Image
                          src={product.featuredImg || '/placeholder.svg'}
                          alt={product.description?.name || 'Product'}
                          fill
                          className="object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                        
                        {/* Discount Badge */}
                        {discountPercent > 0 && (
                          <div className="absolute top-3 left-3 bg-orange-500 text-white px-2.5 py-1 rounded font-bold text-sm">
                            -{discountPercent}%
                          </div>
                        )}

                        {/* Wishlist */}
                        <button className="absolute top-3 right-3 bg-white rounded-full p-2 shadow hover:bg-gray-100 transition">
                          <Heart className="w-5 h-5 text-gray-400 hover:text-red-500" />
                        </button>
                      </div>

                      {/* Product Info */}
                      <div className="p-4 flex flex-col flex-grow">
                        <h3 className="text-gray-900 font-semibold text-sm line-clamp-2 mb-2.5">
                          {product.description?.name || 'Product'}
                        </h3>

                        {/* Rating */}
                        <div className="flex items-center gap-1.5 mb-3">
                          <div className="flex text-orange-400 text-sm">
                            {[...Array(5)].map((_, i) => (
                              <span key={i}>★</span>
                            ))}
                          </div>
                          <span className="text-xs text-gray-600">(120)</span>
                        </div>

                        {/* Prices */}
                        <div className="flex items-baseline gap-2 mb-4">
                          <span className="text-lg font-bold text-orange-600">
                            ৳{product.salePrice?.toFixed(0) || product.price?.toFixed(0)}
                          </span>
                          {product.salePrice && product.price && (
                            <span className="text-xs text-gray-500 line-through">
                              ৳{product.price?.toFixed(0)}
                            </span>
                          )}
                        </div>

                        {/* Add to Cart Button */}
                        <button className={`w-full font-semibold py-2.5 rounded-lg flex items-center justify-center gap-2 transition-colors text-sm ${
                          index === 1 
                            ? 'bg-orange-500 hover:bg-orange-600 text-white' 
                            : 'border-2 border-gray-400 text-gray-700 hover:border-gray-500'
                        }`}>
                          <ShoppingCart className="w-4 h-4" />
                          Add to Cart
                        </button>
                      </div>
                    </div>
                  </Link>
                );
              })}
            </div>

            {/* Navigation Arrows */}
            {flashProducts.length > 3 && (
              <>
                <button
                  onClick={handlePrev}
                  className="absolute -left-4 md:-left-8 top-1/2 -translate-y-1/2 bg-white text-gray-600 rounded-full p-2.5 shadow-lg hover:bg-gray-50 hover:text-orange-500 transition z-10 border border-gray-200"
                >
                  <ChevronLeft className="w-6 h-6" />
                </button>
                <button
                  onClick={handleNext}
                  className="absolute -right-4 md:-right-8 top-1/2 -translate-y-1/2 bg-white text-gray-600 rounded-full p-2.5 shadow-lg hover:bg-gray-50 hover:text-orange-500 transition z-10 border border-gray-200"
                >
                  <ChevronRight className="w-6 h-6" />
                </button>
              </>
            )}
          </div>

          {/* Dots Indicator - Under middle product */}
          <div className="flex justify-center gap-2 mt-6 md:mt-8">
            {[0, 1, 2].map((index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index)}
                className={`w-2.5 h-2.5 rounded-full transition-all ${
                  index === 1 
                    ? 'bg-orange-500 w-8' 
                    : 'bg-orange-300 hover:bg-orange-400'
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default FlashDeals;
