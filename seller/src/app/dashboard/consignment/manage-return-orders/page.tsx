"use client";

import { useState } from "react";
import { RotateCcw, Search, CheckCircle2, XCircle, AlertTriangle, Eye, Package, User } from "lucide-react";

interface ReturnOrderItem {
  id: string;
  returnOrderNo: string;
  originalOrderNo: string;
  customerName: string;
  productName: string;
  amount: number;
  returnReason: string;
  qcStatus: "Passed QC" | "Failed QC" | "Pending Inspection";
  hubLocation: string;
  returnDate: string;
}

const mockReturnOrders: ReturnOrderItem[] = [
  {
    id: "1",
    returnOrderNo: "RTO-8891",
    originalOrderNo: "BK-94801",
    customerName: "Farzana Yasmin",
    productName: "Cotton Casual Slim Fit Polo - M",
    amount: 950,
    returnReason: "Wrong size delivered by customer choice",
    qcStatus: "Passed QC",
    hubLocation: "Tejgaon Mega Hub",
    returnDate: "11 Oct 2026",
  },
  {
    id: "2",
    returnOrderNo: "RTO-8895",
    originalOrderNo: "BK-94788",
    customerName: "Sajid Hasan",
    productName: "Fast Charging Type-C Braided Cable",
    amount: 250,
    returnReason: "Customer unreachable during delivery (RTO)",
    qcStatus: "Passed QC",
    hubLocation: "Tejgaon Mega Hub",
    returnDate: "Yesterday",
  },
  {
    id: "3",
    returnOrderNo: "RTO-8902",
    originalOrderNo: "BK-94750",
    customerName: "Imran Hossain",
    productName: "Bluetooth Ergonomic Mouse",
    amount: 850,
    returnReason: "Reported package dent during transit",
    qcStatus: "Pending Inspection",
    hubLocation: "Chattogram Hub",
    returnDate: "Today",
  },
];

export default function ManageReturnOrdersPage() {
  const [filterQc, setFilterQc] = useState<string>("all");
  const [search, setSearch] = useState("");

  const filtered = mockReturnOrders.filter((r) => {
    const matchQc = filterQc === "all" ? true : r.qcStatus === filterQc;
    const matchSearch =
      r.returnOrderNo.toLowerCase().includes(search.toLowerCase()) ||
      r.originalOrderNo.toLowerCase().includes(search.toLowerCase()) ||
      r.customerName.toLowerCase().includes(search.toLowerCase()) ||
      r.productName.toLowerCase().includes(search.toLowerCase());
    return matchQc && matchSearch;
  });

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-gray-900">Manage Return Orders (Consignment Returns)</h2>
          <p className="text-xs text-gray-500">
            Track customer returns, courier undelivered parcels (RTO), and quality inspection (QC) at warehouse hubs.
          </p>
        </div>

        <div className="relative">
          <Search className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search return ID, order, or customer..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-9 pr-3 py-2 text-xs rounded-xl border border-gray-200 bg-white focus:outline-none focus:ring-2 focus:ring-cyan-500 w-52 sm:w-68"
          />
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-white p-5 rounded-3xl border border-gray-100 shadow-2xs">
          <span className="text-xs text-gray-400 font-semibold">Total Customer Returns</span>
          <div className="text-2xl font-bold text-gray-900 mt-1">{mockReturnOrders.length} Parcels</div>
          <p className="text-[11px] text-gray-500 mt-1">Processed across central hubs</p>
        </div>
        <div className="bg-white p-5 rounded-3xl border border-gray-100 shadow-2xs">
          <span className="text-xs text-gray-400 font-semibold">QC Passed (Restocked)</span>
          <div className="text-2xl font-bold text-green-600 mt-1">2 Units</div>
          <p className="text-[11px] text-gray-500 mt-1">Auto-added back to live stock</p>
        </div>
        <div className="bg-white p-5 rounded-3xl border border-gray-100 shadow-2xs">
          <span className="text-xs text-gray-400 font-semibold">Under Inspection</span>
          <div className="text-2xl font-bold text-amber-600 mt-1">1 Unit</div>
          <p className="text-[11px] text-gray-500 mt-1">Physical check in progress</p>
        </div>
      </div>

      {/* QC Filters */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
        {[
          { id: "all", label: "All Returns" },
          { id: "Passed QC", label: "Passed QC (Restocked)" },
          { id: "Pending Inspection", label: "Pending Inspection" },
          { id: "Failed QC", label: "Failed QC (Damaged)" },
        ].map((f) => (
          <button
            key={f.id}
            onClick={() => setFilterQc(f.id)}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-medium transition cursor-pointer shrink-0 ${
              filterQc === f.id
                ? "bg-gray-900 text-white"
                : "bg-white text-gray-600 hover:bg-gray-100 border border-gray-200"
            }`}
          >
            {f.label}
          </button>
        ))}
      </div>

      {/* Return Orders Table */}
      <div className="bg-white rounded-3xl border border-gray-100 shadow-2xs overflow-hidden">
        <div className="p-4 border-b border-gray-100 flex items-center justify-between">
          <h3 className="text-sm font-bold text-gray-900">Return Parcels Log</h3>
          <span className="text-xs text-gray-400">Total {filtered.length} records</span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-gray-50/80 text-gray-500 font-semibold border-b border-gray-100">
              <tr>
                <th className="py-3.5 px-5">Return ID</th>
                <th className="py-3.5 px-3">Orig. Order</th>
                <th className="py-3.5 px-3">Customer</th>
                <th className="py-3.5 px-3">Product Name</th>
                <th className="py-3.5 px-3">Amount</th>
                <th className="py-3.5 px-3">QC Status</th>
                <th className="py-3.5 px-3">Hub Location</th>
                <th className="py-3.5 px-4 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 text-gray-700">
              {filtered.map((item) => (
                <tr key={item.id} className="hover:bg-gray-50/60 transition">
                  <td className="py-3.5 px-5 font-bold text-cyan-700">#{item.returnOrderNo}</td>
                  <td className="py-3.5 px-3 text-gray-500">#{item.originalOrderNo}</td>
                  <td className="py-3.5 px-3 font-medium text-gray-900">{item.customerName}</td>
                  <td className="py-3.5 px-3">
                    <div className="font-semibold text-gray-900">{item.productName}</div>
                    <div className="text-[10px] text-gray-400">{item.returnReason}</div>
                  </td>
                  <td className="py-3.5 px-3 font-semibold text-gray-900">৳{item.amount}</td>
                  <td className="py-3.5 px-3">
                    <span
                      className={`px-2.5 py-0.5 rounded-full font-semibold text-[11px] ${
                        item.qcStatus === "Passed QC"
                          ? "bg-green-50 text-green-700 border border-green-200"
                          : item.qcStatus === "Pending Inspection"
                          ? "bg-amber-50 text-amber-700 border border-amber-200"
                          : "bg-red-50 text-red-700 border border-red-200"
                      }`}
                    >
                      {item.qcStatus}
                    </span>
                  </td>
                  <td className="py-3.5 px-3 text-gray-500">{item.hubLocation}</td>
                  <td className="py-3.5 px-4 text-right">
                    <button className="px-3 py-1.5 rounded-xl bg-gray-50 hover:bg-gray-100 text-gray-700 font-semibold text-xs transition cursor-pointer">
                      Inspect
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

