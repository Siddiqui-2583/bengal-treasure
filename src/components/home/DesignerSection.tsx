import Image from "next/image";
import Link from "next/link";

export function DesignerSection() {
  return (
    <section className="py-16 md:py-24 bg-[#1a1a1a] text-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Images */}
          <div className="grid grid-cols-2 gap-3">
            <div className="aspect-square relative rounded-sm overflow-hidden">
              <Image
                src="https://cdn.shopify.com/s/files/1/0320/8714/6541/files/BC97B55B-E1D7-4CFF-BB1C-BC612C5F8CA2_2_1.jpg?v=1706507271"
                alt="Designer rug collaboration"
                fill
                className="object-cover hover:scale-105 transition-transform duration-700"
                sizes="25vw"
                unoptimized
              />
            </div>
            <div className="aspect-square relative rounded-sm overflow-hidden mt-8">
              <Image
                src="https://cdn.shopify.com/s/files/1/0320/8714/6541/files/IMG_7475_1.jpg?v=1706506156"
                alt="Designer jute rug"
                fill
                className="object-cover hover:scale-105 transition-transform duration-700"
                sizes="25vw"
                unoptimized
              />
            </div>
          </div>

          {/* Text */}
          <div>
            <p className="text-xs font-bold tracking-[0.3em] text-amber-400 uppercase mb-4">
              DESIGNER RUGS
            </p>
            <h2 className="text-3xl md:text-4xl font-bold mb-6 leading-tight">
              Beni Boonon × WOTH Collectables
            </h2>
            <p className="text-gray-300 leading-relaxed text-base md:text-lg mb-8">
              Jute is nature. To revive the glory of golden fibers, Beni Boonon × WOTH Collectables presents a new designer collection crafted entirely from organic jute from Bangladesh, designed by Mary Hessing.
            </p>
            <Link
              href="/collections/jute-rugs"
              className="inline-flex items-center justify-center px-8 py-3 bg-amber-700 text-white text-sm font-medium tracking-wider hover:bg-amber-600 transition-colors duration-200 rounded-sm"
            >
              Explore Collection
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
