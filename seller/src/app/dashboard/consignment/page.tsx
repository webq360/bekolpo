"use client";

import { Box, Plus, Search, Truck, CheckCircle2, AlertCircle } from "lucide-react";

const consignmentInventory = [
  { id: "1", product: "Bluetooth Ergonomic Mouse", sku: "CS-MS-01", consigned: 100, hubAvailable: 74, sold: 26, hub: "Tejgaon Mega Hub" },
  { id: "2", product: "Fast Charging Type-C Cable", sku: "CS-CB-09", consigned: 250, hubAvailable: 190, sold: 60, hub: "Tejgaon Mega Hub" },
  { id: "3", product: "Smart Fitness Tracker Band", sku: "CS-WB-03", consigned: 50, hubAvailable: 38, sold: 12, hub: "Chattogram Hub" },
];

export default function ConsignmentPage() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-gray-900">Consignment Stock (Fulfilled by Bekolpo)</h2>
          <p className="text-xs text-gray-500">
            Store products in Bekolpo fulfillment centers for instant same-day delivery to buyers.
          </p>
        </div>

        <button className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-cyan-600 hover:bg-cyan-700 text-white font-bold text-xs shadow-md shadow-cyan-600/20 transition cursor-pointer self-start sm:self-auto">
          <Plus className="w-4 h-4" />
          <span>Create Inbound Consignment</span>
        </button>
      </div>

      {/* Summary Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-white p-5 rounded-3xl border border-gray-100 shadow-2xs">
          <div className="text-xs text-gray-400 font-semibold mb-1">Total Consigned Units</div>
          <div className="text-2xl font-bold text-gray-900">400 Units</div>
          <p className="text-[11px] text-gray-500 mt-1">Across 2 central warehouse hubs</p>
        </div>

        <div className="bg-white p-5 rounded-3xl border border-gray-100 shadow-2xs">
          <div className="text-xs text-gray-400 font-semibold mb-1">Hub Available Stock</div>
          <div className="text-2xl font-bold text-green-600">302 Units</div>
          <p className="text-[11px] text-green-700 mt-1">Ready for immediate dispatch</p>
        </div>

        <div className="bg-white p-5 rounded-3xl border border-gray-100 shadow-2xs">
          <div className="text-xs text-gray-400 font-semibold mb-1">Fulfillment Speed</div>
          <div className="text-2xl font-bold text-cyan-600">4.2 Hours Avg.</div>
          <p className="text-[11px] text-cyan-700 mt-1">From checkout to courier handoff</p>
        </div>
      </div>

      {/* Consignment Stock Table */}
      <div className="bg-white rounded-3xl border border-gray-100 shadow-2xs overflow-hidden">
        <div className="p-5 border-b border-gray-100 flex items-center justify-between">
          <h3 className="text-sm font-bold text-gray-900">Consigned Inventory Status</h3>
          <span className="text-xs text-gray-400">Live sync with warehouse scanners</span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-gray-50/80 text-gray-500 font-semibold border-b border-gray-100">
              <tr>
                <th className="py-3.5 px-4">Item Name</th>
                <th className="py-3.5 px-3">SKU</th>
                <th className="py-3.5 px-3">Hub Location</th>
                <th className="py-3.5 px-3">Consigned</th>
                <th className="py-3.5 px-3">Available</th>
                <th className="py-3.5 px-3">Sold</th>
                <th className="py-3.5 px-4 text-right">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 text-gray-700">
              {consignmentInventory.map((item) => (
                <tr key={item.id} className="hover:bg-gray-50/50 transition">
                  <td className="py-3.5 px-4 font-semibold text-gray-900">{item.product}</td>
                  <td className="py-3.5 px-3 font-mono text-[11px] text-gray-500">{item.sku}</td>
                  <td className="py-3.5 px-3 text-gray-600">{item.hub}</td>
                  <td className="py-3.5 px-3 font-semibold text-gray-800">{item.consigned}</td>
                  <td className="py-3.5 px-3 font-bold text-green-600">{item.hubAvailable}</td>
                  <td className="py-3.5 px-3 text-cyan-700 font-semibold">{item.sold}</td>
                  <td className="py-3.5 px-4 text-right">
                    <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-green-50 text-green-700 text-[11px] font-semibold border border-green-200">
                      In Stock
                    </span>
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
