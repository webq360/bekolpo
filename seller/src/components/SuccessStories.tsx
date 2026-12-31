"use client";

import { useState } from "react";
import { Quote, ChevronLeft, ChevronRight, Star } from "lucide-react";

export default function SuccessStories() {
  const testimonials = [
    {
      quote:
        "Bekolpo revolutionized how we sell online. From handling 10 orders a week to over 300 orders daily across all divisions, the doorstep courier pickup and fast payouts have been exceptional.",
      author: "Mahmud Hasan",
      shop: "Artisan Leather Goods",
      location: "Dhaka",
      rating: 5,
      salesGrowth: "+320% Yearly Growth",
    },
    {
      quote:
        "Setting up my boutique on Bekolpo took less than 15 minutes. The seller dashboard is clean, easy to understand, and having zero platform fee for the first month gave us a massive start.",
      author: "Farhana Sharmin",
      shop: "Elegance Fashion House",
      location: "Chittagong",
      rating: 5,
      salesGrowth: "+180% Order Surge",
    },
    {
      quote:
        "The customer trust associated with Bekolpo means higher conversion rates. Our organic food products reached regular buyers that we could never access through social media alone.",
      author: "Kamrul Islam",
      shop: "Pure Agro & Spices",
      location: "Rajshahi",
      rating: 5,
      salesGrowth: "৳ 8.5L+ Monthly Sales",
    },
  ];

  const [currentIndex, setCurrentIndex] = useState(0);

  const prev = () => {
    setCurrentIndex((prev) => (prev === 0 ? testimonials.length - 1 : prev - 1));
  };

  const next = () => {
    setCurrentIndex((prev) => (prev === testimonials.length - 1 ? 0 : prev + 1));
  };

  return (
    <section className="py-14 lg:py-24 bg-gradient-to-b from-white via-cyan-50/30 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 sm:mb-12">
          <div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 tracking-tight">
              Seller Success Stories
            </h2>
            <p className="text-sm sm:text-base text-gray-600 mt-2">
              Hear what merchants and growing brands say about building their business on Bekolpo.
            </p>
          </div>

          {/* Navigation Buttons */}
          <div className="flex items-center gap-2 mt-4 md:mt-0">
            <button
              onClick={prev}
              className="w-10 h-10 rounded-full border border-gray-200 bg-white hover:bg-gray-50 flex items-center justify-center text-gray-700 shadow-2xs transition hover:scale-105 active:scale-95"
              aria-label="Previous story"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              onClick={next}
              className="w-10 h-10 rounded-full border border-gray-200 bg-white hover:bg-gray-50 flex items-center justify-center text-gray-700 shadow-2xs transition hover:scale-105 active:scale-95"
              aria-label="Next story"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((story, i) => (
            <div
              key={i}
              className="bg-white rounded-3xl p-7 border border-gray-100 shadow-sm hover:shadow-xl hover:border-cyan-200 transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="w-10 h-10 rounded-2xl bg-cyan-50 flex items-center justify-center text-cyan-600">
                    <Quote className="w-5 h-5" />
                  </div>
                  <div className="flex items-center gap-1">
                    {[...Array(story.rating)].map((_, r) => (
                      <Star key={r} className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                    ))}
                  </div>
                </div>

                <p className="text-xs sm:text-sm text-gray-700 leading-relaxed italic mb-6">
                  "{story.quote}"
                </p>
              </div>

              <div className="pt-4 border-t border-gray-100 flex items-center justify-between">
                <div>
                  <h4 className="text-xs sm:text-sm font-bold text-gray-900">{story.author}</h4>
                  <p className="text-[11px] text-gray-500">{story.shop} • {story.location}</p>
                </div>
                <span className="px-2 py-1 rounded-full bg-emerald-50 text-emerald-700 text-[10px] font-bold">
                  {story.salesGrowth}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
