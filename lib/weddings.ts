import { images } from "@/lib/images";

export type EventOffering = {
  id: string;
  title: string;
  description: string;
  highlights: string[];
  image: string;
  imageAlt: string;
};

export const venueDetails = {
  name: "The Haven & Cedar Grove Grounds",
  capacity: "250+ guests",
  description:
    "From intimate woodland ceremonies to grand receptions under one roof, Cedar Grove offers a seamless celebration experience in the heart of the Hocking Hills—with on-site lodging so your guests never leave the magic.",
  eventTypes: [
    "Weddings & elopements",
    "Corporate retreats",
    "Family reunions",
    "Anniversary celebrations",
    "Memorial gatherings",
    "Holiday parties",
  ],
};

export const eventOfferings: EventOffering[] = [
  {
    id: "ceremony",
    title: "Ceremony Spaces",
    description:
      "Exchange vows in our wooded ceremony amphitheater or choose from picturesque outdoor settings framed by hemlock, sandstone, and dappled forest light.",
    highlights: [
      "Wooded amphitheater",
      "Multiple outdoor sites",
      "Natural forest backdrop",
      "On-site coordination support",
    ],
    image: images.weddingGallery[2],
    imageAlt: "Outdoor forest wedding ceremony",
  },
  {
    id: "reception",
    title: "Reception Options",
    description:
      "The Haven is our contemporary event center—climate-controlled, elegantly appointed, and designed for dinners, dancing, and gatherings of every scale.",
    highlights: [
      "The Haven event center",
      "Banquet space for 250+",
      "Indoor & covered options",
      "Adjacent lodging for guests",
    ],
    image: images.weddings,
    imageAlt: "Elegant reception hall with warm lighting",
  },
  {
    id: "services",
    title: "Event Services",
    description:
      "Our team helps you focus on the moments that matter—with planning support, vendor coordination, and thoughtful touches from rehearsal to farewell brunch.",
    highlights: [
      "Dedicated event coordinator",
      "Catering & vendor referrals",
      "Setup & breakdown assistance",
      "Full-property rental available",
    ],
    image: images.weddingGallery[3],
    imageAlt: "Wedding reception table settings in a rustic venue",
  },
];

export const galleryImages = images.weddingGallery.map((src, i) => ({
  src,
  alt: [
    "Bride and groom in forest setting",
    "Outdoor wedding venue among trees",
    "Ceremony aisle through the woods",
    "Reception tables with floral centerpieces",
    "Couple dancing at evening reception",
  ][i],
}));
