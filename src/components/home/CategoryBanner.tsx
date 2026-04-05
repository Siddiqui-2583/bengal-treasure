import Link from "next/link";
import Image from "next/image";

const categories = [
  {
    name: "Area Rugs",
    href: "/collections/jute-rugs",
    image: "https://beniboonon.com/cdn/shop/collections/Lemon_Moon_-_1.50_m_2_f1ea54d5-8aef-4463-86b8-433067f28489_600x.webp?v=1757840295",
  },
  {
    name: "Doormats",
    href: "/collections/doormatsjute-doormats",
    image: "https://beniboonon.com/cdn/shop/collections/IMG_9221_600x.jpg?v=1772256648",
  },
  {
    name: "Multi-Purpose Mats",
    href: "/collections/multi-purpose-mats",
    image: "https://beniboonon.com/cdn/shop/collections/DSC09071_600x.jpg?v=1772259860",
  },
  {
    name: "Table Sets",
    href: "/collections/jute-table-sets",
    image: "https://beniboonon.com/cdn/shop/collections/Kantha_table_1_600x.jpg?v=1757840743",
  },
  {
    name: "Baskets",
    href: "/collections/baskets",
    image: "https://beniboonon.com/cdn/shop/collections/baskets_2020_600x.jpg?v=1605110144",
  },
];

export function CategoryBanner() {
  return (
    <section className="py-14 md:py-20" style={{ backgroundColor: "#f0ebe3" }}>
      <div className="max-w-6xl mx-auto px-4 md:px-8 lg:px-12">
        {/* Heading */}
        <div className="text-center mb-12">
          <p className="text-xs tracking-[0.35em] text-gray-500 uppercase mb-2">Braided Jute</p>
          <h2
            className="text-4xl md:text-5xl text-gray-800 tracking-wider"
            style={{ fontFamily: "var(--font-display, Georgia, serif)", fontWeight: 300 }}
          >
            COLLECTIONS
          </h2>
        </div>

        {/* Category grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6 md:gap-8">
          {categories.map((cat) => (
            <Link
              key={cat.name}
              href={cat.href}
              className="group flex flex-col items-center gap-3"
            >
              <div className="w-full relative overflow-hidden" style={{ aspectRatio: "4/3" }}>
                <Image
                  src={cat.image}
                  alt={cat.name}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                  sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 20vw"
                  unoptimized
                />
              </div>
              <p className="text-[11px] tracking-[0.25em] text-gray-700 uppercase font-medium text-center">
                {cat.name}
              </p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
