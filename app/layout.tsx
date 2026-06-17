import type { Metadata } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Hervibe Naturals | Premium Women's Wellness & Organic Nutrition",
  description: "Organic supplements, nourishing skincare, and holistic wellness solutions designed to help women feel beautiful, confident, and vibrant every day. Discover nature's craft.",
  keywords: ["women's health", "organic supplements", "clean skincare", "natural beauty", "women's nutrition", "holistic wellness"],
  openGraph: {
    title: "Hervibe Naturals | Premium Women's Wellness",
    description: "Holistic, women-centric organic supplements and beauty collections.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${playfair.variable} ${inter.variable} h-full scroll-smooth antialiased`}
    >
      <body className="min-h-full flex flex-col bg-primary-bg text-dark-text font-sans selection:bg-soft-pink selection:text-dark-text">
        {children}
      </body>
    </html>
  );
}
