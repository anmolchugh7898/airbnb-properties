import type { Metadata } from "next";
import { Geist } from "next/font/google";
import { Playfair_Display } from "next/font/google";
import "./globals.css";
import { BRAND } from "@/lib/constants";
import PageTransition from "@/components/PageTransition";

const geist = Geist({ subsets: ["latin"], variable: "--font-geist" });
const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
});

export const metadata: Metadata = {
  title: `${BRAND.name} | Luxury Villas in India`,
  description: BRAND.description,
  keywords: [
    "luxury villa",
    "Lonavala villa",
    "private pool villa",
    "villa rental",
    "holiday home",
    "vacation rental India",
  ],
  openGraph: {
    title: `${BRAND.name} | Luxury Villas in India`,
    description: BRAND.tagline,
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body
        className={`${geist.variable} ${playfair.variable} font-sans antialiased bg-[#faf9f7] text-[#1a1a1a]`}
      >
        <PageTransition>{children}</PageTransition>
      </body>
    </html>
  );
}
