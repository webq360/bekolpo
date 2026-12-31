"use client";

import { useState } from "react";
import { Box, Plus, Search, Filter, ArrowUpRight, CheckCircle2, AlertCircle, Package } from "lucide-react";

interface ShopProductItem {
  id: string;
  name: string;
  sku: string;
  category: string;
  localStock: number;
  warehouseStock: number;
  price: number;
  status: "In Stock" | "Low Stock" | "Out of Stock";
}

const mockShopProducts: ShopProductItem[] = [
  {
    id: "1",
    name: "Bluetooth Ergonomic Mouse",
    sku: "CS-MS-01",
    category: "Electronics",
    localStock: 45,
    warehouseStock: 74,
    price: 850,
    status: "In Stock",
  },
  {
    id: "2",
    name: "Fast Charging Type-C Braided Cable",
    sku: "CS-CB-09",
    category: "Electronics",
    localStock: 120,
    warehouseStock: 190,
    price: 250,
    status: "In Stock",
  },
  {
    id: "3",
    name: "Smart Fitness Tracker Band 7",
    sku: "CS-WB-03",
    category: "Gadgets",
    localStock: 8,
    warehouseStock: 38,
    price: 1890,
    status: "Low Stock",
  },
  {
    id: "4",
    name: "Cotton Casual Slim Fit Polo",
    sku: "CS-FS-10",
    category: "Fashion",
    localStock: 0,
    warehouseStock: 50,
    price: 950,
    status: "In Stock",
  },
];

export default function ManageShopProductPage() {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");

  const filtered = mockShopProducts.filter((p) => {
    const matchStatus = statusFilter === "all" ? true : p.status === statusFilter;
    const matchSearch =
      p.name.toLowerCase().includes(search.toLowerCase()) ||
      p.sku.toLowerCase().includes(search.toLowerCase());
    return matchStatus && matchSearch;
  });

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-gray-900">Manage Shop Products (Consignment Ready)</h2>
          <p className="text-xs text-gray-500">
            View products available in your shop ready for consignment and central warehouse transfer.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <div className="relative">
            <Search className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search product or SKU..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-9 pr-3 py-2 text-xs rounded-xl border border-gray-200 bg-white focus:outline-none focus:ring-2 focus:ring-cyan-500 w-52 sm:w-64"
            />
          </div>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-white p-5 rounded-3xl border border-gray-100 shadow-2xs">
          <span className="text-xs text-gray-400 font-semibold">Total Shop Items</span>
          <div className="text-2xl font-bold text-gray-900 mt-1">{mockShopProducts.length} Products</div>
          <p className="text-[11px] text-gray-500 mt-1">Listed under active catalog</p>
        </div>
        <div className="bg-white p-5 rounded-3xl border border-gray-100 shadow-2xs">
          <span className="text-xs text-gray-400 font-semibold">In Warehouse Hub</span>
          <div className="text-2xl font-bold text-[#009ac7] mt-1">352 Units</div>
          <p className="text-[11px] text-gray-500 mt-1">Ready for same-day delivery</p>
        </div>
        <div className="bg-white p-5 rounded-3xl border border-gray-100 shadow-2xs">
          <span className="text-xs text-gray-400 font-semibold">In Merchant Shop</span>
          <div className="text-2xl font-bold text-gray-700 mt-1">173 Units</div>
          <p className="text-[11px] text-gray-500 mt-1">Local inventory available</p>
        </div>
      </div>

      {/* Table */}
      <div className="bg-white rounded-3xl border border-gray-100 shadow-2xs overflow-hidden">
        <div className="p-4 border-b border-gray-100 flex items-center justify-between">
          <h3 className="text-sm font-bold text-gray-900">Products Inventory</h3>
          <span className="text-xs text-gray-400">Total {filtered.length} items</span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-gray-50/80 text-gray-500 font-semibold border-b border-gray-100">
              <tr>
                <th className="py-3.5 px-5">Product Name</th>
                <th className="py-3.5 px-3">Category</th>
                <th className="py-3.5 px-3">Price</th>
                <th className="py-3.5 px-3">Shop Stock</th>
                <th className="py-3.5 px-3">Warehouse Consigned</th>
                <th className="py-3.5 px-3">Status</th>
                <th className="py-3.5 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 text-gray-700">
              {filtered.map((item) => (
                <tr key={item.id} className="hover:bg-gray-50/60 transition">
                  <td className="py-3.5 px-5">
                    <div className="font-bold text-gray-900">{item.name}</div>
                    <div className="text-[10px] text-gray-400 font-mono">SKU: {item.sku}</div>
                  </td>
                  <td className="py-3.5 px-3 font-medium text-gray-600">{item.category}</td>
                  <td className="py-3.5 px-3 font-semibold text-gray-900">৳{item.price}</td>
                  <td className="py-3.5 px-3 font-semibold text-gray-700">{item.localStock} pcs</td>
                  <td className="py-3.5 px-3 font-bold text-[#009ac7]">{item.warehouseStock} pcs</td>
                  <td className="py-3.5 px-3">
                    <span
                      className={`px-2.5 py-0.5 rounded-full font-semibold text-[11px] ${
                        item.status === "In Stock"
                          ? "bg-green-50 text-green-700 border border-green-200"
                          : "bg-amber-50 text-amber-700 border border-amber-200"
                      }`}
                    >
                      {item.status}
                    </span>
                  </td>
                  <td className="py-3.5 px-4 text-right">
                    <button className="px-3 py-1.5 rounded-xl bg-cyan-50 hover:bg-cyan-100 text-[#009ac7] font-semibold text-xs transition cursor-pointer">
                      Send to Hub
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

