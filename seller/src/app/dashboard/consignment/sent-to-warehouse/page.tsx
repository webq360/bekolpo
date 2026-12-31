"use client";

import { useState } from "react";
import { Truck, Plus, Search, CheckCircle2, Clock, MapPin, ArrowRight } from "lucide-react";

interface ShipmentItem {
  id: string;
  trackingNo: string;
  warehouse: string;
  totalItems: number;
  date: string;
  status: "In Transit" | "Received at Hub" | "Pending Dispatch";
  remarks: string;
}

const mockShipments: ShipmentItem[] = [
  {
    id: "1",
    trackingNo: "WH-SEND-9041",
    warehouse: "Tejgaon Mega Fulfillment Hub",
    totalItems: 120,
    date: "10 Oct 2026",
    status: "Received at Hub",
    remarks: "Batch scanned and verified",
  },
  {
    id: "2",
    trackingNo: "WH-SEND-9048",
    warehouse: "Tejgaon Mega Fulfillment Hub",
    totalItems: 80,
    date: "Today, 10:15 AM",
    status: "In Transit",
    remarks: "Assigned to Bekolpo Courier Rider",
  },
  {
    id: "3",
    trackingNo: "WH-SEND-9052",
    warehouse: "Chattogram Regional Hub",
    totalItems: 50,
    date: "Yesterday",
    status: "Pending Dispatch",
    remarks: "Packaging complete, waiting for pickup",
  },
];

export default function SentToWarehousePage() {
  const [showModal, setShowModal] = useState(false);
  const [search, setSearch] = useState("");

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-gray-900">Sent to Warehouse</h2>
          <p className="text-xs text-gray-500">
            Create consignment shipments and track outbound stock sent to Bekolpo warehouse fulfillment hubs.
          </p>
        </div>

        <button
          onClick={() => setShowModal(true)}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-cyan-600 hover:bg-cyan-700 text-white font-bold text-xs shadow-md shadow-cyan-600/20 transition cursor-pointer self-start sm:self-auto"
        >
          <Plus className="w-4 h-4" />
          <span>New Warehouse Shipment</span>
        </button>
      </div>

      {/* Shipment Status Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-white p-5 rounded-3xl border border-gray-100 shadow-2xs">
          <span className="text-xs text-gray-400 font-semibold">Active In-Transit</span>
          <div className="text-2xl font-bold text-[#009ac7] mt-1">1 Consignment</div>
          <p className="text-[11px] text-gray-500 mt-1">80 items on the way to hub</p>
        </div>
        <div className="bg-white p-5 rounded-3xl border border-gray-100 shadow-2xs">
          <span className="text-xs text-gray-400 font-semibold">Received & Stocked</span>
          <div className="text-2xl font-bold text-green-600 mt-1">120 Units</div>
          <p className="text-[11px] text-gray-500 mt-1">Successfully added to live stock</p>
        </div>
        <div className="bg-white p-5 rounded-3xl border border-gray-100 shadow-2xs">
          <span className="text-xs text-gray-400 font-semibold">Pending Handoff</span>
          <div className="text-2xl font-bold text-amber-600 mt-1">50 Units</div>
          <p className="text-[11px] text-gray-500 mt-1">Awaiting rider pickup</p>
        </div>
      </div>

      {/* Shipments List */}
      <div className="bg-white rounded-3xl border border-gray-100 shadow-2xs overflow-hidden">
        <div className="p-4 border-b border-gray-100 flex items-center justify-between">
          <h3 className="text-sm font-bold text-gray-900">Consignment Dispatch History</h3>
          <span className="text-xs text-gray-400">Total {mockShipments.length} transfers</span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-gray-50/80 text-gray-500 font-semibold border-b border-gray-100">
              <tr>
                <th className="py-3.5 px-5">Shipment ID</th>
                <th className="py-3.5 px-3">Destination Warehouse</th>
                <th className="py-3.5 px-3">Dispatch Date</th>
                <th className="py-3.5 px-3">Quantity</th>
                <th className="py-3.5 px-3">Status</th>
                <th className="py-3.5 px-3">Remarks</th>
                <th className="py-3.5 px-4 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 text-gray-700">
              {mockShipments.map((s) => (
                <tr key={s.id} className="hover:bg-gray-50/60 transition">
                  <td className="py-3.5 px-5 font-bold text-[#009ac7]">#{s.trackingNo}</td>
                  <td className="py-3.5 px-3 font-medium text-gray-900 flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-gray-400 shrink-0" />
                    <span>{s.warehouse}</span>
                  </td>
                  <td className="py-3.5 px-3 text-gray-500">{s.date}</td>
                  <td className="py-3.5 px-3 font-semibold text-gray-900">{s.totalItems} pcs</td>
                  <td className="py-3.5 px-3">
                    <span
                      className={`px-2.5 py-0.5 rounded-full font-semibold text-[11px] ${
                        s.status === "Received at Hub"
                          ? "bg-green-50 text-green-700 border border-green-200"
                          : s.status === "In Transit"
                          ? "bg-blue-50 text-blue-700 border border-blue-200"
                          : "bg-amber-50 text-amber-700 border border-amber-200"
                      }`}
                    >
                      {s.status}
                    </span>
                  </td>
                  <td className="py-3.5 px-3 text-gray-500 text-[11px]">{s.remarks}</td>
                  <td className="py-3.5 px-4 text-right">
                    <button className="px-3 py-1.5 rounded-xl bg-gray-50 hover:bg-gray-100 text-gray-700 font-semibold text-xs transition cursor-pointer">
                      View Details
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

