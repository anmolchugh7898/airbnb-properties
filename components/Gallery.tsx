import Image from "next/image";
import type { Property } from "@/lib/types";

export default function Gallery({ property }: { property: Property }) {
  const items = property.gallery;

  return (
    <section id="gallery" className="py-28 px-6 bg-[#111111]">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between mb-14 gap-4">
          <div>
            <p className="section-label mb-4">Gallery</p>
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-white leading-tight">
              Explore Every<br />
              <span className="text-[#c9a84c]">Corner</span>
            </h2>
          </div>
          <p className="text-gray-500 text-sm max-w-xs leading-relaxed">
            {property.gallery.length} curated spaces — each one designed for comfort and beauty.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {/* Large hero tile */}
          <div className="col-span-2 row-span-2 group relative overflow-hidden rounded-2xl cursor-pointer h-64 md:h-auto md:min-h-[380px]">
            <Image
              src={items[0].src}
              alt={items[0].alt}
              fill
              className="object-cover group-hover:scale-105 transition-transform duration-700"
              sizes="(max-width: 768px) 100vw, 50vw"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
            <div className="absolute inset-0 flex items-end p-6 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              <div>
                <div className="h-px w-8 bg-[#c9a84c] mb-3" />
                <p className="text-white font-medium text-sm">{items[0].alt}</p>
              </div>
            </div>
            <div className="absolute inset-0 ring-1 ring-inset ring-white/10 rounded-2xl group-hover:ring-[#c9a84c]/40 transition-all duration-300" />
          </div>

          {/* Remaining tiles */}
          {items.slice(1).map((item, i) => (
            <div
              key={i}
              className="group relative overflow-hidden rounded-2xl cursor-pointer h-36 md:h-[185px]"
            >
              <Image
                src={item.src}
                alt={item.alt}
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-700"
                sizes="(max-width: 768px) 50vw, 25vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
              <div className="absolute inset-0 flex items-end p-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <p className="text-white/90 text-xs font-medium leading-tight">{item.alt}</p>
              </div>
              <div className="absolute inset-0 ring-1 ring-inset ring-white/10 rounded-2xl group-hover:ring-[#c9a84c]/40 transition-all duration-300" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
