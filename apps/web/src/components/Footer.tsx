import { Leaf, Mail, Phone, MapPin } from "lucide-react";
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t border-gray-100 bg-white">
      <div className="mx-auto max-w-7xl px-4 py-12 lg:px-8">
        <div className="grid gap-8 md:grid-cols-4">
          {/* Brand */}
          <div className="md:col-span-1">
            <Link href="/" className="flex items-center gap-2">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-forest-600">
                <Leaf className="h-4 w-4 text-white" />
              </div>
              <span className="font-display text-lg font-bold text-forest-600">FreshMart</span>
            </Link>
            <p className="mt-3 text-sm leading-relaxed text-gray-500">
              Fresh groceries, handpicked with care. Order online and collect at your convenience.
            </p>
          </div>

          {/* Quick links */}
          <div>
            <h4 className="mb-3 text-sm font-semibold text-gray-900">Shop</h4>
            <div className="space-y-2">
              <Link href="/products" className="block text-sm text-gray-500 hover:text-forest-600">All Products</Link>
              <Link href="/products?category=fruits" className="block text-sm text-gray-500 hover:text-forest-600">Fresh Fruits</Link>
              <Link href="/products?category=vegetables" className="block text-sm text-gray-500 hover:text-forest-600">Vegetables</Link>
              <Link href="/products?category=dairy" className="block text-sm text-gray-500 hover:text-forest-600">Dairy & Eggs</Link>
              <Link href="/products?category=bakery" className="block text-sm text-gray-500 hover:text-forest-600">Bakery</Link>
            </div>
          </div>

          {/* Support */}
          <div>
            <h4 className="mb-3 text-sm font-semibold text-gray-900">Support</h4>
            <div className="space-y-2">
              <Link href="#" className="block text-sm text-gray-500 hover:text-forest-600">How It Works</Link>
              <Link href="#" className="block text-sm text-gray-500 hover:text-forest-600">FAQs</Link>
              <Link href="#" className="block text-sm text-gray-500 hover:text-forest-600">Returns Policy</Link>
              <Link href="#" className="block text-sm text-gray-500 hover:text-forest-600">Contact Us</Link>
            </div>
          </div>

          {/* Contact */}
          <div>
            <h4 className="mb-3 text-sm font-semibold text-gray-900">Contact</h4>
            <div className="space-y-3">
              <div className="flex items-center gap-2 text-sm text-gray-500">
                <MapPin className="h-4 w-4 text-forest-600" />
                123 Market Street, NY 10001
              </div>
              <div className="flex items-center gap-2 text-sm text-gray-500">
                <Phone className="h-4 w-4 text-forest-600" />
                (555) 123-4567
              </div>
              <div className="flex items-center gap-2 text-sm text-gray-500">
                <Mail className="h-4 w-4 text-forest-600" />
                hello@freshmart.com
              </div>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-gray-100 pt-6 md:flex-row">
          <p className="text-xs text-gray-400">
            © 2024 FreshMart. All rights reserved. Made with 💚 for fresh food lovers.
          </p>
          <div className="flex gap-4">
            <Link href="#" className="text-xs text-gray-400 hover:text-forest-600">Privacy</Link>
            <Link href="#" className="text-xs text-gray-400 hover:text-forest-600">Terms</Link>
            <Link href="#" className="text-xs text-gray-400 hover:text-forest-600">Cookies</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
