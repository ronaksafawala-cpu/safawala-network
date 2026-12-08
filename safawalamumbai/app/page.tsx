import type { Metadata } from "next";
import HomeClient from "./HomeClient";
import { internalLocations } from "./site-data";

const title = "Safawala Mumbai | Wedding Safa, Pagdi & Turban Tying";
const description = "Book on-site wedding safa tying, groom pagdi styling, and matching baraati safas in Mumbai. Share your venue, date, and guest count for a quote.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: "https://www.safawalamumbai.com/" },
  openGraph: {
    title,
    description,
    url: "https://www.safawalamumbai.com/",
    siteName: "Safawala Mumbai",
    type: "website",
    locale: "en_IN",
    images: [{ url: "/og.png", width: 1731, height: 909, alt: "Safawala Mumbai — Wedding Safa, tied with care." }],
  },
};

const orgSchema = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "name": "Safawala Mumbai",
  "image": "https://www.safawalamumbai.com/og.png",
  "telephone": "+919725295691",
  "url": "https://www.safawalamumbai.com",
  "priceRange": "$$",
  "offers": {
    "@type": "Offer",
    "priceSpecification": {
      "@type": "PriceSpecification",
      "minPrice": 5000,
      "maxPrice": 15000,
      "priceCurrency": "INR",
    },
  },
};

export default function Home() {
  return <>
    <HomeClient />
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ ...orgSchema, areaServed: internalLocations.slice(0, 50).map((l) => l.name) }) }} />
  </>;
}
