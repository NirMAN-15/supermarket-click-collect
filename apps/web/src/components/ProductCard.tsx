"use client";

import { ShoppingCart, Plus, Star } from "lucide-react";
import Link from "next/link";
import { useCartStore } from "@/store/cart";
import { useState } from "react";

interface ProductCardProps {
  id: string;
  name: string;
  price: number;
  compareAt?: number | null;
  image: string;
  unit: string;
  stock: number;
  isFresh?: boolean;
  category?: string;
  index?: number;
}

export default function ProductCard({
  id,
  name,
  price,
  compareAt,
  image,
  unit,
  stock,
  isFresh,
  category,
  index = 0,
}: ProductCardProps) {
  const addItem = useCartStore((s) => s.addItem);
  const [isAdding, setIsAdding] = useState(false);

  const rotateClass = index % 3 === 0
    ? "product-card-rotate-1"
    : index % 3 === 1
    ? "product-card-rotate-2"
    : "product-card-rotate-3";

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();

    addItem({
      productId: id,
      name,
      price,
      compareAt,
      image,
      quantity: 1,
      unit,
      stock,
    });

    setIsAdding(true);
    setTimeout(() => setIsAdding(false), 600);
  };

  const discount = compareAt ? Math.round(((compareAt - price) / compareAt) * 100) : null;

  return (
    <Link href={`/products/${id}`} className={`card group block overflow-hidden ${rotateClass} hover:!rotate-0`}>
      {/* Image container */}
      <div className="relative aspect-square overflow-hidden bg-gradient-to-br from-cream-100 to-cream-200">
        <div className="flex h-full w-full items-center justify-center text-6xl transition-transform duration-500 group-hover:scale-110">
          {category === "Fresh Fruits" ? "🍎" : category === "Vegetables" ? "🥦" : category === "Dairy & Eggs" ? "🥛" : category === "Bakery" ? "🍞" : category === "Beverages" ? "🧃" : "🛒"}
        </div>

        {/* Badges */}
        <div className="absolute left-3 top-3 flex flex-col gap-1.5">
          {isFresh && (
            <span className="badge-fresh">
              <Star className="h-3 w-3" /> Fresh Today
            </span>
          )}
          {discount && (
            <span className="badge-sale">-{discount}%</span>
          )}
        </div>

        {/* Add to cart overlay */}
        <div className="absolute inset-x-0 bottom-0 translate-y-full bg-gradient-to-t from-black/50 to-transparent p-3 transition-transform duration-300 group-hover:translate-y-0">
          <button
            onClick={handleAddToCart}
            disabled={stock === 0}
            className={`flex w-full items-center justify-center gap-2 rounded-xl py-2.5 text-sm font-semibold text-white transition-all ${
              stock === 0
                ? "bg-gray-400 cursor-not-allowed"
                : isAdding
                ? "bg-green-500 animate-cart-bounce"
                : "bg-forest-600 hover:bg-forest-700"
            }`}
          >
            {isAdding ? (
              <>✓ Added!</>
            ) : stock === 0 ? (
              <>Out of Stock</>
            ) : (
              <>
                <Plus className="h-4 w-4" /> Add to Cart
              </>
            )}
          </button>
        </div>
      </div>

      {/* Info */}
      <div className="p-4">
        <p className="text-[11px] font-medium uppercase tracking-wider text-gray-400">{category}</p>
        <h3 className="mt-1 text-sm font-semibold text-gray-900 line-clamp-2 group-hover:text-forest-600 transition-colors">
          {name}
        </h3>
        <div className="mt-2 flex items-baseline gap-2">
          <span className="text-lg font-bold text-forest-600">${price.toFixed(2)}</span>
          {compareAt && (
            <span className="text-sm text-gray-400 line-through">${compareAt.toFixed(2)}</span>
          )}
          <span className="text-xs text-gray-400">/ {unit}</span>
        </div>

        {stock <= 5 && stock > 0 && (
          <p className="mt-2 text-xs font-medium text-amber-600">Only {stock} left!</p>
        )}
      </div>
    </Link>
  );
}
