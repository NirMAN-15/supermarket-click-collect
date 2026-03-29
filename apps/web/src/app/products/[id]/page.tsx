"use client";

import { useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import { ShoppingCart, Minus, Plus, ArrowLeft, Star, AlertTriangle, ChevronRight } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { useCartStore } from "@/store/cart";

// Mock product data — will be replaced with DB query
const productMap: Record<string, any> = {
  "1":  { id: "1",  name: "Organic Bananas", price: 2.49, compareAt: 3.29, description: "Bundle of 6 perfectly ripe organic bananas. Sourced from sustainable farms with fair-trade certification. Rich in potassium and natural energy.", unit: "bunch", stock: 150, isFresh: true, category: "Fresh Fruits", allergens: [], nutrition: { calories: 105, protein: "1.3g", carbs: "27g", fiber: "3.1g" } },
  "2":  { id: "2",  name: "Strawberries", price: 4.99, description: "Fresh hand-picked strawberries, 500g punnet. Sweet and juicy, perfect for desserts, smoothies, or snacking.", unit: "punnet", stock: 80, isFresh: true, category: "Fresh Fruits", allergens: [], nutrition: { calories: 32, protein: "0.7g", carbs: "7.7g", fiber: "2g" } },
  "3":  { id: "3",  name: "Avocados", price: 5.49, description: "Ready-to-eat Hass avocados, pack of 3. Perfectly ripened for your toast, salads, and guacamole.", unit: "pack", stock: 60, isFresh: true, category: "Fresh Fruits", allergens: [], nutrition: { calories: 160, protein: "2g", carbs: "8.5g", fiber: "6.7g" } },
  "11": { id: "11", name: "Sourdough Loaf", price: 5.99, compareAt: 7.49, description: "Artisan sourdough bread, baked fresh today by our in-house baker. Crusty exterior, soft interior with that perfect tang.", unit: "loaf", stock: 40, isFresh: true, category: "Bakery", allergens: ["gluten", "wheat"], nutrition: { calories: 185, protein: "7g", carbs: "36g", fiber: "2g" } },
};

export default function ProductDetailPage() {
  const params = useParams();
  const productId = params.id as string;
  const product = productMap[productId];
  const addItem = useCartStore((s) => s.addItem);
  const [quantity, setQuantity] = useState(1);
  const [isAdded, setIsAdded] = useState(false);

  if (!product) {
    return (
      <div className="min-h-screen">
        <Navbar />
        <div className="flex flex-col items-center justify-center py-32 text-center">
          <div className="rounded-2xl bg-gray-50 p-8">
            <AlertTriangle className="h-16 w-16 text-gray-300" />
          </div>
          <h1 className="mt-6 text-2xl font-bold text-gray-900">Product Not Found</h1>
          <p className="mt-2 text-gray-500">This product might have been removed or doesn&apos;t exist.</p>
          <Link href="/products" className="btn-primary mt-8">
            <ArrowLeft className="h-4 w-4" /> Back to Products
          </Link>
        </div>
        <Footer />
      </div>
    );
  }

  const discount = product.compareAt
    ? Math.round(((product.compareAt - product.price) / product.compareAt) * 100)
    : null;

  const handleAddToCart = () => {
    addItem({
      productId: product.id,
      name: product.name,
      price: product.price,
      compareAt: product.compareAt,
      image: "",
      quantity,
      unit: product.unit,
      stock: product.stock,
    });
    setIsAdded(true);
    setTimeout(() => setIsAdded(false), 2000);
  };

  return (
    <div className="min-h-screen">
      <Navbar />

      <div className="mx-auto max-w-7xl px-4 py-8 lg:px-8">
        {/* Breadcrumbs */}
        <nav className="mb-8 flex items-center gap-2 text-sm text-gray-400">
          <Link href="/" className="hover:text-forest-600">Home</Link>
          <ChevronRight className="h-3.5 w-3.5" />
          <Link href="/products" className="hover:text-forest-600">Products</Link>
          <ChevronRight className="h-3.5 w-3.5" />
          <span className="text-gray-700">{product.name}</span>
        </nav>

        <div className="grid gap-10 lg:grid-cols-2">
          {/* Product image */}
          <div className="relative aspect-square overflow-hidden rounded-3xl bg-gradient-to-br from-cream-100 to-cream-200">
            <div className="flex h-full w-full items-center justify-center text-[140px]">
              {product.category === "Fresh Fruits" ? "🍎" : product.category === "Bakery" ? "🍞" : product.category === "Vegetables" ? "🥦" : product.category === "Dairy & Eggs" ? "🥛" : "🛒"}
            </div>

            {/* Badges */}
            <div className="absolute left-4 top-4 flex flex-col gap-2">
              {product.isFresh && (
                <span className="inline-flex items-center gap-1 rounded-full bg-green-100 px-3 py-1 text-xs font-semibold text-green-700 shadow-sm">
                  <Star className="h-3 w-3" /> Fresh Today
                </span>
              )}
              {discount && (
                <span className="inline-flex items-center rounded-full bg-coral-400 px-3 py-1 text-xs font-bold text-white shadow-sm">
                  -{discount}% OFF
                </span>
              )}
            </div>
          </div>

          {/* Product info */}
          <div className="flex flex-col justify-center">
            <span className="text-sm font-medium uppercase tracking-wider text-forest-600">{product.category}</span>
            <h1 className="mt-2 font-display text-3xl font-bold text-gray-900 md:text-4xl">{product.name}</h1>

            <div className="mt-4 flex items-baseline gap-3">
              <span className="text-3xl font-bold text-forest-600">${product.price.toFixed(2)}</span>
              {product.compareAt && (
                <span className="text-lg text-gray-400 line-through">${product.compareAt.toFixed(2)}</span>
              )}
              <span className="text-sm text-gray-400">per {product.unit}</span>
            </div>

            <p className="mt-6 text-base leading-relaxed text-gray-600">{product.description}</p>

            {/* Allergens */}
            {product.allergens?.length > 0 && (
              <div className="mt-6 rounded-xl bg-amber-50 p-4">
                <p className="flex items-center gap-2 text-sm font-semibold text-amber-800">
                  <AlertTriangle className="h-4 w-4" /> Contains allergens:
                </p>
                <div className="mt-2 flex flex-wrap gap-2">
                  {product.allergens.map((a: string) => (
                    <span key={a} className="rounded-full bg-amber-100 px-3 py-1 text-xs font-medium text-amber-700 capitalize">
                      {a}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* Nutrition */}
            {product.nutrition && (
              <div className="mt-6">
                <h3 className="text-sm font-semibold text-gray-900">Nutrition (per serving)</h3>
                <div className="mt-2 grid grid-cols-4 gap-3">
                  {Object.entries(product.nutrition).map(([key, value]) => (
                    <div key={key} className="rounded-xl bg-gray-50 p-3 text-center">
                      <p className="text-lg font-bold text-forest-600">{value as string}</p>
                      <p className="text-[10px] font-medium uppercase tracking-wider text-gray-400">{key}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Add to cart */}
            <div className="mt-8 flex items-center gap-4">
              <div className="flex items-center rounded-xl border border-gray-200">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="p-3 text-gray-500 hover:text-gray-900 transition-colors"
                >
                  <Minus className="h-4 w-4" />
                </button>
                <span className="w-12 text-center font-semibold">{quantity}</span>
                <button
                  onClick={() => setQuantity(Math.min(product.stock, quantity + 1))}
                  className="p-3 text-gray-500 hover:text-gray-900 transition-colors"
                >
                  <Plus className="h-4 w-4" />
                </button>
              </div>

              <button
                onClick={handleAddToCart}
                className={`btn-primary flex-1 ${isAdded ? "!bg-green-500" : ""}`}
              >
                {isAdded ? (
                  <>✓ Added to Cart</>
                ) : (
                  <>
                    <ShoppingCart className="h-4 w-4" /> Add to Cart — ${(product.price * quantity).toFixed(2)}
                  </>
                )}
              </button>
            </div>

            {product.stock <= 10 && product.stock > 0 && (
              <p className="mt-3 text-sm font-medium text-amber-600">⚠️ Only {product.stock} left in stock</p>
            )}
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
