import type { Property } from "@/lib/types";
import { BRAND, getPropertyWhatsAppUrl } from "@/lib/constants";
import { MessageCircle, Mail, Phone, ArrowUpRight } from "lucide-react";

const quickLinks = [
  { label: "About", href: "#about" },
  { label: "Gallery", href: "#gallery" },
  { label: "Amenities", href: "#amenities" },
  { label: "Pricing", href: "#pricing" },
  { label: "Location", href: "#location" },
];

export default function Footer({ property }: { property: Property }) {
  return (
    <footer className="bg-[#0a0a0a] text-gray-500 pt-16 pb-24 md:pb-10 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="h-px bg-gradient-to-r from-transparent via-[#c9a84c]/40 to-transparent mb-14" />

        <div className="grid md:grid-cols-4 gap-10 mb-14">
          <div className="md:col-span-2">
            <h3 className="font-serif text-white font-bold text-2xl mb-2">
              {property.name}
            </h3>
            <div className="h-0.5 w-8 bg-[#c9a84c] mb-4" />
            <p className="text-sm text-gray-600 leading-relaxed max-w-xs mb-1">
              {property.tagline}
            </p>
            <p className="text-xs text-gray-700 mb-6">{property.location}</p>
            <a
              href={getPropertyWhatsAppUrl(property)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-green-500/10 hover:bg-green-500/20 border border-green-500/30 text-green-400 font-medium text-sm px-5 py-2.5 rounded-full transition-colors"
            >
              <MessageCircle className="w-4 h-4" />
              Chat on WhatsApp
            </a>
          </div>

          <div>
            <h4 className="text-white text-sm font-semibold uppercase tracking-widest mb-5">
              Quick Links
            </h4>
            <ul className="space-y-2.5">
              {quickLinks.map(({ label, href }) => (
                <li key={label}>
                  <a
                    href={href}
                    className="text-sm text-gray-600 hover:text-[#c9a84c] transition-colors flex items-center gap-1.5 group"
                  >
                    <span className="w-3 h-px bg-gray-700 group-hover:w-5 group-hover:bg-[#c9a84c] transition-all duration-200" />
                    {label}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href="/properties"
                  className="text-sm text-gray-600 hover:text-[#c9a84c] transition-colors flex items-center gap-1.5 group"
                >
                  <span className="w-3 h-px bg-gray-700 group-hover:w-5 group-hover:bg-[#c9a84c] transition-all duration-200" />
                  All Properties
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-white text-sm font-semibold uppercase tracking-widest mb-5">
              Contact
            </h4>
            <ul className="space-y-3">
              <li>
                <a
                  href={`mailto:${property.contactEmail}`}
                  className="flex items-center gap-2.5 text-sm text-gray-600 hover:text-[#c9a84c] transition-colors"
                >
                  <Mail className="w-4 h-4 flex-shrink-0" />
                  <span className="truncate">{property.contactEmail}</span>
                </a>
              </li>
              <li>
                <a
                  href={`tel:${property.contactPhone}`}
                  className="flex items-center gap-2.5 text-sm text-gray-600 hover:text-[#c9a84c] transition-colors"
                >
                  <Phone className="w-4 h-4 flex-shrink-0" />
                  {property.contactPhone}
                </a>
              </li>
              <li>
                <a
                  href={property.socialLinks.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2.5 text-sm text-gray-600 hover:text-[#c9a84c] transition-colors"
                >
                  <ArrowUpRight className="w-4 h-4 flex-shrink-0" />
                  Instagram
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/5 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs text-gray-700">{BRAND.copyright}</p>
          <a
            href="/properties"
            className="text-xs text-gray-700 hover:text-[#c9a84c] transition-colors"
          >
            View all properties →
          </a>
        </div>
      </div>
    </footer>
  );
}
