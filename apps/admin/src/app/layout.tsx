import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "FreshMart Admin — Store Management",
  description: "Manage your FreshMart store: orders, inventory, customers, and analytics.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen">{children}</body>
    </html>
  );
}
