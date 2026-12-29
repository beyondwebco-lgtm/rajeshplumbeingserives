import {
  hasValidEmail,
  hasValidPhone,
  hasValidSiteUrl,
  hasValidTimings,
  siteConfig,
} from "@/config/site";

export function StructuredData() {
  const schema: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "Plumber",
    name: siteConfig.businessName,
    description: siteConfig.description,
    address: {
      "@type": "PostalAddress",
      streetAddress: siteConfig.address.street,
      addressLocality: siteConfig.address.city,
      addressRegion: siteConfig.address.state,
      postalCode: siteConfig.address.postalCode,
      addressCountry: siteConfig.address.countryCode,
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: siteConfig.coordinates.latitude,
      longitude: siteConfig.coordinates.longitude,
    },
    hasMap: siteConfig.maps.directionsUrl,
    areaServed: siteConfig.serviceAreas
      .filter((a) => !a.name.toLowerCase().includes("nearby"))
      .map((area) => ({
        "@type": "Place",
        name: `${area.name}, Hyderabad, Telangana`,
      })),
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Plumbing Services",
      itemListElement: siteConfig.services.map((service) => ({
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: service.title,
          description: service.description,
        },
      })),
    },
  };

  if (hasValidSiteUrl()) {
    const base = siteConfig.siteUrl.replace(/\/$/, "");
    schema.url = base;
    schema.image = `${base}/images/hero-kitchen-sink.webp`;
  }

  if (hasValidPhone()) {
    schema.telephone = siteConfig.contact.phoneHref;
  }

  if (hasValidEmail()) {
    schema.email = siteConfig.contact.email;
  }

  if (hasValidTimings()) {
    schema.openingHoursSpecification = {
      "@type": "OpeningHoursSpecification",
      opens: "08:00",
      closes: "19:00",
    };
  }

  const sameAs = Object.values(siteConfig.social).filter((url) =>
    /^https?:\/\//.test(url.trim())
  );
  if (sameAs.length > 0) {
    schema.sameAs = sameAs;
  }

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
