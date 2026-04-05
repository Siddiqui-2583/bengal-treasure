import Image from "next/image";
import Link from "next/link";

export function HeroSection() {
  return (
    <section className="relative w-full bg-[#f9f7f4] overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-12 py-12 md:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
          {/* Text */}
          <div className="order-2 lg:order-1 text-center lg:text-left">
            <p className="text-xs font-semibold tracking-[0.25em] text-amber-700 uppercase mb-4">
              Bengal Braided Rugs Limited
            </p>
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 leading-tight mb-6 tracking-tight">
              A MANUFACTURER OF DIVERSIFIED JUTE PRODUCTS
            </h1>
            <p className="text-base md:text-lg text-gray-600 leading-relaxed mb-8 max-w-xl mx-auto lg:mx-0">
              Bengal Braided Rugs Limited (BBRL) creates contemporary hand-made products out of jute – the Golden Fiber of Bangladesh. We are specialized in braided rugs, table-top products, baskets and home décor products.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center lg:justify-start">
              <Link
                href="/collections/new-arrivals"
                className="inline-flex items-center justify-center px-8 py-3 bg-gray-900 text-white text-sm font-medium tracking-wider hover:bg-gray-700 transition-colors duration-200 rounded-sm"
              >
                Shop New Arrivals
              </Link>
              <Link
                href="/pages/about-us"
                className="inline-flex items-center justify-center px-8 py-3 border border-gray-900 text-gray-900 text-sm font-medium tracking-wider hover:bg-gray-900 hover:text-white transition-colors duration-200 rounded-sm"
              >
                Our Story
              </Link>
            </div>
          </div>

          {/* Image */}
          <div className="order-1 lg:order-2 relative">
            <div className="relative aspect-[4/3] rounded-sm overflow-hidden shadow-xl">
              <Image
                src="https://cdn.shopify.com/s/files/1/0320/8714/6541/files/mustard-blue-rug-factory_c9febd47-4ed7-43ab-8844-580e760e34f8.jpg?v=1627134475"
                alt="Beni Boonon Factory - Jute Products"
                fill
                className="object-cover"
                priority
                sizes="(max-width: 768px) 100vw, 50vw"
                unoptimized
              />
            </div>
            {/* Floating badge */}
            <div className="absolute -bottom-4 -left-4 bg-amber-700 text-white px-5 py-3 shadow-lg">
              <p className="text-xs font-medium tracking-wider">EST. 1997</p>
              <p className="text-lg font-bold">25+ Years</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
