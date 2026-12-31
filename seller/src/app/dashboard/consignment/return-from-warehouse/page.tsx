"use client";

import { useState } from "react";
import { ArrowDownLeft, Plus, Search, RotateCcw, CheckCircle2, Clock, MapPin, AlertCircle } from "lucide-react";

interface ReturnTransferItem {
  id: string;
  requestId: string;
  productName: string;
  sku: string;
  quantity: number;
  fromWarehouse: string;
  requestDate: string;
  reason: string;
  status: "Requested" | "Approved" | "Returned to Shop";
}

const mockReturns: ReturnTransferItem[] = [
  {
    id: "1",
    requestId: "RET-WH-301",
    productName: "Cotton Casual Slim Fit Polo",
    sku: "CS-FS-10",
    quantity: 15,
    fromWarehouse: "Tejgaon Mega Fulfillment Hub",
    requestDate: "08 Oct 2026",
    reason: "Excess seasonal inventory recall",
    status: "Returned to Shop",
  },
  {
    id: "2",
    requestId: "RET-WH-308",
    productName: "Fast Charging Type-C Braided Cable",
    sku: "CS-CB-09",
    quantity: 30,
    fromWarehouse: "Tejgaon Mega Fulfillment Hub",
    requestDate: "Yesterday",
    reason: "Merchant outlet stock replenishment",
    status: "Approved",
  },
  {
    id: "3",
    requestId: "RET-WH-315",
    productName: "Bluetooth Ergonomic Mouse",
    sku: "CS-MS-01",
    quantity: 10,
    fromWarehouse: "Chattogram Regional Hub",
    requestDate: "Today",
    reason: "Packaging modification recall",
    status: "Requested",
  },
];

export default function ReturnFromWarehousePage() {
  const [showModal, setShowModal] = useState(false);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-gray-900">Return From Warehouse</h2>
          <p className="text-xs text-gray-500">
            Recall unsold or surplus consignment goods from Bekolpo central warehouses back to your local shop.
          </p>
        </div>

        <button
          onClick={() => setShowModal(true)}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#009ac7] hover:bg-[#0087af] text-white font-bold text-xs shadow-md shadow-cyan-600/20 transition cursor-pointer self-start sm:self-auto"
        >
          <RotateCcw className="w-4 h-4" />
          <span>Request Stock Recall</span>
        </button>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-white p-5 rounded-3xl border border-gray-100 shadow-2xs">
          <span className="text-xs text-gray-400 font-semibold">Pending Approvals</span>
          <div className="text-2xl font-bold text-amber-600 mt-1">1 Request</div>
          <p className="text-[11px] text-gray-500 mt-1">10 items pending hub manager review</p>
        </div>
        <div className="bg-white p-5 rounded-3xl border border-gray-100 shadow-2xs">
          <span className="text-xs text-gray-400 font-semibold">Approved for Dispatch</span>
          <div className="text-2xl font-bold text-[#009ac7] mt-1">30 Units</div>
          <p className="text-[11px] text-gray-500 mt-1">Being packaged at Tejgaon Hub</p>
        </div>
        <div className="bg-white p-5 rounded-3xl border border-gray-100 shadow-2xs">
          <span className="text-xs text-gray-400 font-semibold">Completed Recalls</span>
          <div className="text-2xl font-bold text-green-600 mt-1">15 Units</div>
          <p className="text-[11px] text-gray-500 mt-1">Safely received back in store</p>
        </div>
      </div>

      {/* Return Table */}
      <div className="bg-white rounded-3xl border border-gray-100 shadow-2xs overflow-hidden">
        <div className="p-4 border-b border-gray-100 flex items-center justify-between">
          <h3 className="text-sm font-bold text-gray-900">Recall Request Log</h3>
          <span className="text-xs text-gray-400">Total {mockReturns.length} requests</span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-gray-50/80 text-gray-500 font-semibold border-b border-gray-100">
              <tr>
                <th className="py-3.5 px-5">Request ID</th>
                <th className="py-3.5 px-3">Product Name</th>
                <th className="py-3.5 px-3">From Warehouse</th>
                <th className="py-3.5 px-3">Quantity</th>
                <th className="py-3.5 px-3">Reason</th>
                <th className="py-3.5 px-3">Status</th>
                <th className="py-3.5 px-4 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 text-gray-700">
              {mockReturns.map((r) => (
                <tr key={r.id} className="hover:bg-gray-50/60 transition">
                  <td className="py-3.5 px-5 font-bold text-[#009ac7]">#{r.requestId}</td>
                  <td className="py-3.5 px-3">
                    <div className="font-bold text-gray-900">{r.productName}</div>
                    <div className="text-[10px] text-gray-400 font-mono">SKU: {r.sku}</div>
                  </td>
                  <td className="py-3.5 px-3 text-gray-600">{r.fromWarehouse}</td>
                  <td className="py-3.5 px-3 font-semibold text-gray-900">{r.quantity} pcs</td>
                  <td className="py-3.5 px-3 text-gray-500 text-[11px]">{r.reason}</td>
                  <td className="py-3.5 px-3">
                    <span
                      className={`px-2.5 py-0.5 rounded-full font-semibold text-[11px] ${
                        r.status === "Returned to Shop"
                          ? "bg-green-50 text-green-700 border border-green-200"
                          : r.status === "Approved"
                          ? "bg-blue-50 text-blue-700 border border-blue-200"
                          : "bg-amber-50 text-amber-700 border border-amber-200"
                      }`}
                    >
                      {r.status}
                    </span>
                  </td>
                  <td className="py-3.5 px-4 text-right">
                    <button className="px-3 py-1.5 rounded-xl bg-gray-50 hover:bg-gray-100 text-gray-700 font-semibold text-xs transition cursor-pointer">
                      Track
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

