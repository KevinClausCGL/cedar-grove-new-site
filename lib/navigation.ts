export const mainNavLinks = [
  { href: "/cabins", label: "Cabins" },
  { href: "/weddings", label: "Weddings" },
  { href: "/amenities", label: "Amenities" },
  { href: "/gallery", label: "Gallery" },
  { href: "/contact", label: "Contact" },
] as const;

export const mobileNavLinks = [
  ...mainNavLinks,
  { href: "/#testimonials", label: "Reviews" },
] as const;
