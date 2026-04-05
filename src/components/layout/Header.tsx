"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import dynamic from "next/dynamic";
import { Search, User, ShoppingCart, ChevronDown } from "lucide-react";
import { navigation } from "@/lib/data";
import { cn } from "@/lib/utils";

// Dynamically import mobile menu to avoid SSR hydration mismatch with Radix Sheet
const MobileMenuButton = dynamic(
  () => import("./MobileMenu").then((m) => m.MobileMenuButton),
  { ssr: false }
);

export function Header() {
  const [activeMenu, setActiveMenu] = useState<string | null>(null);

  return (
    <header className="sticky top-0 z-50 bg-white">
      {/* Logo row: [mobile menu | logo centered | action icons] */}
      <div className="grid grid-cols-3 items-center px-4 md:px-6 lg:px-12 py-4">
        {/* Left: mobile hamburger */}
        <div className="flex items-center">
          <MobileMenuButton />
        </div>

        {/* Center: logo */}
        <div className="flex justify-center">
          <Link href="/" className="flex-shrink-0">
            <Image
              src="https://beniboonon.com/cdn/shop/files/Beni_logo_final_2020_150x.png?v=1614800439"
              alt="Beni Boonon"
              width={130}
              height={65}
              className="object-contain"
              style={{ width: 130, height: "auto" }}
              priority
              unoptimized
            />
          </Link>
        </div>

        {/* Right: Search, Account, Cart */}
        <div className="flex items-center justify-end gap-4 lg:gap-6">
          <button
            className="flex items-center gap-1.5 text-gray-700 hover:text-gray-900 transition-colors"
            aria-label="Search"
          >
            <Search className="w-4 h-4" />
            <span className="hidden md:inline text-xs tracking-wide">Search</span>
          </button>
          <Link
            href="/account"
            className="hidden md:flex items-center gap-1.5 text-gray-700 hover:text-gray-900 transition-colors"
          >
            <User className="w-4 h-4" />
            <span className="text-xs tracking-wide">Account</span>
          </Link>
          <Link
            href="/cart"
            className="flex items-center gap-1.5 text-gray-700 hover:text-gray-900 transition-colors"
          >
            <ShoppingCart className="w-4 h-4" />
            <span className="hidden md:inline text-xs tracking-wide">Cart - 0</span>
          </Link>
        </div>
      </div>

      {/* Navigation row — desktop only */}
      <div className="hidden md:block border-t border-gray-100">
        <nav className="flex items-center justify-center gap-6 lg:gap-8 px-4 py-3">
          {navigation.map((item) => (
            <div
              key={item.name}
              className="relative"
              onMouseEnter={() => item.children && setActiveMenu(item.name)}
              onMouseLeave={() => setActiveMenu(null)}
            >
              <Link
                href={item.href}
                className={cn(
                  "flex items-center gap-1 text-[11px] font-medium tracking-[0.15em] uppercase text-gray-700 hover:text-gray-900 transition-colors whitespace-nowrap",
                  item.name === "Discount Collection" && "text-red-600 hover:text-red-700"
                )}
              >
                {item.name}
                {item.children && <ChevronDown className="w-3 h-3" />}
              </Link>

              {item.children && activeMenu === item.name && (
                <div className="absolute top-full left-0 bg-white border border-gray-100 shadow-lg min-w-[160px] py-2 z-50">
                  {item.children.map((child) => (
                    <Link
                      key={child.name}
                      href={child.href}
                      className="block px-4 py-2 text-xs text-gray-700 hover:bg-gray-50 hover:text-gray-900 transition-colors tracking-wide"
                    >
                      {child.name}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          ))}
        </nav>
      </div>
    </header>
  );
}
