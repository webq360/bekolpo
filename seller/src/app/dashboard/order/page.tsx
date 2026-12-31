"use client";

import { useState } from "react";
import {
  ShoppingBag,
  Search,
  Filter,
  CheckCircle2,
  Clock,
  Truck,
  XCircle,
  Eye,
  Download,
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

export default function SellerOrdersPage() {
  const [statusFilter, setStatusFilter] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredOrders = mockOrders.filter((o) => {
    const matchesStatus = statusFilter === "all" ? true : o.status === statusFilter;
    const matchesSearch =
      o.orderNo.toLowerCase().includes(searchQuery.toLowerCase()) ||
      o.customer.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesStatus && matchesSearch;
  });

  return (
    <div className="space-y-6">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-gray-900">Orders Management</h2>
          <p className="text-xs text-gray-500">
            Fulfill pending customer orders, print invoice slips, and track shipments.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <div className="relative">
            <Search className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search order ID or customer..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-9 pr-3 py-2 text-xs rounded-xl border border-gray-200 bg-white focus:outline-none focus:ring-2 focus:ring-cyan-500 w-48 sm:w-60"
            />
          </div>
          <button className="p-2 rounded-xl border border-gray-200 bg-white hover:bg-gray-50 text-gray-600 transition" title="Export CSV">
            <Download className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Status Filter Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
        {[
          { id: "all", label: "All Orders", count: mockOrders.length },
          { id: "pending", label: "Pending", count: 0 },
          { id: "processing", label: "Processing", count: 1 },
          { id: "shipped", label: "Shipped", count: 1 },
          { id: "delivered", label: "Delivered", count: 1 },
        ].map((st) => (
          <button
            key={st.id}
            onClick={() => setStatusFilter(st.id)}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-medium transition cursor-pointer shrink-0 flex items-center gap-1.5 ${
              statusFilter === st.id
                ? "bg-gray-900 text-white"
                : "bg-white text-gray-600 hover:bg-gray-100 border border-gray-200"
            }`}
          >
            <span>{st.label}</span>
            <span
              className={`text-[10px] px-1.5 py-0.2 rounded-full ${
                statusFilter === st.id ? "bg-white/20 text-white" : "bg-gray-100 text-gray-600"
              }`}
            >
              {st.count}
            </span>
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
              {filteredOrders.length === 0 ? (
                <tr>
                  <td colSpan={8} className="py-8 text-center text-gray-400">
                    No orders found matching the filter criteria.
                  </td>
                </tr>
              ) : (
                filteredOrders.map((order) => (
                  <tr key={order.id} className="hover:bg-gray-50/60 transition">
                    <td className="py-3.5 px-4 font-bold text-cyan-700">
                      #{order.orderNo}
                    </td>
                    <td className="py-3.5 px-3 font-medium text-gray-900">
                      {order.customer}
                    </td>
                    <td className="py-3.5 px-3 text-gray-500">{order.date}</td>
                    <td className="py-3.5 px-3">{order.itemsCount} items</td>
                    <td className="py-3.5 px-3 font-semibold text-gray-900">
                      ৳{order.total.toLocaleString()}
                    </td>
                    <td className="py-3.5 px-3">
                      <span className="text-gray-600 font-medium">{order.payment}</span>
                    </td>
                    <td className="py-3.5 px-3">
                      {order.status === "pending" && (
                        <span className="px-2.5 py-0.5 rounded-full bg-amber-50 text-amber-700 border border-amber-200 font-semibold text-[11px]">
                          Pending
                        </span>
                      )}
                      {order.status === "processing" && (
                        <span className="px-2.5 py-0.5 rounded-full bg-blue-50 text-blue-700 border border-blue-200 font-semibold text-[11px]">
                          Processing
                        </span>
                      )}
                      {order.status === "shipped" && (
                        <span className="px-2.5 py-0.5 rounded-full bg-purple-50 text-purple-700 border border-purple-200 font-semibold text-[11px]">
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
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

