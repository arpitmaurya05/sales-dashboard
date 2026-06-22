import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "SalesPulse — Analytics Dashboard",
  description: "Sales analytics dashboard for 2022–2024 Superstore data",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="antialiased">{children}</body>
    </html>
  );
}
