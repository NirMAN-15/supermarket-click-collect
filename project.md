I'll design this as a \*\*full-stack click-and-collect platform\*\* with two web apps, a solid database, and a clean architecture. Here's the complete blueprint:



\## 🏗️ Tech Stack



| Layer | Choice | Why |

|-------|--------|-----|

| \*\*Frontend\*\* | Next.js 14 (App Router) + Tailwind | SSR for SEO, one codebase, custom styling |

| \*\*Backend\*\* | Next.js API Routes + tRPC | Type-safe APIs, no separate server |

| \*\*Database\*\* | PostgreSQL + Prisma ORM | ACID compliance for orders, great DX |

| \*\*Auth\*\* | NextAuth.js | Social login + credentials |

| \*\*State\*\* | Zustand + TanStack Query | Lightweight, server cache sync |

| \*\*Payments\*\* | Stripe | Test mode for dev |

| \*\*Notifications\*\* | Socket.io | Real-time order updates |

| \*\*Files\*\* | UploadThing | Images for products |



\---



\## 📁 Project Structure



```

supermarket-click-collect/

├── apps/

│   ├── web/                    # Customer-facing storefront

│   │   ├── app/

│   │   │   ├── (shop)/         # Public routes

│   │   │   │   ├── page.tsx    # Hero + featured products

│   │   │   │   ├── products/

│   │   │   │   ├── cart/

│   │   │   │   └── checkout/

│   │   │   ├── (dashboard)/    # Customer account

│   │   │   │   ├── orders/

│   │   │   │   └── profile/

│   │   │   └── api/

│   │   ├── components/

│   │   └── lib/

│   │

│   └── admin/                  # Shop management panel

│       ├── app/

│       │   ├── dashboard/

│       │   ├── inventory/

│       │   ├── orders/         # Real-time order management

│       │   ├── customers/

│       │   └── settings/

│       └── components/

│

├── packages/

│   ├── db/                     # Prisma schema + client

│   ├── api/                    # Shared tRPC routers

│   ├── ui/                     # Shared components (shadcn/ui)

│   └── types/                  # Shared TS definitions

│

└── docker-compose.yml            # Postgres + Redis

```



\---



\## 🗄️ Database Schema (Prisma)



```prisma

// Core entities

model Store {

&#x20; id          String   @id @default(cuid())

&#x20; name        String

&#x20; subdomain   String   @unique  // store-name.supermarket.com

&#x20; address     String

&#x20; lat         Float    // For "nearest store" feature

&#x20; lng         Float

&#x20; openingHours Json   // { mon: { open: "09:00", close: "21:00" } }

&#x20; categories  Category\[]

&#x20; products    Product\[]

&#x20; orders      Order\[]

&#x20; users       User\[]   // Staff members

}



model Category {

&#x20; id       String    @id @default(cuid())

&#x20; name     String

&#x20; slug     String    @unique

&#x20; image    String?

&#x20; storeId  String

&#x20; store    Store     @relation(fields: \[storeId], references: \[id])

&#x20; products Product\[]

}



model Product {

&#x20; id          String    @id @default(cuid())

&#x20; sku         String    @unique

&#x20; name        String

&#x20; description String    @db.Text

&#x20; price       Decimal   @db.Decimal(10, 2)

&#x20; compareAt   Decimal?  @db.Decimal(10, 2) // Original price for sales

&#x20; images      String\[]

&#x20; stock       Int       @default(0)

&#x20; minStock    Int       @default(5)         // Alert threshold

&#x20; unit        String    // "kg", "piece", "pack"

&#x20; nutrition   Json?     // { calories, protein, etc }

&#x20; allergens   String\[]

&#x20; isFresh     Boolean   @default(false)    // For "produced today" badge

&#x20; categoryId  String

&#x20; category    Category  @relation(fields: \[categoryId], references: \[id])

&#x20; storeId     String

&#x20; store       Store     @relation(fields: \[storeId], references: \[id])

&#x20; orderItems  OrderItem\[]

&#x20; createdAt   DateTime  @default(now())

}



// Customer data

model User {

&#x20; id            String    @id @default(cuid())

&#x20; email         String    @unique

&#x20; phone         String?   @unique

&#x20; password      String?   // Hashed, null if social-only

&#x20; name          String

&#x20; role          Role      @default(CUSTOMER)

&#x20; storeId       String?   // If staff/admin

&#x20; store         Store?    @relation(fields: \[storeId], references: \[id])

&#x20; orders        Order\[]

&#x20; addresses     Address\[]

&#x20; preferences   Json?     // { dietary: \["vegan"], favorites: \[] }

&#x20; notifications Notification\[]

}



model Address {

&#x20; id       String @id @default(cuid())

&#x20; label    String // "Home", "Mom's house"

&#x20; street   String

&#x20; city     String

&#x20; zip      String

&#x20; lat      Float  // Precise pickup location map

&#x20; lng      Float

&#x20; userId   String

&#x20; user     User   @relation(fields: \[userId], references: \[id], onDelete: Cascade)

}



// Order flow - the heart of the system

model Order {

&#x20; id              String        @id @default(cuid())

&#x20; orderNumber     String        @unique // "SC-20240324-001"

&#x20; status          OrderStatus   @default(PENDING)

&#x20; type            OrderType     // PICKUP | DELIVERY

&#x20; 

&#x20; // Financials

&#x20; subtotal        Decimal       @db.Decimal(10, 2)

&#x20; tax             Decimal       @db.Decimal(10, 2)

&#x20; total           Decimal       @db.Decimal(10, 2)

&#x20; 

&#x20; // Pickup details

&#x20; pickupSlot      DateTime      // Exact time slot chosen

&#x20; pickupCode      String        @unique // QR code: "A7X9K2"

&#x20; actualPickup    DateTime?     // When they actually collected

&#x20; 

&#x20; // Relationships

&#x20; customerId      String

&#x20; customer        User          @relation(fields: \[customerId], references: \[id])

&#x20; storeId         String

&#x20; store           Store         @relation(fields: \[storeId], references: \[id])

&#x20; items           OrderItem\[]

&#x20; substitutions   Substitution\[] // If item out of stock

&#x20; notes           OrderNote\[]    // Timeline of events

&#x20; 

&#x20; // Metadata

&#x20; createdAt       DateTime      @default(now())

&#x20; updatedAt       DateTime      @updatedAt

}



model OrderItem {

&#x20; id          String  @id @default(cuid())

&#x20; orderId     String

&#x20; order       Order   @relation(fields: \[orderId], references: \[id], onDelete: Cascade)

&#x20; productId   String

&#x20; product     Product @relation(fields: \[productId], references: \[id])

&#x20; quantity    Int

&#x20; priceAtTime Decimal @db.Decimal(10, 2) // Snapshot price

&#x20; picked      Boolean @default(false)     // Staff checkbox

&#x20; pickedAt    DateTime?

}



// Real-time replacement workflow

model Substitution {

&#x20; id              String   @id @default(cuid())

&#x20; orderId         String

&#x20; order           Order    @relation(fields: \[orderId], references: \[id])

&#x20; originalId      String

&#x20; original        Product  @relation("Original", fields: \[originalId], references: \[id])

&#x20; replacementId   String

&#x20; replacement     Product  @relation("Replacement", fields: \[replacementId], references: \[id])

&#x20; priceDiff       Decimal  @db.Decimal(10, 2)

&#x20; customerApproved  Boolean?

}



// Audit trail

model OrderNote {

&#x20; id        String   @id @default(cuid())

&#x20; orderId   String

&#x20; order     Order    @relation(fields: \[orderId], references: \[id])

&#x20; type      String   // "status\_change", "substitution\_offered", "customer\_message"

&#x20; message   String

&#x20; actor     String   // "system", "customer:Nirman", "staff:Raj"

&#x20; createdAt DateTime @default(now())

}



enum Role { CUSTOMER, STAFF, MANAGER, ADMIN }

enum OrderStatus { 

&#x20; PENDING,      // Awaiting payment

&#x20; CONFIRMED,    // Paid, not started

&#x20; PICKING,      // Staff picking items

&#x20; READY,        // Ready for pickup (notifies customer)

&#x20; COLLECTED,    // Handed over

&#x20; CANCELLED 

}

enum OrderType { PICKUP, DELIVERY }

```



\---



\## 🔗 How Functions Connect (Data Flow)



```

┌─────────────────────────────────────────────────────────────┐

│                     CUSTOMER BROWSER                        │

└──────────────────────┬────────────────────────────────────┘

&#x20;                      │

&#x20;   📦 Browse → Search → Cart → Checkout → Time Slot Selection

&#x20;                      │

&#x20;                      ▼

┌─────────────────────────────────────────────────────────────┐

│                    NEXT.JS SERVER                            │

│  ┌─────────────┐  ┌─────────────┐  ┌─────────────────────┐ │

│  │  tRouter    │──│  Middleware │──│  Socket.IO Server   │ │

│  │  (type-safe)│  │  (auth/z)   │  │  (real-time updates)│ │

│  └─────────────┘  └─────────────┘  └─────────────────────┘ │

└────────────────────┬────────────────────────────────────────┘

&#x20;                    │

&#x20;      ┌────────────┼────────────┐

&#x20;      ▼            ▼            ▼

┌─────────────┐ ┌─────────┐ ┌─────────────┐

│  PostgreSQL │ │  Redis  │ │  UploadThing│

│  (main data)│ │ (cache) │ │  (images)   │

└─────────────┘ └─────────┘ └─────────────┘

&#x20;      ▲

&#x20;      │ STAFF ACTIONS

┌─────────────────────────────────────────────────────────────┐

│                     ADMIN PANEL                             │

│  ┌──────────┐  ┌──────────┐  ┌──────────┐                  │

│  │Dashboard │  │Inventory │  │ Order    │                  │

│  │(metrics) │  │(stock)   │  │ Manager  │◄── Real-time     │

│  └──────────┘  └──────────┘  └──────────┘    notifications │

└─────────────────────────────────────────────────────────────┘

```



\### Key Workflows:



\*\*1. Order Placement Flow:\*\*

```

Customer adds items → Validates stock (real-time check) → 

Selects pickup slot (2-hour windows) → Payment (Stripe) → 

Order created with PICKUP\_CODE → Socket emits to staff dashboard →

Staff gets push notification "New order #SC-001"

```



\*\*2. Picking Workflow:\*\*

```

Staff opens order → Sees item list with locations (Aisle 3, Shelf 2) →

Checks off items (broadcasts progress to customer) →

If stock missing: triggers substitution flow →

Customer gets SMS/app notification: "Item unavailable. Approve swap?"

```



\*\*3. Real-time Updates:\*\*

```

\- Order status changes → Socket emits to customer screen

\- Stock updates (someone bought last item) → Reflects immediately in shop

\- Pickup approaching → Automated "Your order is ready" SMS 15 min before

```



\---



\## 🎨 The "Human-Made" Design Touch



To avoid the cookie-cutter SaaS look:



\*\*Typography:\*\*

\- Headings: Playfair Display (serif, organic feel)

\- Body: Inter or system-ui (clean, readable)

\- Product cards: Slight rotation randomization (`rotate(-1deg)` / `rotate(2deg)`)



\*\*Color:\*\*

\- Primary: Deep forest green (`#2D5A3D`) — fresh produce vibes

\- Accent: Warm coral (`#FF6B4A`) — for CTAs

\- Background: Warm whites, never pure `#FFFFFF`



\*\*Micro-interactions:\*\*

\- Cart items "jump" when added

\- Pickup code uses a monospace font with dashed border (handwritten receipt feel)

\- Loading states show animated grocery bag, not spinner

\- Success page: Confetti + "Thanks \[Name]!" personal touch



\*\*Photography:\*\*

\- Products shot on wooden surface with natural light

\- Staff photos in "About" section — human faces build trust



\---



\## 🚀 Implementation Phases



\*\*Phase 1 (MVP):\*\* 

1\. Database schema + Prisma setup

2\. Product catalog (browse, search)

3\. Cart + basic checkout

4\. Admin: Orders list, mark as picked/ready



\*\*Phase 2:\*\*

1\. Time slot booking system

2\. Real-time notifications (Socket.io)

3\. Substitution workflow

4\. Email/SMS integration



\*\*Phase 3:\*\*

1\. Multi-store support

2\. Delivery zones

3\. Loyalty points

4\. Mobile app (PWA or React Native)



\---



Want me to scaffold this out? I can:

1\. Generate the full project with `create-t3-app` or manual Next.js setup

2\. Run the Prisma migrations

3\. Create the first pages (landing, product grid, admin dashboard)

4\. Set up the database connection



What should I build first — the customer storefront or the admin dashboard?

