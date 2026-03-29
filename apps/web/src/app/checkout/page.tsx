"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, Clock, MapPin, CreditCard, CheckCircle2, ShoppingBag, Copy, Check } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { useCartStore } from "@/store/cart";

const timeSlots = [
  { id: "1", time: "09:00 – 11:00", available: true },
  { id: "2", time: "11:00 – 13:00", available: true },
  { id: "3", time: "13:00 – 15:00", available: true },
  { id: "4", time: "15:00 – 17:00", available: false },
  { id: "5", time: "17:00 – 19:00", available: true },
  { id: "6", time: "19:00 – 21:00", available: true },
];

export default function CheckoutPage() {
  const items = useCartStore((s) => s.items);
  const getSubtotal = useCartStore((s) => s.getSubtotal);
  const getTax = useCartStore((s) => s.getTax);
  const getTotal = useCartStore((s) => s.getTotal);
  const clearCart = useCartStore((s) => s.clearCart);

  const [step, setStep] = useState(1);
  const [selectedSlot, setSelectedSlot] = useState("");
  const [orderPlaced, setOrderPlaced] = useState(false);
  const [pickupCode, setPickupCode] = useState("");
  const [copied, setCopied] = useState(false);

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
  });

  const handlePlaceOrder = () => {
    const code = Math.random().toString(36).substring(2, 8).toUpperCase();
    setPickupCode(code);
    setOrderPlaced(true);
    clearCart();
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(pickupCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  if (orderPlaced) {
    return (
      <div className="min-h-screen">
        <Navbar />
        <div className="mx-auto max-w-lg px-4 py-20 text-center">
          <div className="animate-bounce-in">
            <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-green-100">
              <CheckCircle2 className="h-10 w-10 text-green-600" />
            </div>

            <h1 className="font-display text-3xl font-bold text-gray-900">Order Placed! 🎉</h1>
            <p className="mt-3 text-gray-500">Thanks, {form.name || "friend"}! Your order has been confirmed.</p>

            <div className="mt-8 rounded-2xl border-2 border-dashed border-forest-300 bg-forest-50 p-6">
              <p className="text-sm font-medium text-forest-600">Your Pickup Code</p>
              <div className="mt-2 flex items-center justify-center gap-3">
                <code className="font-mono text-4xl font-bold tracking-[0.3em] text-forest-700">{pickupCode}</code>
                <button onClick={handleCopy} className="rounded-lg p-2 text-forest-600 hover:bg-forest-100 transition-colors">
                  {copied ? <Check className="h-5 w-5" /> : <Copy className="h-5 w-5" />}
                </button>
              </div>
              <p className="mt-3 text-xs text-forest-500">Show this code at the store to collect your order</p>
            </div>

            <div className="mt-6 rounded-xl bg-gray-50 p-4">
              <div className="flex items-center justify-center gap-2 text-sm text-gray-600">
                <Clock className="h-4 w-4" />
                <span>Pickup: Today, {timeSlots.find((s) => s.id === selectedSlot)?.time || "11:00 – 13:00"}</span>
              </div>
              <div className="mt-2 flex items-center justify-center gap-2 text-sm text-gray-600">
                <MapPin className="h-4 w-4" />
                <span>FreshMart Central, 123 Market Street</span>
              </div>
            </div>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center">
              <Link href="/products" className="btn-primary">
                Continue Shopping
              </Link>
              <Link href="/" className="btn-ghost">
                Back to Home
              </Link>
            </div>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="min-h-screen">
        <Navbar />
        <div className="flex flex-col items-center py-32 text-center">
          <div className="rounded-2xl bg-gray-50 p-8">
            <ShoppingBag className="h-16 w-16 text-gray-300" />
          </div>
          <h1 className="mt-6 text-2xl font-bold text-gray-900">Your cart is empty</h1>
          <p className="mt-2 text-gray-500">Add some products before checking out!</p>
          <Link href="/products" className="btn-primary mt-8">
            Browse Products
          </Link>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      <Navbar />

      <div className="mx-auto max-w-4xl px-4 py-8 lg:px-8">
        <Link href="/products" className="mb-6 inline-flex items-center gap-2 text-sm text-gray-500 hover:text-forest-600">
          <ArrowLeft className="h-4 w-4" /> Continue Shopping
        </Link>

        <h1 className="font-display text-3xl font-bold text-gray-900">Checkout</h1>

        {/* Progress bar */}
        <div className="mt-6 mb-10 flex items-center gap-2">
          {[1, 2, 3].map((s) => (
            <div key={s} className="flex items-center gap-2">
              <div className={`flex h-8 w-8 items-center justify-center rounded-full text-sm font-bold transition-all ${
                step >= s ? "bg-forest-600 text-white" : "bg-gray-100 text-gray-400"
              }`}>
                {s}
              </div>
              <span className={`text-sm font-medium ${step >= s ? "text-gray-900" : "text-gray-400"}`}>
                {s === 1 ? "Details" : s === 2 ? "Pickup Slot" : "Review"}
              </span>
              {s < 3 && <div className={`mx-2 h-0.5 w-12 ${step > s ? "bg-forest-600" : "bg-gray-200"}`} />}
            </div>
          ))}
        </div>

        <div className="grid gap-8 lg:grid-cols-3">
          {/* Form area */}
          <div className="lg:col-span-2">
            {step === 1 && (
              <div className="card-flat p-6 animate-fade-in">
                <h2 className="text-lg font-bold text-gray-900 mb-6">Your Details</h2>
                <div className="space-y-4">
                  <div>
                    <label className="mb-1.5 block text-sm font-medium text-gray-700">Full Name</label>
                    <input
                      type="text"
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      className="input-field"
                      placeholder="John Doe"
                    />
                  </div>
                  <div>
                    <label className="mb-1.5 block text-sm font-medium text-gray-700">Email</label>
                    <input
                      type="email"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      className="input-field"
                      placeholder="john@example.com"
                    />
                  </div>
                  <div>
                    <label className="mb-1.5 block text-sm font-medium text-gray-700">Phone</label>
                    <input
                      type="tel"
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      className="input-field"
                      placeholder="(555) 123-4567"
                    />
                  </div>
                </div>
                <button onClick={() => setStep(2)} className="btn-primary mt-6 w-full">
                  Continue to Pickup Slot
                </button>
              </div>
            )}

            {step === 2 && (
              <div className="card-flat p-6 animate-fade-in">
                <h2 className="text-lg font-bold text-gray-900 mb-2">Choose Pickup Slot</h2>
                <p className="text-sm text-gray-500 mb-6">Select a 2-hour window for today&apos;s collection</p>

                <div className="grid grid-cols-2 gap-3">
                  {timeSlots.map((slot) => (
                    <button
                      key={slot.id}
                      disabled={!slot.available}
                      onClick={() => setSelectedSlot(slot.id)}
                      className={`rounded-xl border-2 p-4 text-left transition-all ${
                        selectedSlot === slot.id
                          ? "border-forest-600 bg-forest-50"
                          : slot.available
                          ? "border-gray-200 hover:border-forest-300"
                          : "border-gray-100 bg-gray-50 opacity-50 cursor-not-allowed"
                      }`}
                    >
                      <div className="flex items-center gap-2">
                        <Clock className={`h-4 w-4 ${selectedSlot === slot.id ? "text-forest-600" : "text-gray-400"}`} />
                        <span className={`text-sm font-semibold ${selectedSlot === slot.id ? "text-forest-600" : "text-gray-900"}`}>
                          {slot.time}
                        </span>
                      </div>
                      <p className={`mt-1 text-xs ${slot.available ? "text-green-600" : "text-gray-400"}`}>
                        {slot.available ? "Available" : "Fully booked"}
                      </p>
                    </button>
                  ))}
                </div>

                <div className="mt-6 flex gap-3">
                  <button onClick={() => setStep(1)} className="btn-ghost">
                    <ArrowLeft className="h-4 w-4" /> Back
                  </button>
                  <button onClick={() => setStep(3)} disabled={!selectedSlot} className="btn-primary flex-1 disabled:opacity-50">
                    Review Order
                  </button>
                </div>
              </div>
            )}

            {step === 3 && (
              <div className="card-flat p-6 animate-fade-in">
                <h2 className="text-lg font-bold text-gray-900 mb-6">Order Review</h2>

                <div className="space-y-3 mb-6">
                  {items.map((item) => (
                    <div key={item.productId} className="flex justify-between rounded-lg bg-gray-50 p-3">
                      <div>
                        <p className="text-sm font-semibold text-gray-900">{item.name}</p>
                        <p className="text-xs text-gray-400">Qty: {item.quantity} × ${item.price.toFixed(2)}</p>
                      </div>
                      <span className="text-sm font-bold text-forest-600">
                        ${(item.price * item.quantity).toFixed(2)}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="rounded-xl bg-forest-50 p-4 mb-6">
                  <div className="flex items-center gap-2 text-sm text-forest-700">
                    <MapPin className="h-4 w-4" />
                    <span className="font-medium">FreshMart Central</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-forest-600 mt-1">
                    <Clock className="h-4 w-4" />
                    <span>Today, {timeSlots.find((s) => s.id === selectedSlot)?.time}</span>
                  </div>
                </div>

                <div className="flex gap-3">
                  <button onClick={() => setStep(2)} className="btn-ghost">
                    <ArrowLeft className="h-4 w-4" /> Back
                  </button>
                  <button onClick={handlePlaceOrder} className="btn-primary flex-1">
                    <CreditCard className="h-4 w-4" /> Place Order — ${getTotal().toFixed(2)}
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Order summary sidebar */}
          <div className="lg:col-span-1">
            <div className="card-flat sticky top-28 p-6">
              <h3 className="text-sm font-semibold text-gray-900 mb-4">Order Summary</h3>

              <div className="space-y-2 text-sm">
                {items.map((item) => (
                  <div key={item.productId} className="flex justify-between text-gray-500">
                    <span className="line-clamp-1">{item.name} × {item.quantity}</span>
                    <span>${(item.price * item.quantity).toFixed(2)}</span>
                  </div>
                ))}
              </div>

              <div className="mt-4 space-y-2 border-t border-gray-100 pt-4 text-sm">
                <div className="flex justify-between text-gray-500">
                  <span>Subtotal</span>
                  <span>${getSubtotal().toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-gray-500">
                  <span>Tax (8%)</span>
                  <span>${getTax().toFixed(2)}</span>
                </div>
                <div className="flex justify-between border-t border-gray-100 pt-2 text-base font-bold text-gray-900">
                  <span>Total</span>
                  <span>${getTotal().toFixed(2)}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
