import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "The Burger Hub | Premium Burgers & Grill",
  description: "Experience the finest handcrafted burgers at The Burger Hub. Fresh ingredients, bold flavors, and an unforgettable dining experience.",
  keywords: "burger, restaurant, grill, food, The Burger Hub, best burgers",
  openGraph: {
    title: "The Burger Hub | Premium Burgers & Grill",
    description: "Experience the finest handcrafted burgers at The Burger Hub.",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Playfair+Display:wght@700;800&display=swap" rel="stylesheet" />
      </head>
      <body>{children}</body>
    </html>
  );
}
