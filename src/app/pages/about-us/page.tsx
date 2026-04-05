import Image from "next/image";
import Link from "next/link";

export default function AboutUsPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-12 py-12 md:py-20">
      {/* Hero */}
      <div className="text-center mb-16">
        <p className="text-xs font-bold tracking-[0.3em] text-amber-700 uppercase mb-3">About Us</p>
        <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6 leading-tight">
          The Golden Fiber of Bangladesh
        </h1>
        <p className="text-gray-500 max-w-2xl mx-auto leading-relaxed text-lg">
          Best Carpet &amp; Rugs Manufacturer in BD. Here to revive the glory of golden fiber, Beni Boonon brings to you unique designer collections made entirely from organic Bangladeshi jute.
        </p>
      </div>

      {/* Main image */}
      <div className="relative aspect-[21/9] rounded-sm overflow-hidden mb-20 shadow-xl">
        <Image
          src="https://cdn.shopify.com/s/files/1/0320/8714/6541/files/mustard-blue-rug-factory_c9febd47-4ed7-43ab-8844-580e760e34f8.jpg?v=1627134475"
          alt="Beni Boonon Factory"
          fill
          className="object-cover"
          priority
          unoptimized
        />
      </div>

      {/* Factory & Women */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center mb-20">
        <div className="relative aspect-[3/4] rounded-sm overflow-hidden shadow-lg">
          <Image
            src="https://cdn.shopify.com/s/files/1/0320/8714/6541/files/bb-factory-2_99835a29-5776-4072-8ec5-df0b1d1a223e.jpg?v=1692862452"
            alt="Factory workers"
            fill
            className="object-cover"
            unoptimized
          />
        </div>
        <div>
          <p className="text-xs font-bold tracking-[0.3em] text-amber-700 uppercase mb-4">Our People</p>
          <h2 className="text-3xl font-bold text-gray-900 mb-6">Empowering Women Artisans</h2>
          <p className="text-gray-600 leading-relaxed mb-4">
            Over 90 percent of our employees are women from rural areas who have been trained on the job and are now highly skilled artisans.
          </p>
          <p className="text-gray-600 leading-relaxed mb-4">
            Their contribution has supported the company to grow from a small cottage industry that started in 1997 to an industry employing over 400 hundred of empowered self-reliant women.
          </p>
          <div className="mt-8 grid grid-cols-2 gap-4">
            <div className="bg-amber-50 rounded-sm p-5 text-center">
              <p className="text-3xl font-bold text-amber-800">400+</p>
              <p className="text-sm text-gray-500 mt-1">Women Artisans</p>
            </div>
            <div className="bg-amber-50 rounded-sm p-5 text-center">
              <p className="text-3xl font-bold text-amber-800">1997</p>
              <p className="text-sm text-gray-500 mt-1">Established</p>
            </div>
          </div>
        </div>
      </div>

      {/* Features grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-20">
        {[
          {
            title: "COLLABORATE",
            body: "We believe in hands-on collaboration, thus we work together closely with our buyers to develop customized designs for individual markets.",
            image: "https://cdn.shopify.com/s/files/1/0320/8714/6541/files/BC97B55B-E1D7-4CFF-BB1C-BC612C5F8CA2_2_1.jpg?v=1706507271",
          },
          {
            title: "ATTENTION TO DETAIL",
            body: "We are very conscious about quality, and every finished product is inspected carefully by a dedicated team.",
            image: "https://cdn.shopify.com/s/files/1/0320/8714/6541/files/factory-mustard-blue-rug.webp?v=1693379947",
          },
          {
            title: "THE MODERN ART OF BRAIDING",
            body: "Starting with only hand braiding back in 1998, we have expanded our production with several different types of braiding machines.",
            image: "https://cdn.shopify.com/s/files/1/0320/8714/6541/files/Copy-of-bb-spin-braided-factory-7.webp?v=1693124116",
          },
          {
            title: "100% ECO-FRIENDLY",
            body: "The jute yarn we obtain is 100% biodegradable and recyclable. Our factory is compliant with our own biological ETP.",
            image: "https://cdn.shopify.com/s/files/1/0320/8714/6541/files/Picture3.webp?v=1693384845",
          },
        ].map((item) => (
          <div key={item.title} className="group overflow-hidden rounded-sm bg-gray-50 flex flex-col">
            <div className="relative aspect-video overflow-hidden">
              <Image
                src={item.image}
                alt={item.title}
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-700"
                unoptimized
              />
            </div>
            <div className="p-6">
              <p className="text-xs font-bold tracking-[0.25em] text-amber-700 uppercase mb-2">{item.title}</p>
              <p className="text-gray-600 leading-relaxed">{item.body}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Vision & Mission */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-20">
        <div className="bg-[#1a1a1a] text-white rounded-sm p-8 md:p-10">
          <p className="text-xs font-bold tracking-[0.3em] text-amber-400 uppercase mb-4">VISION</p>
          <p className="text-gray-200 leading-relaxed text-lg">
            To revive the glory of Bangladesh&apos;s golden fiber with unique design collections made entirely from organic jute. Promote the use of jute diversified products both in local market and international markets.
          </p>
        </div>
        <div className="bg-amber-700 text-white rounded-sm p-8 md:p-10">
          <p className="text-xs font-bold tracking-[0.3em] text-amber-200 uppercase mb-4">MISSION</p>
          <p className="text-amber-50 leading-relaxed text-lg">
            To empower and support a dedicated group of artisans, especially women of the villages near our factory and consequently all over Bangladesh.
          </p>
        </div>
      </div>

      {/* Trade affiliations */}
      <div className="bg-gray-50 rounded-sm p-8 md:p-12 mb-20">
        <div className="flex flex-col md:flex-row gap-8 items-start">
          <Image
            src="https://cdn.shopify.com/s/files/1/0320/8714/6541/files/Business_Card_logo.png?v=1737975074"
            alt="Business Card Logo"
            width={100}
            height={100}
            className="object-contain flex-shrink-0"
            unoptimized
          />
          <div>
            <p className="text-xs font-bold tracking-[0.3em] text-amber-700 uppercase mb-4">TRADE &amp; GOVERNMENT BODY AFFILIATION</p>
            <ul className="space-y-2 text-gray-600">
              <li>• Enlisted at EPB, Bangladesh</li>
              <li className="font-semibold text-gray-800 mt-3">• Member of:</li>
              <li className="pl-5">• JDPC (Jute Diversification Promotion Centre)</li>
              <li className="pl-5">• Bangladesh Jute Mills Association</li>
              <li className="pl-5">• Bangladesh Jute Goods Association</li>
              <li className="pl-5">• Bangladesh Chamber of Industries</li>
              <li className="pl-5">• Bangla Craft</li>
            </ul>
          </div>
        </div>
      </div>

      {/* Awards */}
      <div className="mb-20">
        <p className="text-xs font-bold tracking-[0.3em] text-amber-700 uppercase mb-6">ACHIEVEMENTS / AWARDS</p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="border border-gray-100 rounded-sm p-6 hover:border-amber-200 transition-colors">
            <p className="text-amber-700 font-bold text-xl mb-2">2016</p>
            <p className="text-gray-700">Winner of Best Agricultural Export category of Agro Award given by Standard Chartered Bank Limited of Bangladesh.</p>
          </div>
          <div className="border border-gray-100 rounded-sm p-6 hover:border-amber-200 transition-colors">
            <p className="text-amber-700 font-bold text-xl mb-2">2022</p>
            <p className="text-gray-700">Winner of &apos;Most Eco-friendly Brand of the Year by Jury&apos; award organized by SHAPE presents Bangladesh Brand &amp; Designer Awards 2022.</p>
          </div>
        </div>
      </div>

      {/* CTA */}
      <div className="text-center bg-[#f9f7f4] rounded-sm p-12">
        <h3 className="text-2xl font-bold text-gray-900 mb-4">Ready to explore our collection?</h3>
        <p className="text-gray-500 mb-8">Discover our range of handcrafted jute products.</p>
        <Link
          href="/collections/new-arrivals"
          className="inline-flex items-center justify-center px-10 py-3 bg-gray-900 text-white text-sm font-medium tracking-wider hover:bg-gray-700 transition-colors rounded-sm"
        >
          Shop Now
        </Link>
      </div>
    </div>
  );
}
