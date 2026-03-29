"use client";

import Link from "next/link";
import { ShoppingCart, Search, User, Menu, X, Leaf } from "lucide-react";
import { useState } from "react";
import { useCartStore } from "@/store/cart";
import CartDrawer from "./CartDrawer";

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const itemCount = useCartStore((s) => s.getItemCount());
  const toggleCart = useCartStore((s) => s.toggleCart);
  const isCartOpen = useCartStore((s) => s.isOpen);

  return (
    <>
      <header className="sticky top-0 z-50 border-b border-gray-100 bg-white/80 backdrop-blur-xl">
        {/* Top bar */}
        <div className="bg-forest-600 px-4 py-1.5 text-center text-xs font-medium text-white">
          🚀 Free collection on orders over $30 — Order before 2pm for same-day pickup!
        </div>

        <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 lg:px-8">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 transition-transform hover:scale-105">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-forest-600 shadow-lg shadow-forest-600/25">
              <Leaf className="h-5 w-5 text-white" />
            </div>
            <div>
              <span className="font-display text-xl font-bold text-forest-600">FreshMart</span>
              <p className="text-[10px] font-medium tracking-wider text-gray-400">CLICK & COLLECT</p>
            </div>
          </Link>

          {/* Desktop nav links */}
          <div className="hidden items-center gap-8 lg:flex">
            <Link href="/products" className="text-sm font-medium text-gray-600 transition-colors hover:text-forest-600">
              Shop All
            </Link>
            <Link href="/products?category=fruits" className="text-sm font-medium text-gray-600 transition-colors hover:text-forest-600">
              Fresh Produce
            </Link>
            <Link href="/products?category=dairy" className="text-sm font-medium text-gray-600 transition-colors hover:text-forest-600">
              Dairy & Eggs
            </Link>
            <Link href="/products?category=bakery" className="text-sm font-medium text-gray-600 transition-colors hover:text-forest-600">
              Bakery
            </Link>
          </div>

          {/* Search bar (desktop) */}
          <div className="hidden lg:block lg:w-72">
            <form action="/products" method="GET" className="relative">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                name="q"
                placeholder="Search fresh groceries..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full rounded-full border border-gray-200 bg-gray-50 py-2.5 pl-10 pr-4 text-sm transition-all focus:border-forest-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-forest-400/20"
              />
            </form>
          </div>

          {/* Right actions */}
          <div className="flex items-center gap-2">
            {/* Mobile search toggle */}
            <button
              onClick={() => setSearchOpen(!searchOpen)}
              className="rounded-xl p-2.5 text-gray-600 transition-colors hover:bg-gray-100 lg:hidden"
            >
              <Search className="h-5 w-5" />
            </button>

            {/* Account */}
            <Link href="/auth/signin" className="hidden rounded-xl p-2.5 text-gray-600 transition-colors hover:bg-gray-100 sm:block">
              <User className="h-5 w-5" />
            </Link>

            {/* Cart button */}
            <button
              onClick={toggleCart}
              className="relative rounded-xl bg-forest-600 p-2.5 text-white shadow-lg shadow-forest-600/25 transition-all hover:bg-forest-700 hover:shadow-xl"
              id="cart-button"
            >
              <ShoppingCart className="h-5 w-5" />
              {itemCount > 0 && (
                <span className="absolute -right-1.5 -top-1.5 flex h-5 w-5 items-center justify-center rounded-full bg-coral-400 text-[10px] font-bold text-white shadow-sm animate-bounce-in">
                  {itemCount}
                </span>
              )}
            </button>

            {/* Mobile menu */}
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="rounded-xl p-2.5 text-gray-600 transition-colors hover:bg-gray-100 lg:hidden"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </nav>

        {/* Mobile search */}
        {searchOpen && (
          <div className="border-t border-gray-100 px-4 py-3 lg:hidden animate-slide-up">
            <form action="/products" method="GET" className="relative">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                name="q"
                placeholder="Search fresh groceries..."
                className="w-full rounded-full border border-gray-200 bg-gray-50 py-2.5 pl-10 pr-4 text-sm focus:border-forest-400 focus:outline-none"
                autoFocus
              />
            </form>
          </div>
        )}

        {/* Mobile menu */}
        {mobileOpen && (
          <div className="border-t border-gray-100 bg-white px-4 py-4 lg:hidden animate-slide-up">
            <div className="flex flex-col gap-3">
              <Link href="/products" className="rounded-xl px-3 py-2.5 text-sm font-medium text-gray-700 hover:bg-gray-50" onClick={() => setMobileOpen(false)}>
                Shop All
              </Link>
              <Link href="/products?category=fruits" className="rounded-xl px-3 py-2.5 text-sm font-medium text-gray-700 hover:bg-gray-50" onClick={() => setMobileOpen(false)}>
                Fresh Produce
              </Link>
              <Link href="/products?category=dairy" className="rounded-xl px-3 py-2.5 text-sm font-medium text-gray-700 hover:bg-gray-50" onClick={() => setMobileOpen(false)}>
                Dairy & Eggs
              </Link>
              <Link href="/products?category=bakery" className="rounded-xl px-3 py-2.5 text-sm font-medium text-gray-700 hover:bg-gray-50" onClick={() => setMobileOpen(false)}>
                Bakery
              </Link>
              <hr className="border-gray-100" />
              <Link href="/auth/signin" className="rounded-xl px-3 py-2.5 text-sm font-medium text-gray-700 hover:bg-gray-50" onClick={() => setMobileOpen(false)}>
                Sign In
              </Link>
              <Link href="/orders" className="rounded-xl px-3 py-2.5 text-sm font-medium text-gray-700 hover:bg-gray-50" onClick={() => setMobileOpen(false)}>
                My Orders
              </Link>
            </div>
          </div>
        )}
      </header>

      <CartDrawer isOpen={isCartOpen} />
    </>
  );
}
