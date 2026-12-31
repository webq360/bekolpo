"use client";

import { useState } from "react";
import { Star, Search, Filter, ThumbsUp, MessageSquare, AlertCircle } from "lucide-react";

interface ReviewItem {
  id: string;
  customer: string;
  rating: number;
  date: string;
  comment: string;
  productName: string;
  reply?: string;
}

const mockReviews: ReviewItem[] = [
  {
    id: "1",
    customer: "Mahmudul Hasan",
    rating: 5,
    date: "2 days ago",
    comment:
      "Product quality is top notch and delivery was very fast. Highly satisfied with the packaging.",
    productName: "Wireless Noise-Cancelling Headphones",
    reply: "Thank you so much for your kind words! We are glad you loved it.",
  },
  {
    id: "2",
    customer: "Sadia Afrin",
    rating: 4,
    date: "3 days ago",
    comment: "Nice fabric quality and color matches exactly as advertised in pictures.",
    productName: "Cotton Polo T-Shirt - Navy Blue",
  },
  {
    id: "3",
    customer: "Kamrul Islam",
    rating: 5,
    date: "5 days ago",
    comment: "Original genuine product. Delivery boy was also very polite. Recommended store!",
    productName: "Smart Fitness Tracker Band",
  },
];

export default function SellerReviewsPage() {
  const [filterRating, setFilterRating] = useState<number | "all">("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [activeReplyId, setActiveReplyId] = useState<string | null>(null);
  const [replyText, setReplyText] = useState("");

  const filteredReviews = mockReviews.filter((r) => {
    const matchesRating = filterRating === "all" ? true : r.rating === filterRating;
    const matchesSearch =
      r.customer.toLowerCase().includes(searchQuery.toLowerCase()) ||
      r.productName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      r.comment.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesRating && matchesSearch;
  });

  return (
    <div className="space-y-6">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-gray-900">Buyer Reviews & Ratings</h2>
          <p className="text-xs text-gray-500">
            Monitor buyer feedback, celebrate positive ratings, and respond to buyer concerns.
          </p>
        </div>

        <div className="relative">
          <Search className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search reviews or products..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-9 pr-3 py-2 text-xs rounded-xl border border-gray-200 bg-white focus:outline-none focus:ring-2 focus:ring-cyan-500 w-52 sm:w-64"
          />
        </div>
      </div>

      {/* Ratings Summary Banner */}
      <div className="bg-white rounded-3xl p-6 border border-gray-100 shadow-2xs flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="flex items-center gap-5">
          <div className="text-4xl font-extrabold text-gray-900 tracking-tight">4.9</div>
          <div>
            <div className="flex items-center text-amber-400 gap-0.5">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-4 h-4 fill-amber-400" />
              ))}
            </div>
            <div className="text-xs text-gray-400 mt-1">Based on 14 buyer ratings across store</div>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <div className="text-xs font-semibold text-green-700 bg-green-50 px-3.5 py-1.5 rounded-full border border-green-200">
            98% Positive Feedback
          </div>
        </div>
      </div>

      {/* Rating Filters */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
        {[
          { id: "all", label: "All Reviews" },
          { id: 5, label: "5 Stars" },
          { id: 4, label: "4 Stars" },
          { id: 3, label: "3 Stars" },
          { id: 2, label: "2 Stars" },
          { id: 1, label: "1 Star" },
        ].map((f) => (
          <button
            key={f.id}
            onClick={() => setFilterRating(f.id as any)}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-medium transition cursor-pointer shrink-0 ${
              filterRating === f.id
                ? "bg-gray-900 text-white"
                : "bg-white text-gray-600 hover:bg-gray-100 border border-gray-200"
            }`}
          >
            {f.label}
          </button>
        ))}
      </div>

      {/* Reviews List */}
      <div className="space-y-3">
        {filteredReviews.length === 0 ? (
          <div className="p-8 text-center bg-white rounded-2xl border border-gray-100 text-gray-400 text-xs">
            No reviews found matching the selected filter.
          </div>
        ) : (
          filteredReviews.map((rev) => (
            <div
              key={rev.id}
              className="bg-white rounded-2xl p-5 border border-gray-100 shadow-2xs space-y-3 transition hover:border-cyan-100"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-full bg-cyan-100 text-cyan-800 font-bold text-xs flex items-center justify-center">
                    {rev.customer.charAt(0)}
                  </div>
                  <div>
                    <div className="text-xs font-bold text-gray-900">{rev.customer}</div>
                    <div className="text-[10px] text-gray-400">{rev.date}</div>
                  </div>
                </div>

                <div className="flex items-center text-amber-400">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`w-3.5 h-3.5 ${
                        i < rev.rating ? "fill-amber-400 text-amber-400" : "text-gray-200"
                      }`}
                    />
                  ))}
                </div>
              </div>

              <p className="text-xs text-gray-700 leading-relaxed font-normal">
                "{rev.comment}"
              </p>

              <div className="text-[11px] font-medium text-cyan-700 bg-cyan-50/50 px-2.5 py-1 rounded-lg inline-block">
                Product: {rev.productName}
              </div>

              {rev.reply && (
                <div className="pl-3 py-1 border-l-2 border-cyan-500 bg-gray-50/50 rounded-r-lg text-xs space-y-1">
                  <span className="font-semibold text-cyan-800 text-[11px]">Store Reply:</span>
                  <p className="text-gray-600">{rev.reply}</p>
                </div>
              )}

              {!rev.reply && (
                <div className="pt-1">
                  {activeReplyId === rev.id ? (
                    <div className="space-y-2 mt-2">
                      <textarea
                        rows={2}
                        placeholder="Write a public reply to this review..."
                        value={replyText}
                        onChange={(e) => setReplyText(e.target.value)}
                        className="w-full text-xs p-2.5 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-cyan-500"
                      />
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => {
                            setActiveReplyId(null);
                            setReplyText("");
                          }}
                          className="px-3 py-1.5 rounded-lg bg-cyan-600 text-white text-xs font-semibold hover:bg-cyan-700 transition"
                        >
                          Send Reply
                        </button>
                        <button
                          onClick={() => setActiveReplyId(null)}
                          className="px-3 py-1.5 rounded-lg bg-gray-100 text-gray-600 text-xs font-semibold hover:bg-gray-200 transition"
                        >
                          Cancel
                        </button>
                      </div>
                    </div>
                  ) : (
                    <button
                      onClick={() => {
                        setActiveReplyId(rev.id);
                        setReplyText("");
                      }}
                      className="text-xs font-semibold text-cyan-600 hover:text-cyan-700 inline-flex items-center gap-1 cursor-pointer"
                    >
                      <MessageSquare className="w-3.5 h-3.5" />
                      <span>Reply to Buyer</span>
                    </button>
                  )}
                </div>
              )}
            </div>
          ))
        )}
      </div>
    </div>
  );
}

