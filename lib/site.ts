/**
 * Site-wide configuration for SEO, metadata, and structured data.
 * Set NEXT_PUBLIC_SITE_URL in production (e.g. https://www.cedargrovelodging.com).
 */
export const siteConfig = {
  name: "Cedar Grove Lodging",
  shortName: "Cedar Grove",
  tagline: "Lodging & Events in the Hocking Hills",
  description:
    "Escape busy on 65 wooded acres—cabins, lodges, and The Haven event venue half a mile from Old Man's Cave. Pet-friendly stays, hot tubs, and weddings in the Hocking Hills.",
  url:
    process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.cedargrovelodging.com",
  locale: "en_US",
  phone: "+1-740-555-1234",
  phoneDisplay: "(740) 555-1234",
  email: "stay@cedargrovelodging.com",
  eventsEmail: "events@cedargrovelodging.com",
  address: {
    streetAddress: "Cedar Grove Retreat",
    addressLocality: "Hocking Hills",
    addressRegion: "OH",
    postalCode: "43138",
    addressCountry: "US",
  },
  geo: {
    latitude: 39.4315,
    longitude: -82.5485,
  },
  ogImage: "/images/og/default.svg",
  twitterHandle: "@cedargrovelodging",
  foundingDate: "2001",
} as const;

export function absoluteUrl(path: string = ""): string {
  const base = siteConfig.url.replace(/\/$/, "");
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return path ? `${base}${normalized}` : base;
}
