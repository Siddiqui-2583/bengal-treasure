import Image from "next/image";
import Link from "next/link";

export function AffiliationSection() {
  return (
    <section className="py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-start">
          {/* Affiliations */}
          <div>
            <div className="flex items-start gap-6 mb-8">
              <Image
                src="https://cdn.shopify.com/s/files/1/0320/8714/6541/files/Business_Card_logo.png?v=1737975074"
                alt="Business Card Logo"
                width={80}
                height={80}
                className="object-contain flex-shrink-0"
                style={{ width: 80, height: "auto" }}
                unoptimized
              />
              <div>
                <p className="text-xs font-bold tracking-[0.3em] text-amber-700 uppercase mb-3">
                  TRADE &amp; GOVERNMENT BODY AFFILIATION
                </p>
                <ul className="space-y-1.5 text-gray-600 text-sm leading-relaxed">
                  <li>• Enlisted at EPB, Bangladesh</li>
                  <li className="font-medium text-gray-800 mt-3">• Member of:</li>
                  <li className="pl-4">• JDPC (Jute Diversification Promotion Centre)</li>
                  <li className="pl-4">• Bangladesh Jute Mills Association</li>
                  <li className="pl-4">• Bangladesh Jute Goods Association</li>
                  <li className="pl-4">• Bangladesh Chamber of Industries</li>
                  <li className="pl-4">• Bangla Craft</li>
                </ul>
              </div>
            </div>
          </div>

          {/* Awards */}
          <div>
            <p className="text-xs font-bold tracking-[0.3em] text-amber-700 uppercase mb-4">
              ACHIEVEMENTS / AWARDS
            </p>
            <div className="space-y-4">
              <div className="flex gap-3 items-start">
                <div className="w-2 h-2 bg-amber-700 rounded-full mt-2 flex-shrink-0" />
                <p className="text-gray-600 leading-relaxed">
                  Winner of Best Agricultural Export category of{" "}
                  <Link href="https://youtu.be/UvlBw1zI16E" target="_blank" className="text-amber-700 hover:underline">
                    Agro Award
                  </Link>{" "}
                  2016 given by Standard Chartered Bank Limited of Bangladesh.
                </p>
              </div>
              <div className="flex gap-3 items-start">
                <div className="w-2 h-2 bg-amber-700 rounded-full mt-2 flex-shrink-0" />
                <p className="text-gray-600 leading-relaxed">
                  In 2022, we won &apos;Most Eco-friendly Brand of the Year by Jury&apos; award organized by SHAPE presents Bangladesh Brand &amp; Designer Awards 2022.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 mt-8">
              <div className="aspect-square relative rounded-sm overflow-hidden">
                <Image
                  src="https://cdn.shopify.com/s/files/1/0320/8714/6541/files/ezgif.com-gif-maker.webp?v=1693388414"
                  alt="Award ceremony"
                  fill
                  className="object-cover"
                  sizes="20vw"
                  unoptimized
                />
              </div>
              <div className="aspect-square relative rounded-sm overflow-hidden">
                <Image
                  src="https://cdn.shopify.com/s/files/1/0320/8714/6541/files/IMG_1014.webp?v=1693388435"
                  alt="Award"
                  fill
                  className="object-cover"
                  sizes="20vw"
                  unoptimized
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
