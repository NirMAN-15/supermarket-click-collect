// ─── Cart Types ───────────────────────────────────────────────

export interface CartItem {
  productId: string;
  name: string;
  price: number;
  compareAt?: number | null;
  image: string;
  quantity: number;
  unit: string;
  stock: number;
}

export interface Cart {
  items: CartItem[];
  subtotal: number;
  tax: number;
  total: number;
}

// ─── Time Slot Types ──────────────────────────────────────────

export interface TimeSlot {
  id: string;
  date: string;       // "2024-03-25"
  startTime: string;  // "10:00"
  endTime: string;    // "12:00"
  available: boolean;
  capacity: number;
  booked: number;
}

// ─── API Response Types ──────────────────────────────────────

export interface PaginatedResponse<T> {
  items: T[];
  total: number;
  page: number;
  pageSize: number;
  hasMore: boolean;
}

export interface DashboardStats {
  ordersToday: number;
  revenueToday: number;
  pendingOrders: number;
  lowStockProducts: number;
  recentOrders: {
    id: string;
    orderNumber: string;
    status: string;
    total: number;
    customerName: string;
    createdAt: string;
  }[];
}

// ─── Order Status Display ─────────────────────────────────────

export const ORDER_STATUS_CONFIG = {
  PENDING:   { label: "Pending",   color: "#F59E0B", icon: "clock"      },
  CONFIRMED: { label: "Confirmed", color: "#3B82F6", icon: "check"      },
  PICKING:   { label: "Picking",   color: "#8B5CF6", icon: "shopping"   },
  READY:     { label: "Ready",     color: "#10B981", icon: "package"    },
  COLLECTED: { label: "Collected", color: "#6B7280", icon: "check-done" },
  CANCELLED: { label: "Cancelled", color: "#EF4444", icon: "x"         },
} as const;
