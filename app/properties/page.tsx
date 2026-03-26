import { BRAND, PROPERTIES } from "@/lib/constants";
import PropertyCard from "@/components/PropertyCard";
import Navbar from "@/components/Navbar";
import { ArrowLeft } from "lucide-react";

export const metadata = {
  title: `All Properties | ${BRAND.name}`,
  description: BRAND.description,
};

export default function PropertiesPage() {
  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-[#faf9f7]">
        {/* Header */}
        <section className="pt-32 pb-16 px-6 bg-[#111111] relative overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_100%,rgba(201,168,76,0.1)_0%,transparent_60%)]" />
          <div className="relative max-w-6xl mx-auto">
            <a
              href="/"
              className="inline-flex items-center gap-2 text-gray-500 hover:text-[#c9a84c] text-sm font-medium transition-colors mb-8"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to Home
            </a>
            <p className="section-label mb-4">Our Collection</p>
            <h1 className="font-serif text-4xl md:text-6xl font-bold text-white leading-tight">
              All Properties
            </h1>
            <div className="h-px w-12 bg-[#c9a84c] mt-5" />
            <p className="text-gray-500 text-lg mt-6 max-w-lg leading-relaxed">
              {PROPERTIES.length} handpicked villas across Maharashtra&apos;s
              finest destinations.
            </p>
          </div>
        </section>

        {/* Grid */}
        <section className="py-20 px-6">
          <div className="max-w-6xl mx-auto">
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {PROPERTIES.map((property) => (
                <PropertyCard key={property.slug} property={property} />
              ))}
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
