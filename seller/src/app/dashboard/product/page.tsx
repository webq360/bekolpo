"use client";

import { useState } from "react";
import Image from "next/image";
import {
  Plus,
  Search,
  Filter,
  Package,
  Edit,
  Trash2,
  Eye,
  CheckCircle,
  AlertTriangle,
  ArrowUpDown,
} from "lucide-react";

interface ProductItem {
  id: string;
  name: string;
  sku: string;
  category: string;
  price: number;
  stock: number;
  status: "active" | "inactive" | "out_of_stock";
  image: string;
}

const initialProducts: ProductItem[] = [
  {
    id: "1",
    name: "Wireless Noise-Cancelling Headphones",
    sku: "BK-EL-0091",
    category: "Electronics",
    price: 3490,
    stock: 42,
    status: "active",
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=200&auto=format&fit=crop&q=80",
  },
  {
    id: "2",
    name: "Cotton Casual Men Slim Fit Shirt",
    sku: "BK-FS-1044",
    category: "Fashion",
    price: 1150,
    stock: 18,
    status: "active",
    image: "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=200&auto=format&fit=crop&q=80",
  },
  {
    id: "3",
    name: "Ergonomic Mechanical Gaming Keyboard",
    sku: "BK-EL-0082",
    category: "Computers",
    price: 4200,
    stock: 0,
    status: "out_of_stock",
    image: "https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=200&auto=format&fit=crop&q=80",
  },
];

export default function ProductManagementPage() {
  const [products, setProducts] = useState<ProductItem[]>(initialProducts);
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");

  const filtered = products.filter((p) => {
    const matchSearch =
      p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      p.sku.toLowerCase().includes(searchTerm.toLowerCase());
    const matchStatus =
      statusFilter === "all" ? true : p.status === statusFilter;
    return matchSearch && matchStatus;
  });

  return (
    <div className="space-y-6">
      {/* Top Banner & Stats */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-gray-900">Product Management</h2>
          <p className="text-xs text-gray-500">
            Create, edit, organize inventory, and track stock levels in real time.
          </p>
        </div>

        <button className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-cyan-600 hover:bg-cyan-700 text-white text-xs font-bold shadow-md shadow-cyan-600/20 transition cursor-pointer self-start sm:self-auto">
          <Plus className="w-4 h-4" />
          <span>Add New Product</span>
        </button>
      </div>

      {/* Mini Stats Summary */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4">
        <div className="bg-white p-4 rounded-2xl border border-gray-100 shadow-2xs">
          <div className="text-xs text-gray-400 font-medium">Total Items</div>
          <div className="text-xl font-bold text-gray-900 mt-1">{products.length}</div>
        </div>
        <div className="bg-white p-4 rounded-2xl border border-gray-100 shadow-2xs">
          <div className="text-xs text-green-600 font-medium">In Stock</div>
          <div className="text-xl font-bold text-gray-900 mt-1">
            {products.filter((p) => p.stock > 0).length}
          </div>
        </div>
        <div className="bg-white p-4 rounded-2xl border border-gray-100 shadow-2xs">
          <div className="text-xs text-amber-600 font-medium">Low Stock (&lt; 20)</div>
          <div className="text-xl font-bold text-gray-900 mt-1">1</div>
        </div>
        <div className="bg-white p-4 rounded-2xl border border-gray-100 shadow-2xs">
          <div className="text-xs text-red-600 font-medium">Out of Stock</div>
          <div className="text-xl font-bold text-gray-900 mt-1">
            {products.filter((p) => p.stock === 0).length}
          </div>
        </div>
      </div>

      {/* Search & Filter Bar */}
      <div className="bg-white rounded-2xl p-4 border border-gray-100 shadow-2xs flex flex-col sm:flex-row gap-3 items-center justify-between">
        <div className="relative w-full sm:w-80">
          <Search className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search by title or SKU..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 rounded-xl bg-gray-50 border border-gray-200 text-xs focus:outline-none focus:border-cyan-500 focus:bg-white transition"
          />
        </div>

        <div className="flex items-center gap-2 w-full sm:w-auto">
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="px-3 py-2 rounded-xl bg-gray-50 border border-gray-200 text-xs font-medium text-gray-700 focus:outline-none focus:border-cyan-500 transition cursor-pointer"
          >
            <option value="all">All Status</option>
            <option value="active">Active</option>
            <option value="out_of_stock">Out of Stock</option>
            <option value="inactive">Inactive</option>
          </select>
        </div>
      </div>

      {/* Product Table */}
      <div className="bg-white rounded-3xl border border-gray-100 shadow-2xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-gray-50/80 text-gray-500 font-semibold border-b border-gray-100">
              <tr>
                <th className="py-3.5 px-4">Product</th>
                <th className="py-3.5 px-3">SKU</th>
                <th className="py-3.5 px-3">Category</th>
                <th className="py-3.5 px-3">Price</th>
                <th className="py-3.5 px-3">Stock</th>
                <th className="py-3.5 px-3">Status</th>
                <th className="py-3.5 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 text-gray-700">
              {filtered.map((product) => (
                <tr key={product.id} className="hover:bg-gray-50/60 transition">
                  <td className="py-3.5 px-4">
                    <div className="flex items-center gap-3">
                      <div className="relative w-11 h-11 rounded-xl overflow-hidden bg-gray-100 shrink-0 border border-gray-200/70">
                        <Image
                          src={product.image}
                          alt={product.name}
                          fill
                          className="object-cover"
                        />
                      </div>
                      <div className="font-semibold text-gray-900 truncate max-w-xs">
                        {product.name}
                      </div>
                    </div>
                  </td>
                  <td className="py-3.5 px-3 font-mono text-[11px] text-gray-500">
                    {product.sku}
                  </td>
                  <td className="py-3.5 px-3 text-gray-600">
                    {product.category}
                  </td>
                  <td className="py-3.5 px-3 font-bold text-gray-900">
                    ৳ {product.price.toLocaleString()}
                  </td>
                  <td className="py-3.5 px-3">
                    <span
                      className={`font-semibold ${
                        product.stock === 0
                          ? "text-red-600"
                          : product.stock < 20
                          ? "text-amber-600"
                          : "text-gray-800"
                      }`}
                    >
                      {product.stock} units
                    </span>
                  </td>
                  <td className="py-3.5 px-3">
                    {product.status === "active" ? (
                      <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-green-50 text-green-700 text-[11px] font-semibold border border-green-200">
                        <span className="w-1.5 h-1.5 rounded-full bg-green-500" />
                        Active
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-red-50 text-red-700 text-[11px] font-semibold border border-red-200">
                        <span className="w-1.5 h-1.5 rounded-full bg-red-500" />
                        Out of Stock
                      </span>
                    )}
                  </td>
                  <td className="py-3.5 px-4 text-right">
                    <div className="inline-flex items-center gap-1.5">
                      <button
                        title="Edit Product"
                        className="p-1.5 hover:bg-gray-100 rounded-lg text-gray-500 hover:text-cyan-700 transition cursor-pointer"
                      >
                        <Edit className="w-3.5 h-3.5" />
                      </button>
                      <button
                        title="Preview"
                        className="p-1.5 hover:bg-gray-100 rounded-lg text-gray-500 hover:text-cyan-700 transition cursor-pointer"
                      >
                        <Eye className="w-3.5 h-3.5" />
                      </button>
                      <button
                        title="Delete"
                        className="p-1.5 hover:bg-red-50 rounded-lg text-gray-400 hover:text-red-600 transition cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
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
