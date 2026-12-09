import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Montserrat } from "next/font/google";
import { site } from "@/config/site";
import "./globals.css";

const display = Cormorant_Garamond({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
});

const body = Montserrat({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
});

const siteUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL
  ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
  : "http://localhost:4317";

const title = "Highland Marquee | Wedding & Event Venue at Garrison Golf & Country Club, Lahore";
const description =
  "Highland Marquee is a Moroccan-inspired wedding and event venue at Hall No. 17, Garrison Golf & Country Club, Lahore. Explore the venue, view the gallery and send a booking inquiry.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description,
  keywords: [
    "Highland Marquee",
    "wedding venue Lahore",
    "marquee Lahore",
    "Garrison Golf and Country Club marquee",
    "banquet hall Lahore Cantt",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    title: "Highland Marquee — Where every celebration becomes a beautiful memory",
    description,
    images: [{ url: "/images/entrance-night.jpg", width: 946, height: 960, alt: "Highland Marquee entrance" }],
    type: "website",
    locale: "en_PK",
    siteName: site.name,
  },
};

export const viewport: Viewport = {
  themeColor: "#15100e",
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "EventVenue",
  name: site.name,
  description: site.description,
  image: `${siteUrl}/images/entrance-night.jpg`,
  logo: `${siteUrl}/images/logo.png`,
  telephone: site.phone.tel,
  address: {
    "@type": "PostalAddress",
    streetAddress: `${site.address.line1}, New Airport Road`,
    addressLocality: "Lahore",
    addressRegion: "Punjab",
    addressCountry: "PK",
  },
  geo: { "@type": "GeoCoordinates", latitude: site.coords.lat, longitude: site.coords.lng },
  openingHours: "Mo-Su 11:00-22:00",
  sameAs: Object.values(site.social).map((s) => s.url),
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
