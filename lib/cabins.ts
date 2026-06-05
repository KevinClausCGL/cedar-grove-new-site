export type CabinType = "cabin" | "lodge";

export type Cabin = {
  slug: string;
  name: string;
  description: string;
  maxOccupancy: number;
  type: CabinType;
  image: string;
  imageAlt: string;
};

/** All Cedar Grove lodging — source of truth for listing & dynamic routes */
export const cabins: Cabin[] = [
  {
    slug: "cedar-hill",
    name: "Cedar Hill",
    description:
      "Our largest lodge—ideal for family reunions and group retreats with expansive gathering spaces and forest views.",
    maxOccupancy: 30,
    type: "lodge",
    image: "/images/cabins/cedar-hill.svg",
    imageAlt: "Cedar Hill lodge exterior among trees",
  },
  {
    slug: "stillwater",
    name: "Stillwater",
    description:
      "Spacious lodge with room for extended families, featuring a well-appointed kitchen and outdoor fire pit.",
    maxOccupancy: 19,
    type: "lodge",
    image: "/images/cabins/stillwater.svg",
    imageAlt: "Stillwater lodge with wooded surroundings",
  },
  {
    slug: "oakwood",
    name: "Oakwood",
    description:
      "A comfortable cabin for medium-sized groups—hot tub, full kitchen, and easy access to private trails.",
    maxOccupancy: 8,
    type: "cabin",
    image: "/images/cabins/oakwood.svg",
    imageAlt: "Oakwood cabin nestled in the woods",
  },
  {
    slug: "maplewood",
    name: "Maplewood",
    description:
      "Rustic charm meets modern comfort—perfect for friends or two families sharing a Hocking Hills escape.",
    maxOccupancy: 8,
    type: "cabin",
    image: "/images/cabins/maplewood.svg",
    imageAlt: "Maplewood cabin with deck and forest backdrop",
  },
  {
    slug: "oldfield",
    name: "Oldfield",
    description:
      "Secluded and serene—a six-guest cabin with everything you need for a peaceful weekend in the hills.",
    maxOccupancy: 6,
    type: "cabin",
    image: "/images/cabins/oldfield.svg",
    imageAlt: "Oldfield cabin with warm interior glow at dusk",
  },
  {
    slug: "pine-grove",
    name: "Pine Grove",
    description:
      "Tucked among the pines with a private hot tub—an intimate setting for families or small groups.",
    maxOccupancy: 6,
    type: "cabin",
    image: "/images/cabins/pine-grove.svg",
    imageAlt: "Pine Grove cabin surrounded by evergreens",
  },
  {
    slug: "deer-run",
    name: "Deer Run",
    description:
      "Cozy four-guest cabin with streaming TV, fire pit, and the quiet you came to the Hocking Hills to find.",
    maxOccupancy: 4,
    type: "cabin",
    image: "/images/cabins/deer-run.svg",
    imageAlt: "Deer Run cabin with stone chimney",
  },
  {
    slug: "whispering-pines",
    name: "Whispering Pines",
    description:
      "Our most romantic retreat for two—ideal for anniversaries with a hot tub under the stars.",
    maxOccupancy: 4,
    type: "cabin",
    image: "/images/cabins/whispering-pines.svg",
    imageAlt: "Whispering Pines intimate cabin in the forest",
  },
];

export function getAllCabins(): Cabin[] {
  return cabins;
}

export function getCabinBySlug(slug: string): Cabin | undefined {
  return cabins.find((cabin) => cabin.slug === slug);
}

export function getCabinSlugs(): string[] {
  return cabins.map((cabin) => cabin.slug);
}
