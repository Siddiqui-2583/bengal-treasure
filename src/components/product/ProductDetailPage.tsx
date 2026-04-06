"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ChevronDown } from "lucide-react";
import { ProductCard } from "./ProductCard";

interface ProductSize {
  label: string;
  price: number;
}

interface RelatedProduct {
  id: string;
  name: string;
  price: string;
  image: string;
  hoverImage?: string;
  href: string;
}

interface ProductDetailPageProps {
  name: string;
  images: string[];
  sizes: ProductSize[];
  description: string;
  dimensions?: string;
  features: string[];
  cleaningInstructions: string;
  relatedProducts: RelatedProduct[];
  collectionName: string;
  collectionHref: string;
}

export function ProductDetailPage({
  name,
  images,
  sizes,
  description,
  dimensions,
  features,
  cleaningInstructions,
  relatedProducts,
  collectionName,
  collectionHref,
}: ProductDetailPageProps) {
  const defaultSizeIndex = sizes.length > 0 ? sizes.length - 1 : 0;
  const [selectedImage, setSelectedImage] = useState(0);
  const [selectedSizeIndex, setSelectedSizeIndex] = useState(defaultSizeIndex);
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState<"description" | "cleaning">("description");
  const [sizeOpen, setSizeOpen] = useState(false);

  const currentPrice = sizes[selectedSizeIndex]?.price ?? 0;

  return (
    <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-12 py-6 md:py-10">
      {/* Breadcrumb */}
      <nav className="flex items-center flex-wrap gap-1.5 text-sm mb-8 text-gray-500">
        <Link href="/" className="text-[#c8834e] hover:underline">
          Home
        </Link>
        <span>›</span>
        <Link href={collectionHref} className="text-[#c8834e] hover:underline">
          {collectionName}
        </Link>
        <span>›</span>
        <span className="text-gray-700">{name}</span>
      </nav>

      {/* Main product section */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-16 mb-16">
        {/* Left: Image gallery */}
        <div>
          <div className="aspect-square bg-[#f5f0eb] rounded-sm mb-3 overflow-hidden relative">
            <Image
              src={images[selectedImage] ?? images[0]}
              alt={name}
              fill
              className="object-contain p-4"
              unoptimized
            />
          </div>
          <div className="grid grid-cols-4 gap-2">
            {images.slice(0, 4).map((img, i) => (
              <button
                key={i}
                onClick={() => setSelectedImage(i)}
                className={`aspect-square bg-[#f5f0eb] rounded-sm overflow-hidden relative border-2 transition-colors ${
                  selectedImage === i
                    ? "border-gray-800"
                    : "border-transparent hover:border-gray-300"
                }`}
              >
                <Image
                  src={img}
                  alt={`${name} view ${i + 1}`}
                  fill
                  className="object-contain p-1"
                  unoptimized
                />
              </button>
            ))}
          </div>
        </div>

        {/* Right: Product info */}
        <div>
          <h1
            className="text-2xl md:text-3xl font-light tracking-[0.12em] uppercase text-gray-900 mb-4"
            style={{ fontFamily: "var(--font-display)" }}
          >
            {name}
          </h1>

          <p className="text-xl text-[#b5552a] font-medium mb-6">
            Tk {currentPrice.toLocaleString()}.00
          </p>

          {/* Size + Quantity row */}
          <div className="flex gap-4 mb-5">
            {/* Size dropdown */}
            <div className="flex-1">
              <label className="block text-xs text-gray-600 mb-1.5">
                Size (Diameter x Height)
              </label>
              <div className="relative">
                <button
                  onClick={() => setSizeOpen((o) => !o)}
                  className="w-full flex items-center justify-between px-3 py-2.5 border border-gray-300 bg-white text-sm text-gray-800 rounded-sm"
                >
                  <span>{sizes[selectedSizeIndex]?.label}</span>
                  <ChevronDown className="w-4 h-4 text-gray-500 shrink-0" />
                </button>
                {sizeOpen && (
                  <div className="absolute top-full left-0 right-0 z-20 bg-white border border-gray-200 rounded-sm shadow-md mt-0.5">
                    {sizes.map((size, i) => (
                      <button
                        key={i}
                        onClick={() => {
                          setSelectedSizeIndex(i);
                          setSizeOpen(false);
                        }}
                        className={`w-full text-left px-3 py-2.5 text-sm hover:bg-gray-50 ${
                          i === selectedSizeIndex ? "font-medium text-gray-900" : "text-gray-700"
                        }`}
                      >
                        {size.label}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>

            {/* Quantity */}
            <div>
              <label className="block text-xs text-gray-600 mb-1.5">Quantity</label>
              <div className="flex items-stretch border border-gray-300 rounded-sm overflow-hidden">
                <button
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  className="w-10 flex items-center justify-center text-gray-600 hover:bg-gray-50 text-lg font-light border-r border-gray-300"
                >
                  −
                </button>
                <span className="w-12 flex items-center justify-center text-sm font-medium text-gray-900">
                  {quantity}
                </span>
                <button
                  onClick={() => setQuantity((q) => q + 1)}
                  className="w-10 flex items-center justify-center text-gray-600 hover:bg-gray-50 text-lg font-light border-l border-gray-300"
                >
                  +
                </button>
              </div>
            </div>
          </div>

          {/* ADD TO CART */}
          <button className="w-full py-3.5 border-2 border-gray-800 text-gray-800 tracking-[0.2em] text-xs font-medium uppercase hover:bg-gray-50 transition-colors mb-3">
            ADD TO CART
          </button>

          {/* BUY IT NOW */}
          <button className="w-full py-3.5 bg-[#3d2314] text-white tracking-[0.2em] text-xs font-medium uppercase hover:bg-[#2d1a0e] transition-colors mb-2">
            BUY IT NOW
          </button>

          {/* Delivery note */}
          <p className="text-xs text-gray-500 italic mb-4">
            (delivery time: 5 to 7 working days inside Dhaka)
          </p>

          {/* Payment channels */}
          <div className="border border-gray-200 rounded-sm p-3 mb-6">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-medium text-gray-700">Payment Channels</span>
              <span className="text-[10px] text-gray-400">
                verified by{" "}
                <span className="font-bold text-[#0099cc]">SSLCOMMERZ</span>
              </span>
            </div>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="https://securepay.sslcommerz.com/public/image/SSLCommerz-Pay-With-logo-All-Size-01.png"
              alt="Payment methods – SSLCommerz"
              className="w-full"
              onError={(e) => {
                (e.currentTarget as HTMLImageElement).style.display = "none";
              }}
            />
          </div>

          {/* Tabs */}
          <div className="flex gap-6 border-b border-gray-200 mb-4">
            <button
              onClick={() => setActiveTab("description")}
              className={`pb-3 text-sm transition-colors relative ${
                activeTab === "description"
                  ? "text-gray-900 font-medium"
                  : "text-gray-400 hover:text-gray-700"
              }`}
            >
              Description
              {activeTab === "description" && (
                <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-gray-900" />
              )}
            </button>
            <button
              onClick={() => setActiveTab("cleaning")}
              className={`pb-3 text-sm transition-colors relative ${
                activeTab === "cleaning"
                  ? "text-gray-900 font-medium"
                  : "text-gray-400 hover:text-gray-700"
              }`}
            >
              Cleaning &amp; Maintenence
              {activeTab === "cleaning" && (
                <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-gray-900" />
              )}
            </button>
          </div>

          {activeTab === "description" ? (
            <div className="text-sm text-gray-600 leading-relaxed space-y-4">
              <p>{description}</p>
              {dimensions && (
                <div>
                  <p className="text-gray-700 mb-1">Dimensions: (Diameter x Height)</p>
                  <div className="italic space-y-0.5">
                    {dimensions.split("\n").map((line, i) => (
                      <p key={i}>{line}</p>
                    ))}
                  </div>
                </div>
              )}
              {features.length > 0 && (
                <ul className="space-y-1 mt-2">
                  {features.map((f, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span>•</span>
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          ) : (
            <div className="text-sm text-gray-600 leading-relaxed">
              <p>{cleaningInstructions}</p>
            </div>
          )}
        </div>
      </div>

      {/* You May Also Like */}
      {relatedProducts.length > 0 && (
        <div>
          <h2
            className="text-center text-sm tracking-[0.25em] uppercase text-gray-800 mb-8"
            style={{ fontFamily: "var(--font-display)" }}
          >
            YOU MAY ALSO LIKE
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 md:gap-6">
            {relatedProducts.slice(0, 4).map((product) => (
              <ProductCard key={product.id} {...product} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
