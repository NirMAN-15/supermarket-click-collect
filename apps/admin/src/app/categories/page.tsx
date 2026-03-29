"use client";

import AdminShell from "@/components/AdminShell";
import { Plus, Edit, Trash2 } from "lucide-react";

const categories = [
  { id: "1", name: "Fresh Fruits", slug: "fruits", productCount: 4, emoji: "🍎" },
  { id: "2", name: "Vegetables", slug: "vegetables", productCount: 3, emoji: "🥦" },
  { id: "3", name: "Dairy & Eggs", slug: "dairy", productCount: 3, emoji: "🥛" },
  { id: "4", name: "Bakery", slug: "bakery", productCount: 3, emoji: "🍞" },
  { id: "5", name: "Beverages", slug: "beverages", productCount: 3, emoji: "🧃" },
  { id: "6", name: "Snacks", slug: "snacks", productCount: 3, emoji: "🍫" },
];

export default function CategoriesPage() {
  return (
    <AdminShell>
      <div className="flex items-center justify-between mb-6">
        <div>
          <p className="text-sm text-gray-500">{categories.length} categories</p>
        </div>
        <button className="btn-admin">
          <Plus className="h-4 w-4" /> Add Category
        </button>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {categories.map((cat) => (
          <div key={cat.id} className="card-admin p-6 flex items-center justify-between group">
            <div className="flex items-center gap-4">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gray-50 text-3xl transition-transform group-hover:scale-110">
                {cat.emoji}
              </div>
              <div>
                <h3 className="font-semibold text-gray-900">{cat.name}</h3>
                <p className="text-xs text-gray-400">{cat.productCount} products · /{cat.slug}</p>
              </div>
            </div>
            <div className="flex items-center gap-1 opacity-0 transition-opacity group-hover:opacity-100">
              <button className="rounded-lg p-2 text-gray-400 hover:bg-blue-50 hover:text-blue-600 transition-colors">
                <Edit className="h-4 w-4" />
              </button>
              <button className="rounded-lg p-2 text-gray-400 hover:bg-red-50 hover:text-red-500 transition-colors">
                <Trash2 className="h-4 w-4" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </AdminShell>
  );
}
