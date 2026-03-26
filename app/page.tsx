import Image from "next/image";
import { BRAND, PROPERTIES } from "@/lib/constants";
import PropertyCard from "@/components/PropertyCard";
import Navbar from "@/components/Navbar";
import WhyChooseUs from "@/components/WhyChooseUs";
import { MessageCircle, Star, ArrowRight } from "lucide-react";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        {/* ─── HERO ─────────────────────────────────────────────── */}
        <section className="relative min-h-screen flex flex-col justify-end overflow-hidden bg-[#0a0a0a]">
          {/* Background — collage of all three property hero images */}
          <div className="absolute inset-0 grid grid-cols-3">
            {PROPERTIES.map((p) => (
              <div key={p.slug} className="relative overflow-hidden">
                <Image
                  src={p.heroImage}
                  alt={p.name}
                  fill
                  className="object-cover"
                  sizes="33vw"
                  priority
                />
              </div>
            ))}
          </div>
          <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-black/90" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_30%,rgba(201,168,76,0.15)_0%,transparent_65%)]" />

          <div className="relative z-10 flex-1 flex flex-col items-center justify-center text-center px-6 pt-28 pb-12">
            <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full px-5 py-2 mb-8">
              <Star className="w-3.5 h-3.5 fill-[#c9a84c] text-[#c9a84c]" />
              <span className="text-[#e8d5a3] text-xs font-medium tracking-widest uppercase">
                Luxury Villas · India
              </span>
              <Star className="w-3.5 h-3.5 fill-[#c9a84c] text-[#c9a84c]" />
            </div>

            <h1 className="font-serif text-white text-5xl md:text-7xl lg:text-8xl font-bold leading-[1.05] mb-6 max-w-4xl">
              {BRAND.name}
            </h1>
            <p className="text-white/50 text-lg md:text-xl max-w-xl mx-auto mb-10 leading-relaxed">
              {BRAND.tagline}
            </p>

            <div className="flex flex-col sm:flex-row items-center gap-4">
              <a
                href="#properties"
                className="inline-flex items-center gap-2.5 bg-[#c9a84c] hover:bg-[#b8963e] text-white font-semibold px-9 py-4 rounded-full text-base transition-all duration-300 hover:scale-105 shadow-[0_0_40px_rgba(201,168,76,0.3)]"
              >
                Explore Properties
                <ArrowRight className="w-4 h-4" />
              </a>
              <a
                href={`https://wa.me/919876543210?text=${encodeURIComponent("Hi, I'd like to learn more about your luxury villas. Please share details.")}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-white/60 hover:text-white text-sm font-medium transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                Chat with us
              </a>
            </div>
          </div>

          {/* Stats bar */}
          <div className="relative z-10 border-t border-white/10 bg-black/30 backdrop-blur-sm">
            <div className="max-w-4xl mx-auto grid grid-cols-3 divide-x divide-white/10">
              {[
                { value: `${PROPERTIES.length}`, label: "Properties" },
                { value: "4.8★", label: "Avg Rating" },
                { value: "500+", label: "Happy Stays" },
              ].map(({ value, label }) => (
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
        </section>

        {/* ─── ABOUT BRAND ──────────────────────────────────────── */}
        <section className="py-24 px-6 bg-[#faf9f7]">
          <div className="max-w-4xl mx-auto text-center">
            <p className="section-label mb-4">Who We Are</p>
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-[#1a1a1a] leading-tight mb-6">
              Curated Escapes,<br />
              <span className="text-[#c9a84c]">Not Just Rentals</span>
            </h2>
            <div className="h-px w-12 bg-[#c9a84c] mx-auto mb-8" />
            <p className="text-gray-600 text-lg leading-[1.85] max-w-2xl mx-auto">
              {BRAND.description}
            </p>
          </div>
        </section>

        {/* ─── PROPERTIES GRID ──────────────────────────────────── */}
        <section id="properties" className="py-24 px-6 bg-[#faf9f7]">
          <div className="max-w-6xl mx-auto">
            <div className="flex flex-col md:flex-row md:items-end md:justify-between mb-14 gap-4">
              <div>
                <p className="section-label mb-4">Our Collection</p>
                <h2 className="font-serif text-4xl md:text-5xl font-bold text-[#1a1a1a] leading-tight">
                  Choose Your<br />
                  <span className="text-[#c9a84c]">Perfect Retreat</span>
                </h2>
              </div>
              <p className="text-gray-400 text-sm max-w-xs leading-relaxed">
                Each property personally vetted and managed by our team for an
                exceptional guest experience.
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {PROPERTIES.map((property) => (
                <PropertyCard key={property.slug} property={property} />
              ))}
            </div>
          </div>
        </section>

        <WhyChooseUs />

        {/* ─── FOOTER ───────────────────────────────────────────── */}
        <footer className="bg-[#0a0a0a] text-gray-500 py-12 px-6">
          <div className="max-w-6xl mx-auto">
            <div className="h-px bg-gradient-to-r from-transparent via-[#c9a84c]/40 to-transparent mb-10" />
            <div className="flex flex-col md:flex-row items-center justify-between gap-4">
              <div>
                <h3 className="font-serif text-white font-bold text-xl mb-1">
                  {BRAND.name}
                </h3>
                <p className="text-xs text-gray-700">{BRAND.copyright}</p>
              </div>
              <a
                href={`https://wa.me/919876543210?text=${encodeURIComponent("Hi, I'd like to learn more about your luxury villas.")}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-green-500/10 border border-green-500/30 text-green-400 font-medium text-sm px-5 py-2.5 rounded-full hover:bg-green-500/20 transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                Contact us on WhatsApp
              </a>
            </div>
          </div>
        </footer>
      </main>
    </>
  );
}
