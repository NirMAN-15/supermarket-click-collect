"use client";

import { useState } from "react";
import { Search, SlidersHorizontal, X } from "lucide-react";
import Navbar from "@/components/Navbar";
import ProductCard from "@/components/ProductCard";
import Footer from "@/components/Footer";

const allProducts = [
  { id: "1", name: "Organic Bananas", price: 2.49, compareAt: 3.29, image: "/images/products/bananas.jpg", unit: "bunch", stock: 150, isFresh: true, category: "Fresh Fruits" },
  { id: "2", name: "Strawberries", price: 4.99, compareAt: null, image: "/images/products/strawberries.jpg", unit: "punnet", stock: 80, isFresh: true, category: "Fresh Fruits" },
  { id: "3", name: "Avocados", price: 5.49, compareAt: null, image: "/images/products/avocados.jpg", unit: "pack", stock: 60, isFresh: true, category: "Fresh Fruits" },
  { id: "4", name: "Honeycrisp Apples", price: 3.99, compareAt: null, image: "/images/products/apples.jpg", unit: "kg", stock: 120, isFresh: true, category: "Fresh Fruits" },
  { id: "5", name: "Baby Spinach", price: 2.99, compareAt: null, image: "/images/products/spinach.jpg", unit: "bag", stock: 90, isFresh: true, category: "Vegetables" },
  { id: "6", name: "Cherry Tomatoes", price: 3.49, compareAt: null, image: "/images/products/tomatoes.jpg", unit: "punnet", stock: 110, isFresh: true, category: "Vegetables" },
  { id: "7", name: "Broccoli", price: 1.99, compareAt: null, image: "/images/products/broccoli.jpg", unit: "piece", stock: 75, isFresh: true, category: "Vegetables" },
  { id: "8", name: "Whole Milk", price: 3.29, compareAt: null, image: "/images/products/milk.jpg", unit: "bottle", stock: 200, isFresh: false, category: "Dairy & Eggs" },
  { id: "9", name: "Free-Range Eggs", price: 5.99, compareAt: null, image: "/images/products/eggs.jpg", unit: "dozen", stock: 150, isFresh: false, category: "Dairy & Eggs" },
  { id: "10", name: "Greek Yogurt", price: 4.49, compareAt: null, image: "/images/products/yogurt.jpg", unit: "tub", stock: 85, isFresh: false, category: "Dairy & Eggs" },
  { id: "11", name: "Sourdough Loaf", price: 5.99, compareAt: 7.49, image: "/images/products/sourdough.jpg", unit: "loaf", stock: 40, isFresh: true, category: "Bakery" },
  { id: "12", name: "Croissants", price: 4.49, compareAt: null, image: "/images/products/croissants.jpg", unit: "pack", stock: 55, isFresh: true, category: "Bakery" },
  { id: "13", name: "Chocolate Muffins", price: 3.99, compareAt: null, image: "/images/products/muffins.jpg", unit: "pack", stock: 65, isFresh: false, category: "Bakery" },
  { id: "14", name: "Orange Juice", price: 4.99, compareAt: null, image: "/images/products/orange-juice.jpg", unit: "bottle", stock: 100, isFresh: false, category: "Beverages" },
  { id: "15", name: "Sparkling Water", price: 3.99, compareAt: null, image: "/images/products/sparkling-water.jpg", unit: "pack", stock: 130, isFresh: false, category: "Beverages" },
  { id: "16", name: "Organic Green Tea", price: 3.49, compareAt: null, image: "/images/products/green-tea.jpg", unit: "box", stock: 95, isFresh: false, category: "Beverages" },
  { id: "17", name: "Mixed Nuts", price: 6.99, compareAt: null, image: "/images/products/mixed-nuts.jpg", unit: "bag", stock: 70, isFresh: false, category: "Snacks" },
  { id: "18", name: "Dark Chocolate Bar", price: 3.49, compareAt: 4.29, image: "/images/products/chocolate.jpg", unit: "bar", stock: 110, isFresh: false, category: "Snacks" },
  { id: "19", name: "Rice Crackers", price: 2.99, compareAt: null, image: "/images/products/rice-crackers.jpg", unit: "pack", stock: 85, isFresh: false, category: "Snacks" },
];

const categories = ["All", "Fresh Fruits", "Vegetables", "Dairy & Eggs", "Bakery", "Beverages", "Snacks"];

export default function ProductsPage() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState("name");

  const filtered = allProducts
    .filter((p) => {
      const matchesCategory = activeCategory === "All" || p.category === activeCategory;
      const matchesSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    })
    .sort((a, b) => {
      if (sortBy === "price-low") return a.price - b.price;
      if (sortBy === "price-high") return b.price - a.price;
      return a.name.localeCompare(b.name);
    });

  return (
    <div className="min-h-screen">
      <Navbar />

      <div className="mx-auto max-w-7xl px-4 py-8 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="font-display text-3xl font-bold text-gray-900 md:text-4xl">
            {activeCategory === "All" ? "All Products" : activeCategory}
          </h1>
          <p className="mt-2 text-gray-500">
            {filtered.length} product{filtered.length !== 1 ? "s" : ""} available
          </p>
        </div>

        {/* Filters bar */}
        <div className="mb-8 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          {/* Search */}
          <div className="relative lg:w-80">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="Search products..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="input-field pl-10"
            />
            {searchQuery && (
              <button onClick={() => setSearchQuery("")} className="absolute right-3 top-1/2 -translate-y-1/2">
                <X className="h-4 w-4 text-gray-400 hover:text-gray-600" />
              </button>
            )}
          </div>

          {/* Sort */}
          <div className="flex items-center gap-3">
            <SlidersHorizontal className="h-4 w-4 text-gray-400" />
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="rounded-xl border border-gray-200 bg-white px-4 py-2.5 text-sm focus:border-forest-400 focus:outline-none focus:ring-2 focus:ring-forest-400/20"
            >
              <option value="name">Sort by Name</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
            </select>
          </div>
        </div>

        <div className="flex gap-8">
          {/* Category sidebar */}
          <aside className="hidden w-56 flex-shrink-0 lg:block">
            <h3 className="mb-3 text-sm font-semibold text-gray-900">Categories</h3>
            <div className="space-y-1">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`w-full rounded-xl px-4 py-2.5 text-left text-sm font-medium transition-all ${
                    activeCategory === cat
                      ? "bg-forest-600 text-white shadow-sm"
                      : "text-gray-600 hover:bg-gray-50"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </aside>

          {/* Product grid */}
          <div className="flex-1">
            {/* Mobile category pills */}
            <div className="mb-6 flex gap-2 overflow-x-auto pb-2 lg:hidden">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`whitespace-nowrap rounded-full px-4 py-2 text-sm font-medium transition-all ${
                    activeCategory === cat
                      ? "bg-forest-600 text-white"
                      : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            {filtered.length > 0 ? (
              <div className="grid grid-cols-2 gap-4 md:grid-cols-3 xl:grid-cols-4">
                {filtered.map((product, i) => (
                  <ProductCard key={product.id} {...product} index={i} />
                ))}
              </div>
            ) : (
              <div className="flex flex-col items-center py-20 text-center">
                <div className="rounded-2xl bg-gray-50 p-6">
                  <Search className="h-12 w-12 text-gray-300" />
                </div>
                <h3 className="mt-4 text-lg font-semibold text-gray-900">No products found</h3>
                <p className="mt-1 text-sm text-gray-400">Try adjusting your search or category filter</p>
                <button
                  onClick={() => { setSearchQuery(""); setActiveCategory("All"); }}
                  className="btn-secondary mt-6"
                >
                  Clear Filters
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
