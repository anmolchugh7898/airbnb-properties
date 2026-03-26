"use client";

import { useState, useEffect } from "react";
import { BRAND } from "@/lib/constants";
import type { Property } from "@/lib/types";
import { MessageCircle, Menu, X, ArrowLeft } from "lucide-react";
import { getPropertyWhatsAppUrl } from "@/lib/constants";

interface NavbarProps {
  property?: Property;
}

const propertyNavLinks = [
  { label: "About", href: "#about" },
  { label: "Gallery", href: "#gallery" },
  { label: "Amenities", href: "#amenities" },
  { label: "Pricing", href: "#pricing" },
  { label: "Location", href: "#location" },
];

export default function Navbar({ property }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const isPropertyPage = !!property;

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-white/95 backdrop-blur-md shadow-sm border-b border-gray-100"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 h-16 md:h-20 flex items-center justify-between">
        {/* Logo */}
        <a
          href={isPropertyPage ? "/properties" : "/"}
          className="flex items-center gap-2.5"
        >
          {isPropertyPage && (
            <ArrowLeft
              className={`w-4 h-4 transition-colors ${
                scrolled ? "text-gray-400" : "text-white/50"
              }`}
            />
          )}
          <div className="flex flex-col leading-none">
            <span
              className={`font-serif font-bold text-lg transition-colors ${
                scrolled ? "text-[#1a1a1a]" : "text-white"
              }`}
            >
              {isPropertyPage ? property.name : BRAND.name}
            </span>
            <span className="text-[10px] tracking-[0.2em] uppercase text-[#c9a84c]">
              {isPropertyPage ? property.propertyType : "Luxury Villas"}
            </span>
          </div>
        </a>

        {/* Desktop links */}
        <ul className="hidden md:flex items-center gap-8">
          {isPropertyPage ? (
            propertyNavLinks.map(({ label, href }) => (
              <li key={label}>
                <a
                  href={href}
                  className={`text-sm font-medium transition-colors hover:text-[#c9a84c] ${
                    scrolled ? "text-gray-700" : "text-white/90"
                  }`}
                >
                  {label}
                </a>
              </li>
            ))
          ) : (
            <li>
              <a
                href="#properties"
                className={`text-sm font-medium transition-colors hover:text-[#c9a84c] ${
                  scrolled ? "text-gray-700" : "text-white/90"
                }`}
              >
                Our Properties
              </a>
            </li>
          )}
        </ul>

        {/* CTA */}
        {isPropertyPage ? (
          <a
            href={getPropertyWhatsAppUrl(property)}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden md:inline-flex items-center gap-2 bg-green-500 hover:bg-green-600 text-white text-sm font-semibold px-5 py-2.5 rounded-full transition-all duration-200 hover:scale-105 shadow-md"
          >
            <MessageCircle className="w-4 h-4" />
            Book Now
          </a>
        ) : (
          <a
            href="#properties"
            className={`hidden md:inline-flex items-center gap-2 border font-semibold text-sm px-5 py-2.5 rounded-full transition-all duration-200 hover:scale-105 ${
              scrolled
                ? "border-[#c9a84c] text-[#c9a84c] hover:bg-[#c9a84c] hover:text-white"
                : "border-white/40 text-white hover:bg-white/10"
            }`}
          >
            View Properties
          </a>
        )}

        {/* Mobile toggle */}
        <button
          className={`md:hidden p-2 rounded-lg transition-colors ${
            scrolled
              ? "text-gray-700 hover:bg-gray-100"
              : "text-white hover:bg-white/10"
          }`}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="md:hidden bg-white border-t border-gray-100 px-6 py-4 space-y-1">
          {isPropertyPage ? (
            propertyNavLinks.map(({ label, href }) => (
              <a
                key={label}
                href={href}
                onClick={() => setMenuOpen(false)}
                className="block py-2.5 text-gray-700 font-medium hover:text-[#c9a84c] transition-colors"
              >
                {label}
              </a>
            ))
          ) : (
            <a
              href="#properties"
              onClick={() => setMenuOpen(false)}
              className="block py-2.5 text-gray-700 font-medium hover:text-[#c9a84c] transition-colors"
            >
              Our Properties
            </a>
          )}
          {isPropertyPage && (
            <a
              href={getPropertyWhatsAppUrl(property)}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 mt-3 bg-green-500 text-white font-semibold py-3 px-5 rounded-xl justify-center"
            >
              <MessageCircle className="w-4 h-4" />
              Book on WhatsApp
            </a>
          )}
        </div>
      )}
    </nav>
  );
}
