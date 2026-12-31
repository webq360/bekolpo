"use client";

import { useState } from "react";
import {
  Bell,
  Package,
  CreditCard,
  AlertCircle,
  CheckCircle2,
  Trash2,
  Clock,
  Filter,
} from "lucide-react";

interface NotificationItem {
  id: string;
  type: "order" | "finance" | "system" | "alert";
  title: string;
  description: string;
  time: string;
  read: boolean;
}

const mockNotifications: NotificationItem[] = [
  {
    id: "1",
    type: "order",
    title: "New Order Received! (#BK-94821)",
    description: "Customer Rafiqul Islam placed an order for 2 items totaling ৳ 1,450. Please dispatch promptly.",
    time: "10 mins ago",
    read: false,
  },
  {
    id: "2",
    type: "finance",
    title: "Weekly Payout Processed Successfully",
    description: "Your weekly earnings of ৳ 14,800 have been disbursed to your linked City Bank account.",
    time: "2 hours ago",
    read: false,
  },
  {
    id: "3",
    type: "system",
    title: "Product Verification Approved",
    description: "Your newly submitted product 'Premium Wireless Earbuds' has passed quality inspection and is live.",
    time: "Yesterday",
    read: true,
  },
  {
    id: "4",
    type: "alert",
    title: "Low Stock Alert: Men Casual Polo",
    description: "Only 2 units remaining in stock. Restock soon to prevent order cancellations.",
    time: "2 days ago",
    read: true,
  },
];

export default function NotificationsPage() {
  const [filter, setFilter] = useState<string>("all");
  const [notifications, setNotifications] = useState<NotificationItem[]>(mockNotifications);

  const handleMarkAllRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
  };

  const handleDelete = (id: string) => {
    setNotifications((prev) => prev.filter((n) => n.id !== id));
  };

  const filtered = notifications.filter((n) => {
    if (filter === "unread") return !n.read;
    if (filter === "orders") return n.type === "order";
    if (filter === "finance") return n.type === "finance";
    return true;
  });

  const getIcon = (type: NotificationItem["type"]) => {
    switch (type) {
      case "order":
        return <Package className="w-5 h-5 text-cyan-600" />;
      case "finance":
        return <CreditCard className="w-5 h-5 text-green-600" />;
      case "alert":
        return <AlertCircle className="w-5 h-5 text-amber-600" />;
      default:
        return <Bell className="w-5 h-5 text-purple-600" />;
    }
  };

  return (
    <div className="space-y-6">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-gray-900">Notifications</h2>
          <p className="text-xs text-gray-500">
            Stay updated with orders, payouts, stock alerts, and customer messages.
          </p>
        </div>

        <button
          onClick={handleMarkAllRead}
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-white border border-gray-200 text-xs font-semibold text-gray-700 hover:bg-gray-50 transition self-start sm:self-auto cursor-pointer"
        >
          <CheckCircle2 className="w-4 h-4 text-green-600" />
          <span>Mark all as read</span>
        </button>
      </div>

      {/* Filter Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1">
        {[
          { id: "all", label: "All" },
          { id: "unread", label: "Unread" },
          { id: "orders", label: "Orders" },
          { id: "finance", label: "Finance" },
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setFilter(tab.id)}
            className={`px-4 py-2 rounded-xl text-xs font-semibold transition cursor-pointer shrink-0 ${
              filter === tab.id
                ? "bg-cyan-600 text-white shadow-xs"
                : "bg-white text-gray-600 hover:bg-gray-100 border border-gray-200"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Notification List */}
      <div className="space-y-3">
        {filtered.length === 0 ? (
          <div className="bg-white rounded-3xl p-12 text-center border border-gray-100 shadow-2xs">
            <Bell className="w-12 h-12 text-gray-300 mx-auto mb-3" />
            <h4 className="text-sm font-bold text-gray-700">No notifications found</h4>
            <p className="text-xs text-gray-400 mt-1">You are all caught up with your updates.</p>
          </div>
        ) : (
          filtered.map((item) => (
            <div
              key={item.id}
              className={`p-4 sm:p-5 rounded-2xl border transition flex items-start gap-4 ${
                item.read
                  ? "bg-white border-gray-100"
                  : "bg-cyan-50/40 border-cyan-100"
              }`}
            >
              <div className="p-2.5 rounded-xl bg-gray-50 shrink-0">
                {getIcon(item.type)}
              </div>

              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between gap-2">
                  <h4 className="text-xs sm:text-sm font-bold text-gray-900 truncate">
                    {item.title}
                  </h4>
                  <span className="text-[11px] text-gray-400 shrink-0 flex items-center gap-1">
                    <Clock className="w-3 h-3" />
                    <span>{item.time}</span>
                  </span>
                </div>
                <p className="text-xs text-gray-600 mt-1 leading-relaxed">
                  {item.description}
                </p>
              </div>

              <button
                onClick={() => handleDelete(item.id)}
                className="p-1.5 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition shrink-0 cursor-pointer"
                title="Delete Notification"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
