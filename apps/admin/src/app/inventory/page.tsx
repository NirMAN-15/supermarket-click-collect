"use client";

import { useState } from "react";
import AdminShell from "@/components/AdminShell";
import { Search, Plus, Edit, Trash2, Package, AlertTriangle } from "lucide-react";

const products = [
  { id: "1", sku: "FRT-001", name: "Organic Bananas", category: "Fresh Fruits", price: 2.49, stock: 150, minStock: 5, unit: "bunch", isFresh: true },
  { id: "2", sku: "FRT-002", name: "Strawberries", category: "Fresh Fruits", price: 4.99, stock: 80, minStock: 5, unit: "punnet", isFresh: true },
  { id: "3", sku: "FRT-003", name: "Avocados", category: "Fresh Fruits", price: 5.49, stock: 3, minStock: 5, unit: "pack", isFresh: true },
  { id: "4", sku: "VEG-001", name: "Baby Spinach", category: "Vegetables", price: 2.99, stock: 90, minStock: 5, unit: "bag", isFresh: true },
  { id: "5", sku: "VEG-002", name: "Cherry Tomatoes", category: "Vegetables", price: 3.49, stock: 2, minStock: 5, unit: "punnet", isFresh: true },
  { id: "6", sku: "DAI-001", name: "Whole Milk", category: "Dairy & Eggs", price: 3.29, stock: 200, minStock: 5, unit: "bottle", isFresh: false },
  { id: "7", sku: "DAI-002", name: "Free-Range Eggs", category: "Dairy & Eggs", price: 5.99, stock: 150, minStock: 5, unit: "dozen", isFresh: false },
  { id: "8", sku: "BAK-001", name: "Sourdough Loaf", category: "Bakery", price: 5.99, stock: 4, minStock: 5, unit: "loaf", isFresh: true },
  { id: "9", sku: "BEV-001", name: "Orange Juice", category: "Beverages", price: 4.99, stock: 100, minStock: 5, unit: "bottle", isFresh: false },
  { id: "10", sku: "SNK-001", name: "Mixed Nuts", category: "Snacks", price: 6.99, stock: 70, minStock: 5, unit: "bag", isFresh: false },
];

export default function InventoryPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [filterCategory, setFilterCategory] = useState("All");

  const filtered = products.filter((p) => {
    const matchesSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase()) || p.sku.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCat = filterCategory === "All" || p.category === filterCategory;
    return matchesSearch && matchesCat;
  });

  const lowStockCount = products.filter((p) => p.stock <= p.minStock).length;
  const categories = ["All", ...Array.from(new Set(products.map((p) => p.category)))];

  return (
    <AdminShell>
      {/* Summary bar */}
      <div className="mb-6 flex flex-wrap items-center gap-4">
        <div className="stat-card flex items-center gap-3 !p-4">
          <div className="rounded-xl bg-blue-50 p-2">
            <Package className="h-5 w-5 text-blue-600" />
          </div>
          <div>
            <p className="text-xl font-bold text-gray-900">{products.length}</p>
            <p className="text-xs text-gray-400">Total Products</p>
          </div>
        </div>

        <div className="stat-card flex items-center gap-3 !p-4">
          <div className="rounded-xl bg-red-50 p-2">
            <AlertTriangle className="h-5 w-5 text-red-500" />
          </div>
          <div>
            <p className="text-xl font-bold text-red-500">{lowStockCount}</p>
            <p className="text-xs text-gray-400">Low Stock</p>
          </div>
        </div>

        <div className="ml-auto">
          <button className="btn-admin">
            <Plus className="h-4 w-4" /> Add Product
          </button>
        </div>
      </div>

      {/* Filters */}
      <div className="mb-6 flex flex-col gap-4 md:flex-row md:items-center">
        <div className="relative md:w-72">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            placeholder="Search by name or SKU..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="input-admin pl-10"
          />
        </div>

        <select
          value={filterCategory}
          onChange={(e) => setFilterCategory(e.target.value)}
          className="input-admin md:w-48"
        >
          {categories.map((cat) => (
            <option key={cat} value={cat}>{cat}</option>
          ))}
        </select>
      </div>

      {/* Products table */}
      <div className="card-admin">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr>
                <th className="table-header px-6 py-3">SKU</th>
                <th className="table-header px-6 py-3">Product</th>
                <th className="table-header px-6 py-3">Category</th>
                <th className="table-header px-6 py-3">Price</th>
                <th className="table-header px-6 py-3">Stock</th>
                <th className="table-header px-6 py-3">Status</th>
                <th className="table-header px-6 py-3">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((product) => {
                const isLowStock = product.stock <= product.minStock;
                return (
                  <tr key={product.id} className="hover:bg-gray-50/50 transition-colors">
                    <td className="table-cell font-mono text-xs font-semibold text-gray-500">{product.sku}</td>
                    <td className="table-cell">
                      <div className="flex items-center gap-3">
                        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gray-100 text-lg">
                          {product.category === "Fresh Fruits" ? "🍎" : product.category === "Vegetables" ? "🥦" : product.category === "Dairy & Eggs" ? "🥛" : product.category === "Bakery" ? "🍞" : product.category === "Beverages" ? "🧃" : "🛒"}
                        </div>
                        <div>
                          <p className="font-medium text-gray-900">{product.name}</p>
                          <p className="text-xs text-gray-400">per {product.unit}</p>
                        </div>
                      </div>
                    </td>
                    <td className="table-cell text-gray-500 text-xs">{product.category}</td>
                    <td className="table-cell font-semibold text-gray-900">${product.price.toFixed(2)}</td>
                    <td className="table-cell">
                      <span className={`font-semibold ${isLowStock ? "text-red-500" : "text-gray-900"}`}>
                        {product.stock}
                      </span>
                    </td>
                    <td className="table-cell">
                      {isLowStock ? (
                        <span className="status-badge bg-red-100 text-red-700">Low Stock</span>
                      ) : product.isFresh ? (
                        <span className="status-badge bg-green-100 text-green-700">Fresh</span>
                      ) : (
                        <span className="status-badge bg-gray-100 text-gray-600">In Stock</span>
                      )}
                    </td>
                    <td className="table-cell">
                      <div className="flex items-center gap-1">
                        <button className="rounded-lg p-1.5 text-gray-400 hover:bg-blue-50 hover:text-blue-600 transition-colors">
                          <Edit className="h-4 w-4" />
                        </button>
                        <button className="rounded-lg p-1.5 text-gray-400 hover:bg-red-50 hover:text-red-500 transition-colors">
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </AdminShell>
  );
}
