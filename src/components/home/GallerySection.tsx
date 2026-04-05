import Image from "next/image";
import Link from "next/link";
import { ExternalLink } from "lucide-react";
import { galleryImages } from "@/lib/data";

export function GallerySection() {
  return (
    <section className="py-16 md:py-20 bg-[#f9f7f4]">
      <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-12">
        <div className="text-center mb-10">
          <p className="text-xs font-bold tracking-[0.3em] text-amber-700 uppercase mb-3">
            Instagram
          </p>
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900">
            Follow Us{" "}
            <Link
              href="https://instagram.com/beniboonon"
              target="_blank"
              className="text-amber-700 hover:text-amber-600 transition-colors"
            >
              @beniboonon
            </Link>
          </h2>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-7 gap-2">
          {galleryImages.map((img, idx) => (
            <Link
              key={idx}
              href="https://instagram.com/beniboonon"
              target="_blank"
              className="group relative aspect-square overflow-hidden rounded-sm bg-gray-200"
            >
              <Image
                src={img.src}
                alt={img.alt}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-110"
                sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 14vw"
                unoptimized
              />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-colors duration-300 flex items-center justify-center">
                <ExternalLink className="w-5 h-5 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
