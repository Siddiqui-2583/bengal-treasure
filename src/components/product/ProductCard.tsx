"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";

interface ProductCardProps {
  id: string;
  name: string;
  price: string;
  image: string;
  hoverImage?: string;
  href: string;
}

export function ProductCard({ name, price, image, hoverImage, href }: ProductCardProps) {
  const [hovered, setHovered] = useState(false);

  return (
    <Link
      href={href}
      className="group block"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <div className="overflow-hidden bg-gray-50 aspect-square relative rounded-sm mb-3">
        <Image
          src={hovered && hoverImage ? hoverImage : image}
          alt={name}
          fill
          className="object-cover transition-all duration-500 group-hover:scale-105"
          sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
          unoptimized
        />
      </div>
      <div className="space-y-1">
        <h3 className="text-sm font-medium text-gray-800 group-hover:text-gray-600 transition-colors line-clamp-1 tracking-wide">
          {name}
        </h3>
        <p className="text-sm text-gray-600">{price}</p>
      </div>
    </Link>
  );
}
