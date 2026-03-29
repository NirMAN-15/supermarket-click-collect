"use client";

import AdminShell from "@/components/AdminShell";
import {
  ShoppingCart,
  DollarSign,
  Clock,
  AlertTriangle,
  ArrowUpRight,
  ArrowDownRight,
  TrendingUp,
} from "lucide-react";

const stats = [
  { label: "Orders Today", value: "24", change: "+12%", up: true, icon: ShoppingCart, color: "bg-blue-50 text-blue-600" },
  { label: "Revenue Today", value: "$1,284", change: "+8.2%", up: true, icon: DollarSign, color: "bg-green-50 text-green-600" },
  { label: "Pending Orders", value: "7", change: "-3", up: false, icon: Clock, color: "bg-amber-50 text-amber-600" },
  { label: "Low Stock Items", value: "4", change: "+2", up: true, icon: AlertTriangle, color: "bg-red-50 text-red-600" },
];

const recentOrders = [
  { id: "SC-20240324-001", customer: "Nirman S.", items: 5, total: 32.47, status: "READY", time: "2 min ago" },
  { id: "SC-20240324-002", customer: "Sarah M.", items: 8, total: 56.91, status: "PICKING", time: "15 min ago" },
  { id: "SC-20240324-003", customer: "James L.", items: 3, total: 18.97, status: "CONFIRMED", time: "32 min ago" },
  { id: "SC-20240324-004", customer: "Emily R.", items: 12, total: 89.45, status: "PENDING", time: "45 min ago" },
  { id: "SC-20240324-005", customer: "Michael W.", items: 6, total: 41.23, status: "COLLECTED", time: "1 hr ago" },
  { id: "SC-20240324-006", customer: "Lisa K.", items: 4, total: 27.98, status: "READY", time: "1 hr ago" },
];

const statusColors: Record<string, string> = {
  PENDING: "bg-amber-100 text-amber-700",
  CONFIRMED: "bg-blue-100 text-blue-700",
  PICKING: "bg-purple-100 text-purple-700",
  READY: "bg-green-100 text-green-700",
  COLLECTED: "bg-gray-100 text-gray-600",
  CANCELLED: "bg-red-100 text-red-700",
};

export default function DashboardPage() {
  return (
    <AdminShell>
      {/* Stats grid */}
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((stat) => (
          <div key={stat.label} className="stat-card">
            <div className="flex items-center justify-between">
              <div className={`rounded-xl p-2.5 ${stat.color}`}>
                <stat.icon className="h-5 w-5" />
              </div>
              <span className={`flex items-center gap-1 text-xs font-semibold ${stat.up ? "text-green-600" : "text-red-500"}`}>
                {stat.up ? <ArrowUpRight className="h-3 w-3" /> : <ArrowDownRight className="h-3 w-3" />}
                {stat.change}
              </span>
            </div>
            <div className="mt-4">
              <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
              <p className="text-xs text-gray-400 mt-1">{stat.label}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Chart placeholder + recent orders */}
      <div className="mt-8 grid gap-8 xl:grid-cols-3">
        {/* Revenue chart placeholder */}
        <div className="card-admin p-6 xl:col-span-1">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-sm font-semibold text-gray-900">Revenue Trend</h2>
            <span className="text-xs text-gray-400">Last 7 days</span>
          </div>
          <div className="flex h-48 flex-col items-center justify-center rounded-xl bg-gray-50">
            <TrendingUp className="h-10 w-10 text-gray-300" />
            <p className="mt-2 text-sm text-gray-400">$8,429 this week</p>
            <p className="text-xs text-green-500 font-medium">↑ 14% vs last week</p>
          </div>

          <div className="mt-4 grid grid-cols-2 gap-4">
            <div className="rounded-xl bg-gray-50 p-3 text-center">
              <p className="text-lg font-bold text-gray-900">156</p>
              <p className="text-[10px] text-gray-400">Orders this week</p>
            </div>
            <div className="rounded-xl bg-gray-50 p-3 text-center">
              <p className="text-lg font-bold text-gray-900">$54</p>
              <p className="text-[10px] text-gray-400">Avg. order value</p>
            </div>
          </div>
        </div>

        {/* Recent orders */}
        <div className="card-admin xl:col-span-2">
          <div className="flex items-center justify-between border-b border-gray-50 px-6 py-4">
            <h2 className="text-sm font-semibold text-gray-900">Recent Orders</h2>
            <a href="/orders" className="text-xs font-medium text-forest-600 hover:text-forest-700">View All →</a>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr>
                  <th className="table-header px-6 py-3">Order</th>
                  <th className="table-header px-6 py-3">Customer</th>
                  <th className="table-header px-6 py-3">Items</th>
                  <th className="table-header px-6 py-3">Total</th>
                  <th className="table-header px-6 py-3">Status</th>
                  <th className="table-header px-6 py-3">Time</th>
                </tr>
              </thead>
              <tbody>
                {recentOrders.map((order) => (
                  <tr key={order.id} className="hover:bg-gray-50/50 transition-colors">
                    <td className="table-cell font-mono text-xs font-semibold text-forest-600">{order.id}</td>
                    <td className="table-cell font-medium text-gray-900">{order.customer}</td>
                    <td className="table-cell text-gray-500">{order.items}</td>
                    <td className="table-cell font-semibold text-gray-900">${order.total.toFixed(2)}</td>
                    <td className="table-cell">
                      <span className={`status-badge ${statusColors[order.status]}`}>
                        {order.status}
                      </span>
                    </td>
                    <td className="table-cell text-gray-400">{order.time}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </AdminShell>
  );
}
