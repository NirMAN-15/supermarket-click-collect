import Link from "next/link";
import { ArrowRight, Clock, ShieldCheck, Truck, Leaf, ChevronRight } from "lucide-react";
import Navbar from "@/components/Navbar";
import ProductCard from "@/components/ProductCard";
import Footer from "@/components/Footer";

// Mock data — will be replaced with DB queries
const featuredProducts = [
  { id: "1", name: "Organic Bananas", price: 2.49, compareAt: 3.29, image: "/images/products/bananas.jpg", unit: "bunch", stock: 150, isFresh: true, category: "Fresh Fruits" },
  { id: "2", name: "Strawberries", price: 4.99, compareAt: null, image: "/images/products/strawberries.jpg", unit: "punnet", stock: 80, isFresh: true, category: "Fresh Fruits" },
  { id: "3", name: "Sourdough Loaf", price: 5.99, compareAt: 7.49, image: "/images/products/sourdough.jpg", unit: "loaf", stock: 40, isFresh: true, category: "Bakery" },
  { id: "4", name: "Free-Range Eggs", price: 5.99, compareAt: null, image: "/images/products/eggs.jpg", unit: "dozen", stock: 150, isFresh: false, category: "Dairy & Eggs" },
  { id: "5", name: "Greek Yogurt", price: 4.49, compareAt: null, image: "/images/products/yogurt.jpg", unit: "tub", stock: 85, isFresh: false, category: "Dairy & Eggs" },
  { id: "6", name: "Baby Spinach", price: 2.99, compareAt: null, image: "/images/products/spinach.jpg", unit: "bag", stock: 90, isFresh: true, category: "Vegetables" },
  { id: "7", name: "Dark Chocolate Bar", price: 3.49, compareAt: 4.29, image: "/images/products/chocolate.jpg", unit: "bar", stock: 110, isFresh: false, category: "Snacks" },
  { id: "8", name: "Orange Juice", price: 4.99, compareAt: null, image: "/images/products/orange-juice.jpg", unit: "bottle", stock: 100, isFresh: false, category: "Beverages" },
];

const categories = [
  { name: "Fresh Fruits", slug: "fruits", emoji: "🍎", count: 24, color: "from-red-100 to-orange-100" },
  { name: "Vegetables", slug: "vegetables", emoji: "🥦", count: 18, color: "from-green-100 to-emerald-100" },
  { name: "Dairy & Eggs", slug: "dairy", emoji: "🥛", count: 15, color: "from-blue-100 to-sky-100" },
  { name: "Bakery", slug: "bakery", emoji: "🍞", count: 12, color: "from-amber-100 to-yellow-100" },
  { name: "Beverages", slug: "beverages", emoji: "🧃", count: 20, color: "from-purple-100 to-violet-100" },
  { name: "Snacks", slug: "snacks", emoji: "🍫", count: 16, color: "from-pink-100 to-rose-100" },
];

export default function HomePage() {
  return (
    <div className="min-h-screen">
      <Navbar />

      {/* ─── Hero Section ─── */}
      <section className="relative overflow-hidden bg-gradient-to-br from-forest-600 via-forest-700 to-forest-900">
        {/* Decorative elements */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute -left-20 -top-20 h-80 w-80 rounded-full bg-white/20 blur-3xl" />
          <div className="absolute -bottom-20 right-20 h-60 w-60 rounded-full bg-coral-400/30 blur-3xl" />
        </div>

        <div className="relative mx-auto max-w-7xl px-4 py-20 lg:px-8 lg:py-28">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <div className="animate-fade-in">
              <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-1.5 text-sm font-medium text-white/90 backdrop-blur-sm">
                <Leaf className="h-4 w-4" /> Fresh • Local • Handpicked
              </span>

              <h1 className="mt-6 font-display text-4xl font-bold leading-tight text-white md:text-5xl lg:text-6xl">
                Fresh groceries,{" "}
                <span className="text-coral-400">ready when you are</span>
              </h1>

              <p className="mt-5 max-w-lg text-lg leading-relaxed text-white/70">
                Order online from our curated selection of fresh produce, artisan bakery, and everyday essentials.
                Pick up at your convenience — no waiting, no hassle.
              </p>

              <div className="mt-8 flex flex-wrap gap-4">
                <Link href="/products" className="btn-primary !bg-coral-400 !shadow-coral-400/30 !text-white hover:!bg-coral-500">
                  Start Shopping <ArrowRight className="h-4 w-4" />
                </Link>
                <Link href="#how-it-works" className="btn-secondary !border-white/30 !text-white hover:!bg-white/10 hover:!border-white/50">
                  How It Works
                </Link>
              </div>

              {/* Trust badges */}
              <div className="mt-10 flex flex-wrap gap-6">
                <div className="flex items-center gap-2 text-sm text-white/60">
                  <Clock className="h-4 w-4 text-coral-400" />
                  Same-day pickup
                </div>
                <div className="flex items-center gap-2 text-sm text-white/60">
                  <ShieldCheck className="h-4 w-4 text-coral-400" />
                  Quality guaranteed
                </div>
                <div className="flex items-center gap-2 text-sm text-white/60">
                  <Truck className="h-4 w-4 text-coral-400" />
                  Free on $30+
                </div>
              </div>
            </div>

            {/* Hero visual */}
            <div className="hidden lg:flex items-center justify-center">
              <div className="relative">
                <div className="h-80 w-80 rounded-3xl bg-white/10 backdrop-blur-lg border border-white/20 flex items-center justify-center text-[120px] shadow-2xl">
                  🛒
                </div>
                {/* Floating badges */}
                <div className="absolute -left-8 top-10 rounded-2xl bg-white px-4 py-3 shadow-xl animate-bounce-in">
                  <div className="flex items-center gap-2">
                    <span className="text-2xl">🍎</span>
                    <div>
                      <p className="text-xs font-semibold text-gray-900">Fresh Today</p>
                      <p className="text-[10px] text-gray-400">Organic Apples</p>
                    </div>
                  </div>
                </div>
                <div className="absolute -right-6 bottom-16 rounded-2xl bg-white px-4 py-3 shadow-xl animate-bounce-in" style={{ animationDelay: "0.2s" }}>
                  <div className="flex items-center gap-2">
                    <span className="text-2xl">🥖</span>
                    <div>
                      <p className="text-xs font-semibold text-gray-900">Baked Fresh</p>
                      <p className="text-[10px] text-gray-400">Artisan Bread</p>
                    </div>
                  </div>
                </div>
                <div className="absolute -bottom-4 left-10 rounded-2xl bg-coral-400 px-4 py-2 text-white shadow-xl animate-bounce-in" style={{ animationDelay: "0.4s" }}>
                  <p className="text-xs font-semibold">🚀 Ready in 2 hours!</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── How It Works ─── */}
      <section id="how-it-works" className="bg-white py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <div className="text-center">
            <h2 className="section-heading">
              How <span className="gradient-text">Click & Collect</span> works
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-gray-500">
              Fresh groceries at your fingertips. Three simple steps to delicious meals.
            </p>
          </div>

          <div className="mt-12 grid gap-8 md:grid-cols-3">
            {[
              { step: "01", icon: "🛒", title: "Browse & Add", desc: "Explore our fresh selection and add items to your cart. Filter by category, dietary needs, or search for your favorites." },
              { step: "02", icon: "📅", title: "Pick a Time", desc: "Choose a 2-hour collection window that suits you. Same-day slots available for orders before 2pm." },
              { step: "03", icon: "✅", title: "Collect & Enjoy", desc: "Show your pickup code at the store. We'll have your order bagged and ready to go!" },
            ].map((item, i) => (
              <div key={i} className="group rounded-2xl border border-gray-100 bg-gray-50/50 p-8 text-center transition-all hover:bg-white hover:shadow-lg hover:-translate-y-1">
                <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-forest-100 text-3xl transition-transform group-hover:scale-110">
                  {item.icon}
                </div>
                <span className="text-xs font-bold text-forest-600">STEP {item.step}</span>
                <h3 className="mt-2 text-lg font-bold text-gray-900">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-gray-500">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Categories ─── */}
      <section className="py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <div className="flex items-end justify-between">
            <div>
              <h2 className="section-heading">Shop by Category</h2>
              <p className="mt-2 text-gray-500">Find exactly what you need, fresh and ready.</p>
            </div>
            <Link href="/products" className="hidden items-center gap-1 text-sm font-semibold text-forest-600 transition-colors hover:text-forest-700 md:flex">
              View All <ChevronRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-6">
            {categories.map((cat) => (
              <Link
                key={cat.slug}
                href={`/products?category=${cat.slug}`}
                className="group rounded-2xl border border-gray-100 bg-white p-5 text-center transition-all hover:shadow-lg hover:-translate-y-1"
              >
                <div className={`mx-auto mb-3 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br ${cat.color} text-3xl transition-transform group-hover:scale-110`}>
                  {cat.emoji}
                </div>
                <h3 className="text-sm font-semibold text-gray-900">{cat.name}</h3>
                <p className="mt-0.5 text-xs text-gray-400">{cat.count} items</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Featured Products ─── */}
      <section className="bg-white py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <div className="flex items-end justify-between">
            <div>
              <h2 className="section-heading">Featured Products</h2>
              <p className="mt-2 text-gray-500">Hand-picked favourites, fresh from the store.</p>
            </div>
            <Link href="/products" className="hidden items-center gap-1 text-sm font-semibold text-forest-600 transition-colors hover:text-forest-700 md:flex">
              Shop All <ChevronRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
            {featuredProducts.map((product, i) => (
              <ProductCard key={product.id} {...product} index={i} />
            ))}
          </div>

          <div className="mt-10 text-center md:hidden">
            <Link href="/products" className="btn-secondary">
              View All Products <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* ─── CTA Banner ─── */}
      <section className="py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <div className="overflow-hidden rounded-3xl bg-gradient-to-r from-forest-600 to-forest-800 p-10 shadow-2xl shadow-forest-600/20 md:p-16">
            <div className="flex flex-col items-center gap-6 text-center md:flex-row md:text-left">
              <div className="flex-1">
                <h2 className="font-display text-3xl font-bold text-white md:text-4xl">
                  Ready to shop smarter?
                </h2>
                <p className="mt-3 text-lg text-white/70">
                  Join thousands of happy customers who save time with Click & Collect.
                </p>
              </div>
              <Link href="/auth/signup" className="btn-primary !bg-coral-400 !shadow-coral-400/30 whitespace-nowrap">
                Get Started Free <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
