"use client";

import { useState, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import {
  ShoppingBag,
  Star,
  Search,
  Filter,
  CheckCircle2,
  Clock,
  Truck,
  XCircle,
  Eye,
  Download,
  HelpCircle,
  MessageSquare,
} from "lucide-react";

interface OrderItem {
  id: string;
  orderNo: string;
  customer: string;
  itemsCount: number;
  total: number;
  status: "pending" | "processing" | "shipped" | "delivered" | "cancelled";
  date: string;
  payment: string;
}

const mockOrders: OrderItem[] = [
  {
    id: "1",
    orderNo: "BK-94821",
    customer: "Rafiqul Islam",
    itemsCount: 2,
    total: 1450,
    status: "processing",
    date: "Today, 2:30 PM",
    payment: "bKash (Paid)",
  },
  {
    id: "2",
    orderNo: "BK-94819",
    customer: "Nasreen Sultana",
    itemsCount: 1,
    total: 3200,
    status: "shipped",
    date: "Yesterday",
    payment: "Cash on Delivery",
  },
  {
    id: "3",
    orderNo: "BK-94790",
    customer: "Tanvir Ahmed",
    itemsCount: 3,
    total: 4890,
    status: "delivered",
    date: "03 Oct 2026",
    payment: "Card (Paid)",
  },
];

function OrderReviewsContent() {
  const searchParams = useSearchParams();
  const [tab, setTab] = useState<"orders" | "reviews" | "faq">("orders");
  const [statusFilter, setStatusFilter] = useState("all");

  useEffect(() => {
    const tabParam = searchParams.get("tab");
    if (tabParam === "reviews") {
      setTab("reviews");
    } else if (tabParam === "faq") {
      setTab("faq");
    } else if (tabParam === "orders") {
      setTab("orders");
    }
  }, [searchParams]);

  const filteredOrders = mockOrders.filter((o) =>
    statusFilter === "all" ? true : o.status === statusFilter
  );

  return (
    <div className="space-y-6">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-gray-900">
            {tab === "orders" ? "Customer Orders" : tab === "reviews" ? "Customer Reviews" : "Customer Q&A (FAQ)"}
          </h2>
          <p className="text-xs text-gray-500">
            {tab === "orders"
              ? "Fulfill pending customer orders, print shipping labels, and track shipments."
              : tab === "reviews"
              ? "Monitor buyer feedback, product ratings, and customer satisfaction."
              : "Answer pre-purchase buyer questions and manage store FAQ."}
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setTab("orders")}
            className={`px-4 py-2 rounded-xl text-xs font-semibold transition cursor-pointer ${
              tab === "orders"
                ? "bg-cyan-600 text-white shadow-xs"
                : "bg-white text-gray-600 hover:bg-gray-100 border border-gray-200"
            }`}
          >
            Orders List
          </button>
          <button
            onClick={() => setTab("reviews")}
            className={`px-4 py-2 rounded-xl text-xs font-semibold transition cursor-pointer ${
              tab === "reviews"
                ? "bg-cyan-600 text-white shadow-xs"
                : "bg-white text-gray-600 hover:bg-gray-100 border border-gray-200"
            }`}
          >
            Buyer Reviews
          </button>
          <button
            onClick={() => setTab("faq")}
            className={`px-4 py-2 rounded-xl text-xs font-semibold transition cursor-pointer ${
              tab === "faq"
                ? "bg-cyan-600 text-white shadow-xs"
                : "bg-white text-gray-600 hover:bg-gray-100 border border-gray-200"
            }`}
          >
            Q&A / FAQ
          </button>
        </div>
      </div>

      {tab === "orders" ? (
        <>
          {/* Status Filter Tabs */}
          <div className="flex items-center gap-2 overflow-x-auto pb-1">
            {[
              { id: "all", label: "All Orders" },
              { id: "pending", label: "Pending" },
              { id: "processing", label: "Processing" },
              { id: "shipped", label: "Shipped" },
              { id: "delivered", label: "Delivered" },
            ].map((st) => (
              <button
                key={st.id}
                onClick={() => setStatusFilter(st.id)}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-medium transition cursor-pointer shrink-0 ${
                  statusFilter === st.id
                    ? "bg-gray-900 text-white"
                    : "bg-white text-gray-600 hover:bg-gray-100 border border-gray-200"
                }`}
              >
                {st.label}
              </button>
            ))}
          </div>

          {/* Orders Table */}
          <div className="bg-white rounded-3xl border border-gray-100 shadow-2xs overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-gray-50/80 text-gray-500 font-semibold border-b border-gray-100">
                  <tr>
                    <th className="py-3.5 px-4">Order ID</th>
                    <th className="py-3.5 px-3">Customer</th>
                    <th className="py-3.5 px-3">Date</th>
                    <th className="py-3.5 px-3">Items</th>
                    <th className="py-3.5 px-3">Total Amount</th>
                    <th className="py-3.5 px-3">Payment</th>
                    <th className="py-3.5 px-3">Status</th>
                    <th className="py-3.5 px-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100 text-gray-700">
                  {filteredOrders.map((order) => (
                    <tr key={order.id} className="hover:bg-gray-50/60 transition">
                      <td className="py-3.5 px-4 font-bold text-cyan-700">
                        #{order.orderNo}
                      </td>
                      <td className="py-3.5 px-3 font-semibold text-gray-900">
                        {order.customer}
                      </td>
                      <td className="py-3.5 px-3 text-gray-400">{order.date}</td>
                      <td className="py-3.5 px-3">{order.itemsCount} items</td>
                      <td className="py-3.5 px-3 font-bold text-gray-900">
                        ৳ {order.total.toLocaleString()}
                      </td>
                      <td className="py-3.5 px-3 text-gray-600">{order.payment}</td>
                      <td className="py-3.5 px-3">
                        {order.status === "processing" && (
                          <span className="px-2.5 py-0.5 rounded-full bg-amber-50 text-amber-700 border border-amber-200 font-semibold text-[11px]">
                            Processing
                          </span>
                        )}
                        {order.status === "shipped" && (
                          <span className="px-2.5 py-0.5 rounded-full bg-blue-50 text-blue-700 border border-blue-200 font-semibold text-[11px]">
                            Shipped
                          </span>
                        )}
                        {order.status === "delivered" && (
                          <span className="px-2.5 py-0.5 rounded-full bg-green-50 text-green-700 border border-green-200 font-semibold text-[11px]">
                            Delivered
                          </span>
                        )}
                      </td>
                      <td className="py-3.5 px-4 text-right">
                        <button className="px-3 py-1.5 rounded-xl bg-gray-50 hover:bg-cyan-50 hover:text-cyan-700 font-semibold text-gray-700 transition cursor-pointer text-xs">
                          Manage
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </>
      ) : tab === "reviews" ? (
        /* Customer Reviews Tab */
        <div className="space-y-4">
          <div className="bg-white rounded-3xl p-6 border border-gray-100 shadow-2xs flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <div className="text-4xl font-extrabold text-gray-900">4.9</div>
              <div>
                <div className="flex items-center text-amber-400 gap-0.5">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-amber-400" />
                  ))}
                </div>
                <div className="text-xs text-gray-400 mt-1">Based on 14 buyer ratings</div>
              </div>
            </div>
            <div className="text-xs font-semibold text-green-700 bg-green-50 px-3 py-1 rounded-full border border-green-200">
              98% Positive Feedback
            </div>
          </div>

          <div className="space-y-3">
            <div className="bg-white rounded-2xl p-5 border border-gray-100 shadow-2xs space-y-2">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-7 h-7 rounded-full bg-cyan-100 text-cyan-800 font-bold text-xs flex items-center justify-center">
                    M
                  </div>
                  <div className="text-xs font-bold text-gray-900">Mahmudul Hasan</div>
                </div>
                <div className="flex items-center text-amber-400">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-3.5 h-3.5 fill-amber-400" />
                  ))}
                </div>
              </div>
              <p className="text-xs text-gray-600 leading-relaxed">
                "Product quality is top notch and delivery was very fast. Highly satisfied with the packaging."
              </p>
              <div className="text-[11px] text-gray-400">Product: Wireless Noise-Cancelling Headphones • 2 days ago</div>
            </div>
          </div>
        </div>
      ) : (
        /* Customer Q&A / FAQ Tab */
        <div className="space-y-4">
          <div className="bg-white rounded-3xl p-6 border border-gray-100 shadow-2xs flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div>
              <h3 className="text-base font-bold text-gray-900">Product Questions & Answers (Q&A)</h3>
              <p className="text-xs text-gray-500 mt-0.5">
                Respond to potential customer inquiries before purchase to increase conversions.
              </p>
            </div>
            <div className="px-3.5 py-1.5 rounded-full bg-cyan-50 text-cyan-700 font-semibold text-xs border border-cyan-100">
              2 Unanswered Questions
            </div>
          </div>

          <div className="space-y-3">
            <div className="bg-white rounded-2xl p-5 border border-gray-100 shadow-2xs space-y-3">
              <div className="flex items-start justify-between gap-4">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="px-2 py-0.5 rounded-md bg-amber-50 text-amber-700 font-bold text-[10px] uppercase">
                      Question
                    </span>
                    <span className="text-xs font-bold text-gray-900">Is this eligible for official warranty?</span>
                  </div>
                  <p className="text-xs text-gray-500">
                    Product: Premium Wireless Headphones • Asked by Farhan K. (3 hours ago)
                  </p>
                </div>
                <button className="px-3 py-1.5 rounded-xl bg-cyan-600 hover:bg-cyan-700 text-white font-semibold text-xs transition cursor-pointer shrink-0">
                  Reply
                </button>
              </div>
            </div>

            <div className="bg-white rounded-2xl p-5 border border-gray-100 shadow-2xs space-y-3">
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <span className="px-2 py-0.5 rounded-md bg-gray-100 text-gray-700 font-bold text-[10px] uppercase">
                    Answered
                  </span>
                  <span className="text-xs font-bold text-gray-900">Does it include extra silicone ear-tips?</span>
                </div>
                <div className="pl-4 border-l-2 border-cyan-500 text-xs text-gray-600">
                  <p className="font-semibold text-cyan-800 mb-0.5">Seller Answer:</p>
                  "Yes, it comes with small, medium, and large size replacement tips inside the box."
                </div>
                <p className="text-[11px] text-gray-400">Answered 1 day ago</p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default function OrderReviewsPage() {
  return (
    <Suspense fallback={<div className="p-6 text-xs text-gray-500">Loading Orders & Reviews...</div>}>
      <OrderReviewsContent />
    </Suspense>
  );
}
