import Image from "next/image";
import type { Property } from "@/lib/types";
import { MapPin, Users, BedDouble, ArrowRight, Star } from "lucide-react";

export default function PropertyCard({ property }: { property: Property }) {
  return (
    <a
      href={`/properties/${property.slug}`}
      className="group block bg-white rounded-3xl overflow-hidden border border-gray-100 hover:border-[#c9a84c]/30 hover:shadow-2xl transition-all duration-300"
    >
      {/* Cover image */}
      <div className="relative overflow-hidden h-56 md:h-64">
        <Image
          src={property.coverImage}
          alt={property.name}
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-700"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />

        {/* Badges */}
        <div className="absolute top-4 left-4">
          <span className="bg-black/40 backdrop-blur-sm text-white text-xs font-medium px-3 py-1 rounded-full">
            {property.propertyType}
          </span>
        </div>
        <div className="absolute top-4 right-4 flex items-center gap-1 bg-black/40 backdrop-blur-sm rounded-full px-3 py-1">
          <Star className="w-3 h-3 fill-[#c9a84c] text-[#c9a84c]" />
          <span className="text-white text-xs font-semibold">{property.rating}</span>
        </div>

        {/* Pricing */}
        <div className="absolute bottom-4 left-4">
          <p className="text-white/60 text-xs">From</p>
          <p className="font-serif text-white font-bold text-2xl leading-none">
            {property.pricing.weekday}
            <span className="text-white/60 text-sm font-normal ml-1">/ night</span>
          </p>
        </div>
      </div>

      {/* Card body */}
      <div className="p-6">
        <div className="flex items-start justify-between gap-3 mb-3">
          <h3 className="font-serif text-xl font-bold text-[#1a1a1a] leading-tight group-hover:text-[#c9a84c] transition-colors">
            {property.name}
          </h3>
          <div className="w-8 h-8 rounded-full bg-gray-100 group-hover:bg-[#c9a84c] flex items-center justify-center flex-shrink-0 transition-colors">
            <ArrowRight className="w-4 h-4 text-gray-400 group-hover:text-white transition-colors" />
          </div>
        </div>

        <div className="flex items-center gap-1.5 text-gray-400 text-sm mb-4">
          <MapPin className="w-3.5 h-3.5 flex-shrink-0" />
          {property.location}
        </div>

        <p className="text-gray-500 text-sm leading-relaxed line-clamp-2 mb-5">
          {property.tagline}
        </p>

        <div className="flex items-center gap-4 pt-4 border-t border-gray-100">
          <div className="flex items-center gap-1.5 text-gray-500 text-xs">
            <Users className="w-3.5 h-3.5" />
            {property.capacity}
          </div>
          <div className="flex items-center gap-1.5 text-gray-500 text-xs">
            <BedDouble className="w-3.5 h-3.5" />
            {property.bedrooms} Bedrooms
          </div>
          <div className="ml-auto text-[#c9a84c] text-xs font-semibold uppercase tracking-wider opacity-0 group-hover:opacity-100 transition-opacity">
            View →
          </div>
        </div>
      </div>
    </a>
  );
}
