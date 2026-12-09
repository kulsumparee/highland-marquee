import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Inter } from "next/font/google";
import { business } from "@/lib/business";
import "./globals.css";

const display = Cormorant_Garamond({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

const body = Inter({
  variable: "--font-body",
  subsets: ["latin"],
});

const siteUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL
  ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
  : "http://localhost:4317";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Highland Marquee Lahore | Wedding Venue at Garrison Golf & Country Club",
  description:
    "Book Highland Marquee for your Barat, Walima, Mehndi or Nikkah in Lahore. 10 to 800 guests, in-house catering from PKR 3,000 per head, free parking. Check your date on WhatsApp.",
  openGraph: {
    title: "Highland Marquee — Lahore's Moroccan-inspired wedding venue",
    description:
      "10 to 800 guests · In-house catering from PKR 3,000/head · Garrison Golf & Country Club, Lahore.",
    images: ["/images/facade.jpg"],
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#2b2520",
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "EventVenue",
  name: business.name,
  image: "/images/facade.jpg",
  telephone: business.phoneLandlineRaw,
  address: {
    "@type": "PostalAddress",
    streetAddress: "Hall No. 17, Garrison Golf & Country Club",
    addressLocality: "Lahore",
    addressCountry: "PK",
  },
  geo: { "@type": "GeoCoordinates", latitude: business.coords.lat, longitude: business.coords.lng },
  openingHours: "Mo-Su 11:00-22:00",
  maximumAttendeeCapacity: 800,
  priceRange: "PKR 3,000 – 4,500 per head",
  sameAs: Object.values(business.social),
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
