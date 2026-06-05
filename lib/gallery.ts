export type GalleryImage = {
  src: string;
  alt: string;
};

export type GallerySection = {
  id: string;
  title: string;
  description: string;
  images: GalleryImage[];
};

/** Local placeholder images in /public/images/gallery */
export const gallerySections: GallerySection[] = [
  {
    id: "cabins",
    title: "Cabins",
    description: "Rustic lodges and cozy cabins tucked among the trees.",
    images: [
      { src: "/images/gallery/cabin-1.svg", alt: "Cedar Grove cabin exterior in the woods" },
      { src: "/images/gallery/cabin-2.svg", alt: "Spacious lodge with forest backdrop" },
      { src: "/images/gallery/cabin-3.svg", alt: "Cabin deck overlooking the property" },
    ],
  },
  {
    id: "weddings",
    title: "Weddings & Events",
    description: "Ceremonies, receptions, and celebrations at The Haven.",
    images: [
      { src: "/images/gallery/wedding-1.svg", alt: "Wedding couple in forest setting" },
      { src: "/images/gallery/wedding-2.svg", alt: "Outdoor wedding venue among trees" },
      { src: "/images/gallery/wedding-3.svg", alt: "Elegant reception table settings" },
    ],
  },
  {
    id: "property",
    title: "Property & Trails",
    description: "65 acres of wooded hills, trails, and Hocking Hills beauty.",
    images: [
      { src: "/images/gallery/property-1.svg", alt: "Sunlight through forest canopy" },
      { src: "/images/gallery/property-2.svg", alt: "Misty valley view across the property" },
      { src: "/images/gallery/property-3.svg", alt: "Wooded hiking trail on the grounds" },
    ],
  },
  {
    id: "pond",
    title: "Pond & Outdoor Spaces",
    description: "Fire pits, water views, hot tubs, and spaces to gather.",
    images: [
      { src: "/images/gallery/pond-1.svg", alt: "Peaceful pond surrounded by trees" },
      { src: "/images/gallery/pond-2.svg", alt: "Outdoor fire pit at dusk" },
      { src: "/images/gallery/pond-3.svg", alt: "Hot tub on a cabin deck" },
    ],
  },
];
