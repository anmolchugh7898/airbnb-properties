import type { Property, Brand } from "./types";

export const SITE_URL = "https://luxstay.in";

export const BRAND: Brand = {
  name: "LuxStay Properties",
  tagline: "Handpicked luxury villas across India's most scenic destinations.",
  description:
    "We manage a curated collection of private villas built for travellers who expect more. Each property is personally vetted, fully equipped, and backed by 24/7 support.",
  copyright: "© 2026 LuxStay Properties. All rights reserved.",
};

export const PROPERTIES: Property[] = [
  {
    slug: "serenity-villa-lonavala",
    name: "The Serenity Villa",
    tagline: "Your private escape in the hills — luxury redefined.",
    description:
      "Nestled in the heart of Lonavala, The Serenity Villa offers a perfect blend of luxury and nature. With panoramic valley views, a private pool, and modern interiors, this is the ideal retreat for families, couples, and groups seeking an unforgettable getaway. Wake up to the sound of birds, unwind by the firepit, and experience hospitality at its finest.",
    location: "Lonavala, Maharashtra",
    capacity: "10 Guests",
    propertyType: "Private Villa",
    bedrooms: 5,
    rating: "4.9",
    distanceToHighway: "2 km",
    heroImage: "/images/serenity-villa/hero.jpg",
    coverImage: "/images/serenity-villa/hero.jpg",
    pricing: {
      weekday: "₹8,000",
      weekend: "₹12,000",
    },
    amenities: [
      { icon: "Wifi", label: "High-Speed WiFi" },
      { icon: "Wind", label: "Air Conditioning" },
      { icon: "UtensilsCrossed", label: "Fully Equipped Kitchen" },
      { icon: "Waves", label: "Private Pool" },
      { icon: "Tv", label: "Smart TV" },
      { icon: "Car", label: "Free Parking" },
      { icon: "Flame", label: "Firepit" },
      { icon: "Coffee", label: "Tea & Coffee" },
      { icon: "Shirt", label: "Washing Machine" },
      { icon: "Shield", label: "24/7 Security" },
      { icon: "Trees", label: "Garden Area" },
      { icon: "Sunset", label: "Valley View" },
    ],
    gallery: [
      { src: "/images/serenity-villa/living.jpg", alt: "Living Room — Panoramic Valley View" },
      { src: "/images/serenity-villa/pool.jpg", alt: "Private Swimming Pool" },
      { src: "/images/serenity-villa/bedroom.jpg", alt: "Master Bedroom Suite" },
      { src: "/images/serenity-villa/kitchen.jpg", alt: "Modern Gourmet Kitchen" },
      { src: "/images/serenity-villa/garden.jpg", alt: "Garden & Outdoor Seating" },
      { src: "/images/serenity-villa/terrace.jpg", alt: "Outdoor Terrace" },
      { src: "/images/serenity-villa/hero.jpg", alt: "Villa Exterior" },
    ],
    testimonials: [
      {
        name: "Priya Sharma",
        location: "Mumbai",
        rating: 5,
        text: "Absolutely stunning villa! The views are even better than the photos suggest. The pool was perfect and the caretaker was incredibly helpful. Will definitely be back!",
        date: "March 2026",
        initials: "PS",
      },
      {
        name: "Rahul & Neha Mehta",
        location: "Pune",
        rating: 5,
        text: "We celebrated our anniversary here and it was magical. The firepit at night with valley views is something we'll never forget. Every detail was taken care of.",
        date: "February 2026",
        initials: "RM",
      },
      {
        name: "Aarav Patel",
        location: "Ahmedabad",
        rating: 5,
        text: "Booked for a family reunion — 10 of us stayed and there was space for everyone. The kitchen is well-stocked and the garden is huge. Excellent value for money.",
        date: "January 2026",
        initials: "AP",
      },
    ],
    whatsappNumber: "919876543210",
    whatsappMessage:
      "Hi, I'm interested in booking The Serenity Villa in Lonavala. Please share availability and details.",
    mapEmbedUrl:
      "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d30347.18948649474!2d73.38596!3d18.74773!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be81a7be7e08bdf%3A0x82f2e48b24fc5f11!2sLonavala%2C%20Maharashtra!5e0!3m2!1sen!2sin!4v1680000000000",
    socialLinks: {
      instagram: "https://instagram.com",
      facebook: "https://facebook.com",
    },
    contactEmail: "lonavala@luxstay.in",
    contactPhone: "+91 98765 43210",
  },
  {
    slug: "cliffside-retreat-mahabaleshwar",
    name: "The Cliffside Retreat",
    tagline: "Perched above the clouds — a sanctuary in the sky.",
    description:
      "The Cliffside Retreat sits at 1,372 metres above sea level in the misty highlands of Mahabaleshwar. A heritage-inspired property with stone walls, wooden floors, and a dramatic cliff-edge infinity pool. Perfect for couples and families who want to disconnect from the world entirely.",
    location: "Mahabaleshwar, Maharashtra",
    capacity: "8 Guests",
    propertyType: "Heritage Cottage",
    bedrooms: 4,
    rating: "4.8",
    distanceToHighway: "5 km",
    heroImage: "/images/cliffside-retreat/hero.jpg",
    coverImage: "/images/cliffside-retreat/hero.jpg",
    pricing: {
      weekday: "₹10,000",
      weekend: "₹15,000",
    },
    amenities: [
      { icon: "Wifi", label: "High-Speed WiFi" },
      { icon: "Wind", label: "Air Conditioning" },
      { icon: "UtensilsCrossed", label: "Private Chef Available" },
      { icon: "Waves", label: "Infinity Pool" },
      { icon: "Tv", label: "Smart TV" },
      { icon: "Car", label: "Free Parking" },
      { icon: "Flame", label: "Fireplace" },
      { icon: "Coffee", label: "Tea & Coffee" },
      { icon: "Shirt", label: "Laundry Service" },
      { icon: "Shield", label: "24/7 Security" },
      { icon: "Trees", label: "Orchard Walk" },
      { icon: "Sunset", label: "Cliff View" },
    ],
    gallery: [
      { src: "/images/cliffside-retreat/pool.jpg", alt: "Cliff-Edge Infinity Pool" },
      { src: "/images/cliffside-retreat/fireplace.jpg", alt: "Heritage Living Room" },
      { src: "/images/cliffside-retreat/bedroom.jpg", alt: "Stone-Wall Master Suite" },
      { src: "/images/cliffside-retreat/terrace.jpg", alt: "Misty Morning Terrace" },
      { src: "/images/cliffside-retreat/dining.jpg", alt: "Dining Room with Valley View" },
      { src: "/images/cliffside-retreat/orchard.jpg", alt: "Private Orchard Path" },
      { src: "/images/cliffside-retreat/hero.jpg", alt: "Property Exterior" },
    ],
    testimonials: [
      {
        name: "Kavitha Nair",
        location: "Bangalore",
        rating: 5,
        text: "The mist rolling in over the infinity pool at dawn is something out of a dream. Heritage charm with every modern comfort. The private chef made our stay extraordinary.",
        date: "March 2026",
        initials: "KN",
      },
      {
        name: "Siddharth Joshi",
        location: "Delhi",
        rating: 5,
        text: "Booked this as a surprise anniversary trip for my wife. She was speechless. The stone architecture is beautiful and the fireplace made evenings magical.",
        date: "February 2026",
        initials: "SJ",
      },
      {
        name: "The Kapoor Family",
        location: "Chennai",
        rating: 4,
        text: "A truly unique property — feels nothing like a typical villa rental. The orchard walk and cliff views were our highlights. The drive up is an adventure in itself!",
        date: "January 2026",
        initials: "KF",
      },
    ],
    whatsappNumber: "919876543210",
    whatsappMessage:
      "Hi, I'm interested in booking The Cliffside Retreat in Mahabaleshwar. Please share availability and details.",
    mapEmbedUrl:
      "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d30596.77!2d73.6564!3d17.9247!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bc2a35e3b929c7f%3A0xe5b5a0b2c5f0e8d4!2sMahabaleshwar%2C%20Maharashtra!5e0!3m2!1sen!2sin!4v1680000000001",
    socialLinks: {
      instagram: "https://instagram.com",
      facebook: "https://facebook.com",
    },
    contactEmail: "mahabaleshwar@luxstay.in",
    contactPhone: "+91 98765 43211",
  },
  {
    slug: "forest-lodge-alibaug",
    name: "The Forest Lodge",
    tagline: "Where the jungle meets the sea — untamed luxury.",
    description:
      "Tucked between a coconut grove and the Arabian Sea, The Forest Lodge is Alibaug's most private coastal retreat. Open-plan living, a plunge pool surrounded by tropical palms, and just 500 metres from a secluded beach. A two-hour ferry from Mumbai makes this the ultimate weekend escape.",
    location: "Alibaug, Maharashtra",
    capacity: "12 Guests",
    propertyType: "Coastal Villa",
    bedrooms: 6,
    rating: "4.7",
    distanceToHighway: "3 km",
    heroImage: "/images/forest-lodge/hero.jpg",
    coverImage: "/images/forest-lodge/hero.jpg",
    pricing: {
      weekday: "₹12,000",
      weekend: "₹18,000",
    },
    amenities: [
      { icon: "Wifi", label: "High-Speed WiFi" },
      { icon: "Wind", label: "Air Conditioning" },
      { icon: "UtensilsCrossed", label: "Outdoor BBQ Kitchen" },
      { icon: "Waves", label: "Plunge Pool" },
      { icon: "Tv", label: "Smart TV" },
      { icon: "Car", label: "Free Parking" },
      { icon: "Flame", label: "Bonfire Pit" },
      { icon: "Coffee", label: "Tea & Coffee" },
      { icon: "Shirt", label: "Washing Machine" },
      { icon: "Shield", label: "24/7 Security" },
      { icon: "Trees", label: "Coconut Grove" },
      { icon: "Sunset", label: "Sea View" },
    ],
    gallery: [
      { src: "/images/forest-lodge/pool.jpg", alt: "Plunge Pool in the Coconut Grove" },
      { src: "/images/forest-lodge/bedroom.jpg", alt: "Sea-View Master Bedroom" },
      { src: "/images/forest-lodge/kitchen.jpg", alt: "Outdoor BBQ Kitchen" },
      { src: "/images/forest-lodge/beach.jpg", alt: "Secluded Beach — 500m Walk" },
      { src: "/images/forest-lodge/bonfire.jpg", alt: "Bonfire Pit at Sunset" },
      { src: "/images/forest-lodge/garden.jpg", alt: "Tropical Garden Path" },
      { src: "/images/forest-lodge/hero.jpg", alt: "Villa Exterior" },
    ],
    testimonials: [
      {
        name: "Rohan Desai",
        location: "Mumbai",
        rating: 5,
        text: "The ferry ride to Alibaug followed by this hidden gem — what a weekend! The bonfire on the beach at night was the highlight. Easily the best villa rental I've experienced.",
        date: "March 2026",
        initials: "RD",
      },
      {
        name: "Ananya & Friends",
        location: "Pune",
        rating: 5,
        text: "A group of 10 of us stayed here for a long weekend. The BBQ kitchen, the plunge pool, the coconut grove — it felt like a private resort. We're already planning our next trip!",
        date: "February 2026",
        initials: "AF",
      },
      {
        name: "Vikram Iyer",
        location: "Hyderabad",
        rating: 4,
        text: "Beautifully designed property with a great tropical vibe. The beach is a short walk and completely uncrowded. The caretaker was very responsive on WhatsApp.",
        date: "January 2026",
        initials: "VI",
      },
    ],
    whatsappNumber: "919876543210",
    whatsappMessage:
      "Hi, I'm interested in booking The Forest Lodge in Alibaug. Please share availability and details.",
    mapEmbedUrl:
      "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d30596!2d72.8747!3d18.6414!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be7ded6b1e55555%3A0x7b0d5b1e2c3f4a5b!2sAlibaug%2C%20Maharashtra!5e0!3m2!1sen!2sin!4v1680000000002",
    socialLinks: {
      instagram: "https://instagram.com",
      facebook: "https://facebook.com",
    },
    contactEmail: "alibaug@luxstay.in",
    contactPhone: "+91 98765 43212",
  },
];

export function getPropertyWhatsAppUrl(property: Property): string {
  return `https://wa.me/${property.whatsappNumber}?text=${encodeURIComponent(property.whatsappMessage)}`;
}

export function getPropertyBySlug(slug: string): Property | undefined {
  return PROPERTIES.find((p) => p.slug === slug);
}
