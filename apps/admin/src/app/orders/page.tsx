"use client";

import { useState } from "react";
import AdminShell from "@/components/AdminShell";
import { Search, Eye, ChevronDown } from "lucide-react";

const orders = [
  { id: "SC-20240324-001", customer: "Nirman S.", email: "nirman@example.com", items: 5, total: 32.47, status: "READY", pickupSlot: "11:00 – 13:00", pickupCode: "A7X9K2", createdAt: "Today, 10:15 AM" },
  { id: "SC-20240324-002", customer: "Sarah M.", email: "sarah@example.com", items: 8, total: 56.91, status: "PICKING", pickupSlot: "13:00 – 15:00", pickupCode: "B3M5P7", createdAt: "Today, 9:48 AM" },
  { id: "SC-20240324-003", customer: "James L.", email: "james@example.com", items: 3, total: 18.97, status: "CONFIRMED", pickupSlot: "15:00 – 17:00", pickupCode: "C9T2L4", createdAt: "Today, 9:32 AM" },
  { id: "SC-20240324-004", customer: "Emily R.", email: "emily@example.com", items: 12, total: 89.45, status: "PENDING", pickupSlot: "17:00 – 19:00", pickupCode: "D1K8N6", createdAt: "Today, 9:15 AM" },
  { id: "SC-20240324-005", customer: "Michael W.", email: "michael@example.com", items: 6, total: 41.23, status: "COLLECTED", pickupSlot: "09:00 – 11:00", pickupCode: "E5R3Q8", createdAt: "Today, 8:20 AM" },
  { id: "SC-20240324-006", customer: "Lisa K.", email: "lisa@example.com", items: 4, total: 27.98, status: "READY", pickupSlot: "11:00 – 13:00", pickupCode: "F7W1J3", createdAt: "Today, 8:05 AM" },
  { id: "SC-20240324-007", customer: "David B.", email: "david@example.com", items: 9, total: 67.32, status: "CANCELLED", pickupSlot: "13:00 – 15:00", pickupCode: "G2V9H5", createdAt: "Yesterday" },
];

const statusColors: Record<string, string> = {
  PENDING: "bg-amber-100 text-amber-700",
  CONFIRMED: "bg-blue-100 text-blue-700",
  PICKING: "bg-purple-100 text-purple-700",
  READY: "bg-green-100 text-green-700",
  COLLECTED: "bg-gray-100 text-gray-600",
  CANCELLED: "bg-red-100 text-red-700",
};

const statuses = ["All", "PENDING", "CONFIRMED", "PICKING", "READY", "COLLECTED", "CANCELLED"];

export default function OrdersPage() {
  const [filterStatus, setFilterStatus] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedOrder, setSelectedOrder] = useState<string | null>(null);

  const filtered = orders.filter((o) => {
    const matchesStatus = filterStatus === "All" || o.status === filterStatus;
    const matchesSearch =
      o.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      o.customer.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesStatus && matchesSearch;
  });

  const selected = orders.find((o) => o.id === selectedOrder);

  return (
    <AdminShell>
      {/* Filters */}
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between mb-6">
        <div className="relative md:w-72">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            placeholder="Search orders..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="input-admin pl-10"
          />
        </div>

        <div className="flex gap-2 overflow-x-auto">
          {statuses.map((status) => (
            <button
              key={status}
              onClick={() => setFilterStatus(status)}
              className={`whitespace-nowrap rounded-lg px-3 py-1.5 text-xs font-semibold transition-all ${
                filterStatus === status
                  ? "bg-forest-600 text-white"
                  : "bg-gray-100 text-gray-500 hover:bg-gray-200"
              }`}
            >
              {status === "All" ? "All" : status}
            </button>
          ))}
        </div>
      </div>

      <div className="flex gap-6">
        {/* Orders table */}
        <div className={`card-admin flex-1 ${selectedOrder ? "hidden xl:block" : ""}`}>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr>
                  <th className="table-header px-6 py-3">Order</th>
                  <th className="table-header px-6 py-3">Customer</th>
                  <th className="table-header px-6 py-3">Items</th>
                  <th className="table-header px-6 py-3">Total</th>
                  <th className="table-header px-6 py-3">Pickup</th>
                  <th className="table-header px-6 py-3">Status</th>
                  <th className="table-header px-6 py-3">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((order) => (
                  <tr
                    key={order.id}
                    className={`hover:bg-gray-50/50 transition-colors cursor-pointer ${
                      selectedOrder === order.id ? "bg-forest-50" : ""
                    }`}
                    onClick={() => setSelectedOrder(order.id)}
                  >
                    <td className="table-cell font-mono text-xs font-semibold text-forest-600">{order.id}</td>
                    <td className="table-cell">
                      <p className="font-medium text-gray-900">{order.customer}</p>
                      <p className="text-xs text-gray-400">{order.email}</p>
                    </td>
                    <td className="table-cell text-gray-500">{order.items}</td>
                    <td className="table-cell font-semibold text-gray-900">${order.total.toFixed(2)}</td>
                    <td className="table-cell text-xs text-gray-500">{order.pickupSlot}</td>
                    <td className="table-cell">
                      <span className={`status-badge ${statusColors[order.status]}`}>{order.status}</span>
                    </td>
                    <td className="table-cell">
                      <button className="rounded-lg p-1.5 text-gray-400 hover:bg-gray-100 hover:text-gray-600 transition-colors">
                        <Eye className="h-4 w-4" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {filtered.length === 0 && (
            <div className="flex flex-col items-center py-12 text-center">
              <p className="text-sm text-gray-400">No orders found matching your criteria</p>
            </div>
          )}
        </div>

        {/* Order detail sidebar */}
        {selected && (
          <div className="card-admin w-full xl:w-96 p-6">
            <div className="flex items-center justify-between mb-6">
              <h3 className="font-semibold text-gray-900">{selected.id}</h3>
              <button onClick={() => setSelectedOrder(null)} className="text-xs text-gray-400 hover:text-gray-600 xl:hidden">
                Close
              </button>
            </div>

            <div className="space-y-4">
              <div className="rounded-xl bg-gray-50 p-4">
                <p className="text-xs font-medium text-gray-400 mb-1">Customer</p>
                <p className="text-sm font-semibold text-gray-900">{selected.customer}</p>
                <p className="text-xs text-gray-500">{selected.email}</p>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="rounded-xl bg-gray-50 p-4">
                  <p className="text-xs font-medium text-gray-400 mb-1">Total</p>
                  <p className="text-lg font-bold text-forest-600">${selected.total.toFixed(2)}</p>
                </div>
                <div className="rounded-xl bg-gray-50 p-4">
                  <p className="text-xs font-medium text-gray-400 mb-1">Items</p>
                  <p className="text-lg font-bold text-gray-900">{selected.items}</p>
                </div>
              </div>

              <div className="rounded-xl bg-gray-50 p-4">
                <p className="text-xs font-medium text-gray-400 mb-1">Pickup Code</p>
                <p className="font-mono text-xl font-bold tracking-[0.2em] text-forest-700">{selected.pickupCode}</p>
              </div>

              <div className="rounded-xl bg-gray-50 p-4">
                <p className="text-xs font-medium text-gray-400 mb-1">Pickup Slot</p>
                <p className="text-sm font-semibold text-gray-900">{selected.pickupSlot}</p>
                <p className="text-xs text-gray-500 mt-0.5">{selected.createdAt}</p>
              </div>

              <div>
                <p className="text-xs font-medium text-gray-400 mb-2">Update Status</p>
                <div className="grid grid-cols-2 gap-2">
                  {["CONFIRMED", "PICKING", "READY", "COLLECTED"].map((status) => (
                    <button
                      key={status}
                      className={`rounded-lg px-3 py-2 text-xs font-semibold transition-all ${
                        selected.status === status
                          ? statusColors[status]
                          : "border border-gray-200 text-gray-500 hover:bg-gray-50"
                      }`}
                    >
                      {status}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </AdminShell>
  );
}
