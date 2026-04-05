import Image from "next/image";

export function VisionMissionSection() {
  return (
    <section className="py-16 md:py-24 bg-[#f9f7f4]">
      <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <div className="space-y-10">
            <div>
              <p className="text-xs font-bold tracking-[0.3em] text-amber-700 uppercase mb-3">VISION</p>
              <p className="text-gray-700 leading-relaxed text-base md:text-lg">
                To revive the glory of Bangladesh&apos;s golden fiber with unique design collections made entirely from organic jute. Promote the use of jute diversified products both in local market and international markets.
              </p>
            </div>
            <div className="w-12 h-px bg-amber-700" />
            <div>
              <p className="text-xs font-bold tracking-[0.3em] text-amber-700 uppercase mb-3">MISSION</p>
              <p className="text-gray-700 leading-relaxed text-base md:text-lg">
                To empower and support a dedicated group of artisans, especially women of the villages near our factory and consequently all over Bangladesh.
              </p>
            </div>
          </div>

          <div className="relative aspect-[4/3] rounded-sm overflow-hidden shadow-xl">
            <Image
              src="https://cdn.shopify.com/s/files/1/0320/8714/6541/files/DJI_0443-_1.webp?v=1693387063"
              alt="Aerial view of factory"
              fill
              className="object-cover hover:scale-105 transition-transform duration-700"
              sizes="(max-width: 768px) 100vw, 50vw"
              unoptimized
            />
          </div>
        </div>
      </div>
    </section>
  );
}
