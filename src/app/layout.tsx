import type { Metadata } from "next";
import { Geist, Geist_Mono, Cormorant_Garamond } from "next/font/google";
import "./globals.css";
import { AnnouncementBar } from "@/components/layout/AnnouncementBar";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const cormorant = Cormorant_Garamond({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["300", "400", "500"],
});

export const metadata: Metadata = {
  title: "Jute Product's Manufacturer and Best Exporter in Bangladesh – Beni Boonon",
  description:
    "Best Carpet & Rugs Manufacturer in BD. Profile of the world's largest diversified jute products exporter. Here to revive the glory of golden fiber, Beni Boonon brings to you unique designer collections made entirely from organic Bangladeshi jute.",
  openGraph: {
    title: "Jute Product's Manufacturer and Best Exporter in Bangladesh",
    description:
      "Beni Boonon brings to you unique designer collections made entirely from organic Bangladeshi jute. Braided, finesse and perfection, we seek to embellish your space with natural, eco-friendly products.",
    siteName: "Beni Boonon",
    images: [
      {
        url: "https://cdn.shopify.com/s/files/1/0320/8714/6541/files/mustard-blue-rug-factory_c9febd47-4ed7-43ab-8844-580e760e34f8.jpg?v=1627134475",
        width: 1168,
        height: 779,
      },
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable} ${cormorant.variable} h-full`}>
      <body className="min-h-full flex flex-col bg-white text-gray-900" suppressHydrationWarning>
        <AnnouncementBar />
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
