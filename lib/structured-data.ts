import { absoluteUrl, siteConfig } from "@/lib/site";

type JsonLd = Record<string, unknown>;

function baseOrganization(): JsonLd {
  return {
    "@context": "https://schema.org",
    name: siteConfig.name,
    description: siteConfig.description,
    url: siteConfig.url,
    telephone: siteConfig.phone,
    email: siteConfig.email,
    image: absoluteUrl(siteConfig.ogImage),
    priceRange: "$$",
    address: {
      "@type": "PostalAddress",
      streetAddress: siteConfig.address.streetAddress,
      addressLocality: siteConfig.address.addressLocality,
      addressRegion: siteConfig.address.addressRegion,
      postalCode: siteConfig.address.postalCode,
      addressCountry: siteConfig.address.addressCountry,
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: siteConfig.geo.latitude,
      longitude: siteConfig.geo.longitude,
    },
  };
}

/** Home + Cabins listing */
export function getLodgingBusinessJsonLd(): JsonLd {
  return {
    ...baseOrganization(),
    "@type": "LodgingBusiness",
    foundingDate: siteConfig.foundingDate,
    amenityFeature: [
      { "@type": "LocationFeatureSpecification", name: "Hot tubs", value: true },
      { "@type": "LocationFeatureSpecification", name: "Pet friendly", value: true },
      { "@type": "LocationFeatureSpecification", name: "Free WiFi", value: true },
      { "@type": "LocationFeatureSpecification", name: "Hiking trails", value: true },
      { "@type": "LocationFeatureSpecification", name: "Fire pits", value: true },
    ],
    numberOfRooms: 8,
    starRating: {
      "@type": "Rating",
      ratingValue: "5",
      bestRating: "5",
      author: { "@type": "Organization", name: "TripAdvisor" },
    },
    containsPlace: {
      "@type": "Place",
      name: "Cedar Grove Retreat",
      description: "65-acre forest retreat near Old Man's Cave State Park",
    },
  };
}

/** Weddings & Events */
export function getEventVenueJsonLd(): JsonLd {
  return {
    ...baseOrganization(),
    "@type": "EventVenue",
    maximumAttendeeCapacity: 250,
    event: [
      { "@type": "Event", name: "Weddings" },
      { "@type": "Event", name: "Corporate retreats" },
      { "@type": "Event", name: "Family reunions" },
    ],
    amenityFeature: [
      {
        "@type": "LocationFeatureSpecification",
        name: "The Haven event center",
        value: true,
      },
      {
        "@type": "LocationFeatureSpecification",
        name: "Wooded ceremony amphitheater",
        value: true,
      },
      {
        "@type": "LocationFeatureSpecification",
        name: "On-site lodging",
        value: true,
      },
    ],
    image: absoluteUrl("/images/heroes/weddings.svg"),
  };
}

/** Contact page */
export function getLocalBusinessJsonLd(): JsonLd {
  return {
    ...baseOrganization(),
    "@type": "LocalBusiness",
    "@id": `${siteConfig.url}/contact#business`,
    contactPoint: [
      {
        "@type": "ContactPoint",
        telephone: siteConfig.phone,
        contactType: "reservations",
        email: siteConfig.email,
        areaServed: "US",
        availableLanguage: "English",
      },
      {
        "@type": "ContactPoint",
        email: siteConfig.eventsEmail,
        contactType: "events",
        areaServed: "US",
        availableLanguage: "English",
      },
    ],
    openingHoursSpecification: {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
        "Sunday",
      ],
      opens: "09:00",
      closes: "17:00",
    },
  };
}

/** Optional WebPage schema for inner pages */
export function getWebPageJsonLd(
  name: string,
  description: string,
  path: string
): JsonLd {
  return {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name,
    description,
    url: absoluteUrl(path),
    isPartOf: {
      "@type": "WebSite",
      name: siteConfig.name,
      url: siteConfig.url,
    },
    about: {
      "@type": "LodgingBusiness",
      name: siteConfig.name,
    },
  };
}
