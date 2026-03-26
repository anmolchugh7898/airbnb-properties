"use client";

import Image from "next/image";
import type { Property } from "@/lib/types";
import { getPropertyWhatsAppUrl } from "@/lib/constants";
import { MessageCircle, Star, ChevronDown } from "lucide-react";

export default function Hero({ property }: { property: Property }) {
  const stats = [
    { value: property.capacity.split(" ")[0], label: "Guests" },
    { value: `${property.rating}★`, label: "Rating" },
    { value: `${property.bedrooms}`, label: "Bedrooms" },
    { value: property.distanceToHighway, label: "To Highway" },
  ];

  return (
    <section
      id="hero"
      className="relative w-full min-h-screen flex flex-col justify-end overflow-hidden"
    >
      {/* Hero image */}
      <Image
        src={property.heroImage}
        alt={property.name}
        fill
        priority
        className="object-cover"
        sizes="100vw"
      />

      {/* Dark gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/30 to-black/80" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_60%_40%,rgba(201,168,76,0.12)_0%,transparent_60%)]" />

      {/* Content */}
      <div className="relative z-10 flex-1 flex flex-col items-center justify-center text-center px-6 pt-24 pb-8">
        <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full px-5 py-2 mb-8">
          <Star className="w-3.5 h-3.5 fill-[#c9a84c] text-[#c9a84c]" />
          <span className="text-[#e8d5a3] text-xs font-medium tracking-widest uppercase">
            {property.location}
          </span>
          <Star className="w-3.5 h-3.5 fill-[#c9a84c] text-[#c9a84c]" />
        </div>

        <h1 className="font-serif text-white text-5xl md:text-7xl lg:text-8xl font-bold leading-[1.05] mb-6 max-w-4xl drop-shadow-lg">
          {property.name}
        </h1>
        <p className="text-white/80 text-lg md:text-xl max-w-lg mx-auto mb-10 leading-relaxed drop-shadow">
          {property.tagline}
        </p>

        <div className="flex flex-col sm:flex-row items-center gap-4">
          <a
            href={getPropertyWhatsAppUrl(property)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2.5 bg-green-500 hover:bg-green-400 text-white font-semibold px-9 py-4 rounded-full text-base transition-all duration-300 shadow-[0_0_40px_rgba(74,222,128,0.3)] hover:shadow-[0_0_60px_rgba(74,222,128,0.5)] hover:scale-105"
          >
            <MessageCircle className="w-5 h-5" />
            Book Now on WhatsApp
          </a>
          <a
            href="#about"
            className="text-white/70 hover:text-white text-sm font-medium transition-colors underline underline-offset-4"
          >
            Explore the property
          </a>
        </div>
      </div>

      {/* Stats bar */}
      <div className="relative z-10 border-t border-white/10 bg-black/40 backdrop-blur-sm">
        <div className="max-w-4xl mx-auto grid grid-cols-4 divide-x divide-white/10">
          {stats.map(({ value, label }) => (
            <div key={label} className="py-5 text-center">
              <p className="text-[#c9a84c] font-serif font-bold text-2xl md:text-3xl">
                {value}
              </p>
              <p className="text-white/50 text-xs uppercase tracking-wider mt-0.5">
                {label}
              </p>
            </div>
          ))}
        </div>
      </div>

      <a
        href="#about"
        className="absolute bottom-28 md:bottom-24 right-8 z-10 hidden md:flex flex-col items-center gap-1 text-white/40 hover:text-white/70 transition-colors"
      >
        <ChevronDown className="w-5 h-5 animate-bounce" />
      </a>
    </section>
  );
}
