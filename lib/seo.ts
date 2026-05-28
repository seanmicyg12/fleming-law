import type { Metadata } from "next";

export const SITE = {
  name: "Fleming Law Office",
  attorney: "Michael W. Fleming",
  tagline: "Elmhurst's Experienced Criminal Defense & General Practice Attorney",
  description:
    "Michael W. Fleming is an Elmhurst, IL attorney focused on criminal defense, DUI, and general practice. Free consultations available.",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://krauslaw.example",
  phone: process.env.NEXT_PUBLIC_PHONE || "(630) 555-0000",
  phoneRaw: "+16305550000",
  email: "intake@krauslaw.example",
  address: {
    street: "360 W Butterfield Rd, Suite 200",
    city: "Elmhurst",
    state: "IL",
    zip: "60126",
    full: "360 W Butterfield Rd, Suite 200, Elmhurst, IL 60126"
  },
  hours: "Mon-Fri 8:30am-6pm, Sat by appointment",
  social: {
    google: "https://maps.google.com/?q=360+W+Butterfield+Rd+Elmhurst+IL",
    avvo: "#",
    linkedin: "#"
  }
};

export function pageMetadata(opts: {
  title: string;
  description: string;
  path?: string;
  keywords?: string[];
}): Metadata {
  const url = `${SITE.url}${opts.path || "/"}`;
  return {
    title: `${opts.title} | ${SITE.name}`,
    description: opts.description,
    keywords: opts.keywords,
    alternates: { canonical: url },
    openGraph: {
      title: opts.title,
      description: opts.description,
      url,
      siteName: SITE.name,
      locale: "en_US",
      type: "website"
    },
    twitter: {
      card: "summary_large_image",
      title: opts.title,
      description: opts.description
    },
    robots: { index: true, follow: true }
  };
}

export function legalServiceSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "LegalService",
    name: SITE.name,
    image: `${SITE.url}/og.jpg`,
    url: SITE.url,
    telephone: SITE.phone,
    priceRange: "$$",
    address: {
      "@type": "PostalAddress",
      streetAddress: SITE.address.street,
      addressLocality: SITE.address.city,
      addressRegion: SITE.address.state,
      postalCode: SITE.address.zip,
      addressCountry: "US"
    },
    geo: { "@type": "GeoCoordinates", latitude: 41.9020, longitude: -87.9434 },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday","Tuesday","Wednesday","Thursday","Friday"],
        opens: "08:30",
        closes: "18:00"
      }
    ],
    areaServed: [
      "Elmhurst, IL","Oak Brook, IL","Hinsdale, IL","Lombard, IL",
      "Villa Park, IL","Addison, IL","Wheaton, IL","DuPage County, IL"
    ],
    serviceType: [
      "Criminal Defense Attorney","DUI Attorney","General Practice Attorney"
    ],
    sameAs: [SITE.social.google]
  };
}

export function faqSchema(items: { q: string; a: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: { "@type": "Answer", text: item.a }
    }))
  };
}
