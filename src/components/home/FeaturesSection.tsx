import Image from "next/image";

const features = [
  {
    title: "COLLABORATE",
    description:
      "We believe in hands-on collaboration, thus we work together closely with our buyers to develop customized designs for individual markets. Working with design development has never been easier with the advanced communication tools we use.",
    image: "https://cdn.shopify.com/s/files/1/0320/8714/6541/files/BC97B55B-E1D7-4CFF-BB1C-BC612C5F8CA2_2_1.jpg?v=1706507271",
    imageAlt: "Collaboration",
    reverse: false,
  },
  {
    title: "ATTENTION TO DETAIL",
    description:
      "We are very conscious about quality, and every finished product is inspected carefully by a dedicated team. Our products have a touch of personal story, dedication and hardwork of our skilled artisans and beyond.",
    image: "https://cdn.shopify.com/s/files/1/0320/8714/6541/files/factory-mustard-blue-rug.webp?v=1693379947",
    imageAlt: "Quality attention to detail",
    reverse: true,
  },
  {
    title: "THE MODERN ART OF BRAIDING",
    description:
      "Starting the company with only hand braiding back in 1998, we have eventually expanded our production to meet demands with several different types of braiding machines. This helps us to quickly adapt to changing market trends and work with design developments.",
    image: "https://cdn.shopify.com/s/files/1/0320/8714/6541/files/Copy-of-bb-spin-braided-factory-7.webp?v=1693124116",
    imageAlt: "Braiding machines at factory",
    reverse: false,
  },
  {
    title: "100% ECO-FRIENDLY",
    description:
      "The jute yarn we obtain is 100% biodegradable and recyclable. The factory is compliant with our own biological ETP, all chemicals that we use are health-safe. With that in mind, we make sure the production processes we follow and our final products are 100% eco-friendly.",
    image: "https://cdn.shopify.com/s/files/1/0320/8714/6541/files/Picture3.webp?v=1693384845",
    imageAlt: "Eco-friendly jute products",
    reverse: true,
  },
];

export function FeaturesSection() {
  return (
    <section className="py-8">
      {features.map((feature, index) => (
        <div
          key={feature.title}
          className={`max-w-7xl mx-auto px-4 md:px-6 lg:px-12 py-12 md:py-16 grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-20 items-center ${index % 2 !== 0 ? "bg-[#f9f7f4] rounded-lg" : ""}`}
        >
          <div className={`${feature.reverse ? "lg:order-2" : ""}`}>
            <p className="text-xs font-bold tracking-[0.3em] text-amber-700 uppercase mb-4">
              {feature.title}
            </p>
            <p className="text-gray-600 leading-relaxed text-base md:text-lg">
              {feature.description}
            </p>
          </div>
          <div className={`${feature.reverse ? "lg:order-1" : ""} relative aspect-video rounded-sm overflow-hidden shadow-md`}>
            <Image
              src={feature.image}
              alt={feature.imageAlt}
              fill
              className="object-cover hover:scale-105 transition-transform duration-700"
              sizes="(max-width: 768px) 100vw, 50vw"
              unoptimized
            />
          </div>
        </div>
      ))}
    </section>
  );
}
