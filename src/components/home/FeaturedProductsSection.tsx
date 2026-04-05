import Link from "next/link";
import Image from "next/image";
import { newArrivalsProducts, areaRugProducts } from "@/lib/data";

// Upscale Shopify thumbnail URLs from 150px to 600px
function upscale(url: string) {
  return url.replace(/_150x\.(jpg|webp|png)/i, "_600x.$1");
}

function MinimalProductCard({ name, price, image, href }: {
  name: string; price: string; image: string; href: string;
}) {
  return (
    <Link href={href} className="group flex flex-col items-center text-center">
      <div className="w-full relative overflow-hidden mb-4" style={{ aspectRatio: "1/1" }}>
        <Image
          src={upscale(image)}
          alt={name}
          fill
          className="object-contain transition-transform duration-500 group-hover:scale-105"
          sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
          unoptimized
        />
      </div>
      <h3 className="text-sm text-gray-800 mb-1 tracking-wide">{name}</h3>
      <p className="text-xs text-gray-500">{price}</p>
    </Link>
  );
}

export function FeaturedProductsSection() {
  return (
    <section className="py-16 md:py-24" style={{ backgroundColor: "#f0ebe3" }}>
      <div className="max-w-6xl mx-auto px-4 md:px-8 lg:px-12">

        {/* New Arrivals */}
        <div className="mb-20">
          <h2
            className="text-center mb-12"
            style={{
              fontFamily: "var(--font-display, Georgia, serif)",
              fontWeight: 500,
              fontSize: "clamp(1.6rem, 3vw, 2.25rem)",
              letterSpacing: "0.18em",
              color: "#1a1208",
            }}
          >
            NEW ARRIVALS
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-8 md:gap-10">
            {newArrivalsProducts.slice(0, 6).map((product) => (
              <MinimalProductCard key={product.id} {...product} />
            ))}
          </div>
          <div className="text-center mt-12">
            <Link
              href="/collections/new-arrivals"
              className="inline-block px-10 py-3 text-xs tracking-[0.2em] uppercase text-white font-medium transition-opacity hover:opacity-80"
              style={{ backgroundColor: "#3c2415" }}
            >
              View All
            </Link>
          </div>
        </div>

        {/* Area Rugs */}
        <div>
          <h2
            className="text-center mb-12"
            style={{
              fontFamily: "var(--font-display, Georgia, serif)",
              fontWeight: 500,
              fontSize: "clamp(1.6rem, 3vw, 2.25rem)",
              letterSpacing: "0.18em",
              color: "#1a1208",
            }}
          >
            AREA RUGS
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-8 md:gap-10">
            {areaRugProducts.slice(0, 6).map((product) => (
              <MinimalProductCard key={product.id} {...product} />
            ))}
          </div>
          <div className="text-center mt-12">
            <Link
              href="/collections/jute-rugs"
              className="inline-block px-10 py-3 text-xs tracking-[0.2em] uppercase text-white font-medium transition-opacity hover:opacity-80"
              style={{ backgroundColor: "#3c2415" }}
            >
              View All
            </Link>
          </div>
        </div>

      </div>
    </section>
  );
}
