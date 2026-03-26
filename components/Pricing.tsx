import type { Property } from "@/lib/types";
import { getPropertyWhatsAppUrl } from "@/lib/constants";
import { MessageCircle, Check, Moon, Sun } from "lucide-react";

const included = [
  "All amenities included",
  "Private pool access",
  "Dedicated parking",
  "24/7 property support",
  "Welcome refreshments",
  "Linens & towels",
];

export default function Pricing({ property }: { property: Property }) {
  return (
    <section id="pricing" className="py-28 px-6 bg-[#0d0d0d] relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_0%,rgba(201,168,76,0.12)_0%,transparent_65%)]" />

      <div className="relative max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <p className="section-label mb-4">Pricing</p>
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-white leading-tight">
            Simple, Transparent Rates
          </h2>
          <div className="h-px w-12 bg-[#c9a84c] mx-auto mt-5" />
        </div>

        <div className="grid md:grid-cols-2 gap-6 max-w-3xl mx-auto mb-12">
          <div className="rounded-3xl border border-white/10 bg-white/5 backdrop-blur-sm p-8 hover:border-[#c9a84c]/30 transition-all duration-300">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center">
                <Sun className="w-5 h-5 text-white/70" />
              </div>
              <div>
                <p className="text-white font-semibold">Weekday</p>
                <p className="text-white/40 text-xs">Monday — Thursday</p>
              </div>
            </div>
            <div className="flex items-baseline gap-1.5">
              <span className="font-serif text-5xl font-bold text-white">
                {property.pricing.weekday}
              </span>
              <span className="text-white/40 text-sm">/&nbsp;night</span>
            </div>
          </div>

          <div className="relative rounded-3xl bg-gradient-to-br from-[#c9a84c] to-[#9a7a2e] p-8 overflow-hidden">
            <div className="absolute top-4 right-4 bg-black/20 text-white text-[10px] font-bold px-3 py-1 rounded-full tracking-widest uppercase">
              Popular
            </div>
            <div className="absolute -bottom-8 -right-8 w-40 h-40 rounded-full bg-white/10" />
            <div className="flex items-center gap-3 mb-6 relative">
              <div className="w-10 h-10 rounded-xl bg-black/20 flex items-center justify-center">
                <Moon className="w-5 h-5 text-white" />
              </div>
              <div>
                <p className="text-white font-semibold">Weekend</p>
                <p className="text-white/70 text-xs">Friday — Sunday</p>
              </div>
            </div>
            <div className="relative flex items-baseline gap-1.5">
              <span className="font-serif text-5xl font-bold text-white">
                {property.pricing.weekend}
              </span>
              <span className="text-white/70 text-sm">/&nbsp;night</span>
            </div>
          </div>
        </div>

        <div className="max-w-3xl mx-auto rounded-3xl border border-white/10 bg-white/5 p-8 mb-12">
          <p className="text-white/60 text-xs uppercase tracking-widest font-medium mb-5">
            What&apos;s included in every stay
          </p>
          <div className="grid sm:grid-cols-2 gap-3">
            {included.map((item) => (
              <div key={item} className="flex items-center gap-3">
                <div className="w-5 h-5 rounded-full bg-[#c9a84c]/20 flex items-center justify-center flex-shrink-0">
                  <Check className="w-3 h-3 text-[#c9a84c]" />
                </div>
                <span className="text-white/70 text-sm">{item}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="text-center">
          <a
            href={getPropertyWhatsAppUrl(property)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 bg-green-500 hover:bg-green-400 text-white font-semibold px-10 py-4 rounded-full text-base transition-all duration-200 shadow-[0_0_40px_rgba(74,222,128,0.25)] hover:shadow-[0_0_60px_rgba(74,222,128,0.45)] hover:scale-105"
          >
            <MessageCircle className="w-5 h-5" />
            Check Availability on WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
}
