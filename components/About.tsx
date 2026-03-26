import type { Property } from "@/lib/types";
import { MapPin, Users, Home, ArrowRight } from "lucide-react";

export default function About({ property }: { property: Property }) {
  const highlights = [
    { icon: MapPin, label: "Location", value: property.location },
    { icon: Users, label: "Capacity", value: property.capacity },
    { icon: Home, label: "Property Type", value: property.propertyType },
  ];

  return (
    <section id="about" className="py-28 px-6 bg-[#faf9f7] overflow-hidden">
      <div className="max-w-6xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          <div>
            <p className="section-label mb-4">About the Property</p>
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-[#1a1a1a] leading-tight gold-line mb-10">
              Welcome to<br />
              <span className="text-[#c9a84c]">{property.name}</span>
            </h2>
            <p className="text-gray-600 text-lg leading-[1.85] mb-8">
              {property.description}
            </p>
            <a
              href="#gallery"
              className="inline-flex items-center gap-2 text-[#c9a84c] font-semibold text-sm hover:gap-3 transition-all duration-200 group"
            >
              View the gallery
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </a>
          </div>

          <div className="space-y-4 lg:pl-8">
            {highlights.map(({ icon: Icon, label, value }) => (
              <div
                key={label}
                className="group flex items-center gap-6 p-6 bg-white rounded-2xl border border-gray-100 hover:border-[#c9a84c]/40 hover:shadow-lg transition-all duration-300"
              >
                <div className="w-14 h-14 rounded-xl bg-[#c9a84c]/10 flex items-center justify-center flex-shrink-0 group-hover:bg-[#c9a84c]/20 transition-colors">
                  <Icon className="w-6 h-6 text-[#c9a84c]" />
                </div>
                <div>
                  <p className="text-xs text-gray-400 uppercase tracking-widest font-medium mb-0.5">
                    {label}
                  </p>
                  <p className="text-gray-900 font-semibold text-base">{value}</p>
                </div>
                <div className="ml-auto text-gray-200 group-hover:text-[#c9a84c] transition-colors">
                  <ArrowRight className="w-4 h-4" />
                </div>
              </div>
            ))}

            <blockquote className="mt-6 p-6 bg-[#1a1a1a] rounded-2xl">
              <p className="font-serif text-white text-lg italic leading-relaxed">
                &ldquo;Every detail crafted for your perfect escape.&rdquo;
              </p>
              <div className="mt-3 h-0.5 w-10 bg-[#c9a84c]" />
            </blockquote>
          </div>
        </div>
      </div>
    </section>
  );
}
