"use client";

import { useState } from "react";
import type { Property } from "@/lib/types";
import { Calendar, Users, MessageCircle, ArrowRight } from "lucide-react";

export default function BookingWidget({ property }: { property: Property }) {
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [guests, setGuests] = useState(2);

  const maxGuests = parseInt(property.capacity.split(" ")[0], 10) || 10;

  const today = new Date().toISOString().split("T")[0];

  const buildUrl = () => {
    let msg = `Hi, I'd like to enquire about booking ${property.name}.`;
    if (checkIn) msg += `\n\n📅 Check-in: ${checkIn}`;
    if (checkOut) msg += `\n📅 Check-out: ${checkOut}`;
    msg += `\n👥 Guests: ${guests}`;
    msg += `\n\nPlease confirm availability and share further details. Thank you!`;
    return `https://wa.me/${property.whatsappNumber}?text=${encodeURIComponent(msg)}`;
  };

  const nights =
    checkIn && checkOut
      ? Math.max(
          0,
          Math.round(
            (new Date(checkOut).getTime() - new Date(checkIn).getTime()) /
              86400000
          )
        )
      : null;

  return (
    <section id="book" className="py-16 px-6 bg-[#faf9f7]">
      <div className="max-w-4xl mx-auto">
        <div className="bg-white rounded-3xl border border-gray-100 shadow-lg overflow-hidden">
          {/* Header */}
          <div className="bg-[#1a1a1a] px-8 py-5 flex items-center justify-between">
            <div>
              <p className="text-[#c9a84c] text-xs uppercase tracking-widest font-semibold mb-0.5">
                Quick Enquiry
              </p>
              <h3 className="font-serif text-white text-xl font-bold">
                Check Availability
              </h3>
            </div>
            {nights !== null && nights > 0 && (
              <div className="text-right">
                <p className="text-white/40 text-xs">Estimated total</p>
                <p className="font-serif text-[#c9a84c] font-bold text-xl">
                  {parseInt(property.pricing.weekday.replace(/[^\d]/g, ""), 10) * nights > 0
                    ? `₹${(parseInt(property.pricing.weekday.replace(/[^\d]/g, ""), 10) * nights).toLocaleString("en-IN")}`
                    : "—"}
                </p>
                <p className="text-white/30 text-xs">{nights} night{nights !== 1 ? "s" : ""}</p>
              </div>
            )}
          </div>

          {/* Form */}
          <div className="px-8 py-7">
            <div className="grid sm:grid-cols-3 gap-4 mb-6">
              {/* Check-in */}
              <div>
                <label className="flex items-center gap-1.5 text-xs text-gray-400 uppercase tracking-wider mb-2">
                  <Calendar className="w-3.5 h-3.5" />
                  Check-in
                </label>
                <input
                  type="date"
                  min={today}
                  value={checkIn}
                  onChange={(e) => {
                    setCheckIn(e.target.value);
                    if (checkOut && e.target.value >= checkOut) setCheckOut("");
                  }}
                  className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm text-gray-900 focus:outline-none focus:border-[#c9a84c] transition-colors"
                />
              </div>

              {/* Check-out */}
              <div>
                <label className="flex items-center gap-1.5 text-xs text-gray-400 uppercase tracking-wider mb-2">
                  <Calendar className="w-3.5 h-3.5" />
                  Check-out
                </label>
                <input
                  type="date"
                  min={checkIn || today}
                  value={checkOut}
                  onChange={(e) => setCheckOut(e.target.value)}
                  className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm text-gray-900 focus:outline-none focus:border-[#c9a84c] transition-colors"
                />
              </div>

              {/* Guests */}
              <div>
                <label className="flex items-center gap-1.5 text-xs text-gray-400 uppercase tracking-wider mb-2">
                  <Users className="w-3.5 h-3.5" />
                  Guests
                </label>
                <select
                  value={guests}
                  onChange={(e) => setGuests(Number(e.target.value))}
                  className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm text-gray-900 focus:outline-none focus:border-[#c9a84c] transition-colors bg-white"
                >
                  {Array.from({ length: maxGuests }, (_, i) => i + 1).map(
                    (n) => (
                      <option key={n} value={n}>
                        {n} Guest{n > 1 ? "s" : ""}
                      </option>
                    )
                  )}
                </select>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-3">
              <a
                href={buildUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 flex items-center justify-center gap-2 bg-green-500 hover:bg-green-600 text-white font-semibold py-3.5 rounded-2xl text-sm transition-colors shadow-md hover:shadow-lg"
              >
                <MessageCircle className="w-4 h-4" />
                Enquire on WhatsApp
              </a>
              <a
                href="#pricing"
                className="flex items-center justify-center gap-2 text-gray-500 hover:text-[#c9a84c] font-medium text-sm transition-colors px-4"
              >
                View rates
                <ArrowRight className="w-3.5 h-3.5" />
              </a>
            </div>

            <p className="text-gray-400 text-xs text-center mt-4">
              No payment required · Free cancellation enquiry · Responds in minutes
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
