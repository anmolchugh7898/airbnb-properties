export type GalleryItem = {
  src: string;
  alt: string;
};

export type Amenity = {
  icon: string;
  label: string;
};

export type Testimonial = {
  name: string;
  location: string;
  rating: number;
  text: string;
  date: string;
  initials: string;
};

export type Property = {
  slug: string;
  name: string;
  tagline: string;
  description: string;
  location: string;
  capacity: string;
  propertyType: string;
  bedrooms: number;
  rating: string;
  distanceToHighway: string;
  heroImage: string;
  coverImage: string;
  pricing: {
    weekday: string;
    weekend: string;
  };
  amenities: Amenity[];
  gallery: GalleryItem[];
  testimonials: Testimonial[];
  whatsappNumber: string;
  whatsappMessage: string;
  mapEmbedUrl: string;
  socialLinks: {
    instagram: string;
    facebook: string;
  };
  contactEmail: string;
  contactPhone: string;
};

export type Brand = {
  name: string;
  tagline: string;
  description: string;
  copyright: string;
};
