"use client";

import type { Property } from "@/lib/types";
import { getPropertyWhatsAppUrl } from "@/lib/constants";
import { MessageCircle, PhoneCall } from "lucide-react";

interface CTAProps {
  property: Property;
  variant?: "section" | "sticky";
}

export default function CTA({ property, variant = "section" }: CTAProps) {
  if (variant === "sticky") {
    return (
      <div className="fixed bottom-0 left-0 right-0 z-50 md:hidden">
        <div className="bg-white/95 backdrop-blur-md border-t border-gray-100 p-3 shadow-2xl">
          <a
            href={getPropertyWhatsAppUrl(property)}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 bg-green-500 hover:bg-green-600 text-white font-semibold w-full py-3.5 rounded-2xl text-sm transition-colors shadow-lg"
          >
            <MessageCircle className="w-4 h-4" />
            Book Now on WhatsApp
          </a>
        </div>
      </div>
    );
  }

  return (
    <section className="relative py-28 px-6 bg-[#faf9f7] overflow-hidden">
      <div className="max-w-5xl mx-auto">
        <div className="relative rounded-[32px] bg-[#1a1208] overflow-hidden px-8 py-16 md:px-16 md:py-20 text-center">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_100%,rgba(201,168,76,0.2)_0%,transparent_60%)]" />
          <div
            className="absolute inset-0 opacity-[0.03]"
            style={{
              backgroundImage: `radial-gradient(circle, rgba(255,255,255,0.8) 1px, transparent 1px)`,
              backgroundSize: "28px 28px",
            }}
          />
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-16 h-px bg-gradient-to-r from-transparent via-[#c9a84c] to-transparent" />

          <div className="relative">
            <p className="section-label mb-5 text-[#c9a84c]">Ready to Book?</p>
            <h2 className="font-serif text-4xl md:text-6xl font-bold text-white leading-tight mb-6">
              Your Dream Stay<br />
              <span className="text-[#c9a84c]">Awaits You</span>
            </h2>
            <p className="text-white/50 text-lg max-w-lg mx-auto mb-10 leading-relaxed">
              Message us on WhatsApp to check availability or ask any questions.
              We respond within minutes.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <a
                href={getPropertyWhatsAppUrl(property)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 bg-green-500 hover:bg-green-400 text-white font-semibold px-10 py-4 rounded-full text-base transition-all duration-300 shadow-[0_0_40px_rgba(74,222,128,0.3)] hover:shadow-[0_0_60px_rgba(74,222,128,0.5)] hover:scale-105"
              >
                <MessageCircle className="w-5 h-5" />
                Book Now on WhatsApp
              </a>
              <a
                href={`tel:${property.contactPhone}`}
                className="inline-flex items-center gap-2 text-white/60 hover:text-white font-medium text-sm transition-colors"
              >
                <PhoneCall className="w-4 h-4" />
                {property.contactPhone}
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
