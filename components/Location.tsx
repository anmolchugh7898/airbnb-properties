import type { Property } from "@/lib/types";
import { MapPin, Navigation, Clock, Car } from "lucide-react";

export default function Location({ property }: { property: Property }) {
  const distances = [
    { icon: Car, label: "From Mumbai", value: "~2 hrs via expressway" },
    { icon: Car, label: "From Pune", value: "~1.5 hrs via expressway" },
    { icon: Clock, label: "Nearest Town", value: `${property.location}, 5 min` },
  ];

  return (
    <section id="location" className="py-28 px-6 bg-[#faf9f7]">
      <div className="max-w-6xl mx-auto">
        <div className="mb-14">
          <p className="section-label mb-4">Location</p>
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-[#1a1a1a] leading-tight gold-line">
            Find Your Way Here
          </h2>
        </div>

        <div className="grid lg:grid-cols-5 gap-8 items-start">
          <div className="lg:col-span-3 rounded-3xl overflow-hidden shadow-2xl h-72 md:h-[420px] ring-1 ring-gray-200">
            <iframe
              src={property.mapEmbedUrl}
              width="100%"
              height="100%"
              style={{ border: 0, filter: "contrast(1.05) saturate(0.9)" }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title={`Map: ${property.name}`}
            />
          </div>

          <div className="lg:col-span-2 space-y-5">
            <div className="bg-[#1a1a1a] rounded-3xl p-7 text-white">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-[#c9a84c]/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <MapPin className="w-5 h-5 text-[#c9a84c]" />
                </div>
                <div>
                  <p className="text-white/50 text-xs uppercase tracking-widest mb-1">Address</p>
                  <p className="text-white font-semibold text-base leading-snug">
                    {property.location}
                  </p>
                </div>
              </div>
            </div>

            {distances.map(({ icon: Icon, label, value }) => (
              <div
                key={label}
                className="flex items-center gap-4 p-5 bg-white rounded-2xl border border-gray-100 hover:border-[#c9a84c]/30 transition-colors"
              >
                <div className="w-9 h-9 rounded-lg bg-[#c9a84c]/10 flex items-center justify-center flex-shrink-0">
                  <Icon className="w-4 h-4 text-[#c9a84c]" />
                </div>
                <div>
                  <p className="text-gray-400 text-xs">{label}</p>
                  <p className="text-gray-900 font-semibold text-sm">{value}</p>
                </div>
              </div>
            ))}

            <a
              href={`https://maps.google.com/?q=${encodeURIComponent(property.location)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 w-full py-3.5 rounded-2xl border-2 border-[#c9a84c] text-[#c9a84c] font-semibold text-sm hover:bg-[#c9a84c] hover:text-white transition-all duration-200"
            >
              <Navigation className="w-4 h-4" />
              Get Directions
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
