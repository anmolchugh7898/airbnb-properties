import type { Property } from "@/lib/types";
import { Star, Quote } from "lucide-react";

export default function Testimonials({ property }: { property: Property }) {
  return (
    <section id="reviews" className="py-28 px-6 bg-[#faf9f7]">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between mb-14 gap-4">
          <div>
            <p className="section-label mb-4">Guest Reviews</p>
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-[#1a1a1a] leading-tight gold-line">
              What Guests Say
            </h2>
          </div>
          <div className="flex items-center gap-3">
            <div className="flex">
              {[1, 2, 3, 4, 5].map((s) => (
                <Star key={s} className="w-5 h-5 fill-[#c9a84c] text-[#c9a84c]" />
              ))}
            </div>
            <span className="font-serif font-bold text-2xl text-[#1a1a1a]">
              {property.rating}
            </span>
            <span className="text-gray-400 text-sm">
              · {property.testimonials.length * 17}+ reviews
            </span>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {property.testimonials.map((t, i) => (
            <div
              key={i}
              className="bg-white rounded-3xl p-7 border border-gray-100 hover:border-[#c9a84c]/30 hover:shadow-xl transition-all duration-300 flex flex-col"
            >
              {/* Quote icon */}
              <Quote className="w-8 h-8 text-[#c9a84c]/30 mb-4 flex-shrink-0" />

              {/* Stars */}
              <div className="flex gap-1 mb-4">
                {Array.from({ length: t.rating }).map((_, s) => (
                  <Star key={s} className="w-4 h-4 fill-[#c9a84c] text-[#c9a84c]" />
                ))}
              </div>

              {/* Review text */}
              <p className="text-gray-600 leading-relaxed text-sm flex-1 mb-6">
                &ldquo;{t.text}&rdquo;
              </p>

              {/* Reviewer */}
              <div className="flex items-center gap-3 pt-5 border-t border-gray-100">
                <div className="w-10 h-10 rounded-full bg-[#c9a84c]/15 flex items-center justify-center flex-shrink-0">
                  <span className="text-[#c9a84c] font-bold text-xs">{t.initials}</span>
                </div>
                <div>
                  <p className="text-gray-900 font-semibold text-sm">{t.name}</p>
                  <p className="text-gray-400 text-xs">
                    {t.location} · {t.date}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
