import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "FreshMart — Fresh Groceries, Click & Collect",
  description:
    "Order fresh groceries online and pick them up at your nearest FreshMart store. Same-day collection, hand-picked quality.",
  keywords: ["supermarket", "groceries", "click and collect", "fresh food", "online shopping"],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="font-body min-h-screen">
        {children}
      </body>
    </html>
  );
}
