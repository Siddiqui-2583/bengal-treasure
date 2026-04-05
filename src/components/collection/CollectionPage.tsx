"use client";

import { useState } from "react";
import { ProductCard } from "@/components/product/ProductCard";

interface Product {
  id: string;
  name: string;
  price: string;
  image: string;
  hoverImage?: string;
  href: string;
  category: string;
}

interface CollectionPageProps {
  title: string;
  description: string;
  products: Product[];
  categories: string[];
}

export function CollectionPage({ title, description, products, categories }: CollectionPageProps) {
  const [activeCategory, setActiveCategory] = useState("All products");

  const filtered = activeCategory === "All products"
    ? products
    : products.filter((p) => p.category === activeCategory);

  return (
    <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-12 py-10 md:py-14">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-3">{title}</h1>
        <p className="text-gray-500 max-w-2xl leading-relaxed">{description}</p>
      </div>

      {/* Category filter */}
      {categories.length > 1 && (
        <div className="mb-8 flex flex-wrap gap-2">
          {["All products", ...categories].map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-1.5 text-sm rounded-full border transition-all duration-200 ${
                activeCategory === cat
                  ? "bg-gray-900 text-white border-gray-900"
                  : "bg-white text-gray-600 border-gray-300 hover:border-gray-600 hover:text-gray-900"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      )}

      {/* Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
        {filtered.map((product) => (
          <ProductCard key={product.id} {...product} />
        ))}
      </div>

      {filtered.length === 0 && (
        <div className="text-center py-20 text-gray-400">
          No products found in this category.
        </div>
      )}
    </div>
  );
}
