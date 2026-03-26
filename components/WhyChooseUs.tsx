import {
  Globe, MessageCircle, TrendingUp, Smartphone,
  BadgePercent, Sliders,
} from "lucide-react";

const reasons = [
  {
    icon: Globe,
    title: "Professional Website",
    description:
      "Your property gets a stunning, full-featured website that makes guests trust and book immediately.",
  },
  {
    icon: MessageCircle,
    title: "Direct WhatsApp Bookings",
    description:
      "No platform commissions. Guests enquire directly on WhatsApp — you keep 100% of what you earn.",
  },
  {
    icon: TrendingUp,
    title: "SEO Optimised",
    description:
      "Your property pages are built to rank on Google so guests find you organically, for free.",
  },
  {
    icon: Smartphone,
    title: "Mobile-First Design",
    description:
      "80% of villa searches happen on phones. Every page is pixel-perfect on all screen sizes.",
  },
  {
    icon: BadgePercent,
    title: "Zero Commission Fees",
    description:
      "Unlike Airbnb or MakeMyTrip, we charge no booking commission. One setup, unlimited bookings.",
  },
  {
    icon: Sliders,
    title: "Full Control",
    description:
      "Update your pricing, photos, and amenities anytime. Your property, your rules, your brand.",
  },
];

export default function WhyChooseUs() {
  return (
    <section id="why" className="py-28 px-6 bg-[#111111]">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <p className="section-label mb-4">For Property Owners</p>
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-white leading-tight">
            Why List With<br />
            <span className="text-[#c9a84c]">LuxStay?</span>
          </h2>
          <div className="h-px w-12 bg-[#c9a84c] mx-auto mt-6" />
          <p className="text-gray-500 text-lg mt-6 max-w-xl mx-auto leading-relaxed">
            We build beautiful property websites that convert visitors into guests —
            with zero ongoing commissions.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {reasons.map(({ icon: Icon, title, description }, i) => (
            <div
              key={i}
              className="group p-7 rounded-3xl border border-white/5 bg-white/5 hover:bg-white/10 hover:border-[#c9a84c]/20 transition-all duration-300"
            >
              <div className="w-12 h-12 rounded-xl bg-[#c9a84c]/10 flex items-center justify-center mb-5 group-hover:bg-[#c9a84c]/20 transition-colors">
                <Icon className="w-5 h-5 text-[#c9a84c]" />
              </div>
              <h3 className="font-semibold text-white text-base mb-2">{title}</h3>
              <p className="text-gray-500 text-sm leading-relaxed">{description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
