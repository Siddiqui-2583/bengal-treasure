import Image from "next/image";
import Link from "next/link";

export function AboutSection() {
  return (
    <section className="py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <div className="relative">
            <div className="aspect-[3/4] relative rounded-sm overflow-hidden">
              <Image
                src="https://cdn.shopify.com/s/files/1/0320/8714/6541/files/bb-factory-2_99835a29-5776-4072-8ec5-df0b1d1a223e.jpg?v=1692862452"
                alt="Factory workers - women artisans"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 50vw"
                unoptimized
              />
            </div>
            {/* Stats overlay */}
            <div className="absolute bottom-6 right-6 bg-white/95 backdrop-blur-sm p-5 shadow-lg max-w-[180px]">
              <p className="text-3xl font-bold text-gray-900">400+</p>
              <p className="text-xs text-gray-500 mt-1 leading-snug">Empowered Women Artisans</p>
            </div>
          </div>

          <div>
            <p className="text-xs font-semibold tracking-[0.25em] text-amber-700 uppercase mb-4">
              Our People
            </p>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6 leading-tight">
              Empowering Women of Rural Bangladesh
            </h2>
            <div className="space-y-4 text-gray-600 leading-relaxed">
              <p>
                Over 90 percent of our employees are women from rural areas who have been trained on the job and are now highly skilled artisans.
              </p>
              <p>
                Their contribution has supported the company to grow from a small cottage industry that started in 1997 to an industry employing over 400 hundred of empowered self-reliant women.
              </p>
            </div>
            <Link
              href="/pages/about-us"
              className="inline-flex items-center gap-2 mt-8 text-sm font-medium text-gray-900 border-b border-gray-900 pb-0.5 hover:gap-3 transition-all duration-200"
            >
              Learn More About Us
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
