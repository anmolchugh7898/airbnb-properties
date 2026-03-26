import type { Property } from "@/lib/types";
import {
  Wifi, Wind, UtensilsCrossed, Waves, Tv, Car,
  Flame, Coffee, Shirt, Shield, Trees, Sunset, LucideIcon,
} from "lucide-react";

const iconMap: Record<string, LucideIcon> = {
  Wifi, Wind, UtensilsCrossed, Waves, Tv, Car,
  Flame, Coffee, Shirt, Shield, Trees, Sunset,
};

export default function Amenities({ property }: { property: Property }) {
  const half = Math.ceil(property.amenities.length / 2);
  const col1 = property.amenities.slice(0, half);
  const col2 = property.amenities.slice(half);

  return (
    <section id="amenities" className="py-28 px-6 bg-[#faf9f7]">
      <div className="max-w-6xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-start">
          <div className="lg:sticky lg:top-28">
            <p className="section-label mb-4">Amenities</p>
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-[#1a1a1a] leading-tight mb-6 gold-line">
              Everything<br />
              You&apos;ll Need
            </h2>
            <p className="text-gray-500 text-lg leading-relaxed max-w-sm mt-8">
              From high-speed WiFi to a firepit under the stars — every detail
              is covered so you can simply unwind.
            </p>
            <div className="mt-12 hidden lg:block">
              <span className="font-serif text-[120px] font-bold text-gray-100 leading-none select-none">
                {property.amenities.length}
              </span>
              <p className="text-gray-400 text-sm -mt-4 ml-1">amenities included</p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-0">
            {[col1, col2].map((col, ci) => (
              <ul key={ci} className="divide-y divide-gray-100">
                {col.map(({ icon, label }) => {
                  const Icon = iconMap[icon];
                  return (
                    <li key={label} className="flex items-center gap-4 py-4 group">
                      <div className="w-9 h-9 rounded-lg bg-[#c9a84c]/10 flex items-center justify-center flex-shrink-0 group-hover:bg-[#c9a84c]/20 transition-colors">
                        {Icon && <Icon className="w-4 h-4 text-[#c9a84c]" />}
                      </div>
                      <span className="text-gray-700 font-medium text-sm">{label}</span>
                    </li>
                  );
                })}
              </ul>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
