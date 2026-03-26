import { notFound } from "next/navigation";
import { PROPERTIES, BRAND, SITE_URL, getPropertyBySlug } from "@/lib/constants";
import type { Metadata } from "next";

import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Gallery from "@/components/Gallery";
import Amenities from "@/components/Amenities";
import Pricing from "@/components/Pricing";
import BookingWidget from "@/components/BookingWidget";
import Testimonials from "@/components/Testimonials";
import Location from "@/components/Location";
import CTA from "@/components/CTA";
import Footer from "@/components/Footer";

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return PROPERTIES.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const property = getPropertyBySlug(slug);
  if (!property) return {};

  const ogImageUrl = `${SITE_URL}${property.heroImage}`;

  return {
    title: `${property.name} | ${BRAND.name}`,
    description: property.description,
    openGraph: {
      title: `${property.name} | ${BRAND.name}`,
      description: property.tagline,
      type: "website",
      url: `${SITE_URL}/properties/${property.slug}`,
      images: [
        {
          url: ogImageUrl,
          width: 1920,
          height: 1080,
          alt: property.name,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${property.name} | ${BRAND.name}`,
      description: property.tagline,
      images: [ogImageUrl],
    },
  };
}

export default async function PropertyPage({ params }: Props) {
  const { slug } = await params;
  const property = getPropertyBySlug(slug);

  if (!property) notFound();

  return (
    <>
      <Navbar property={property} />
      <main>
        <header>
          <Hero property={property} />
        </header>
        <About property={property} />
        <Gallery property={property} />
        <Amenities property={property} />
        <Pricing property={property} />
        <BookingWidget property={property} />
        <Testimonials property={property} />
        <Location property={property} />
        <CTA property={property} variant="section" />
        <Footer property={property} />
      </main>
      <CTA property={property} variant="sticky" />
    </>
  );
}
