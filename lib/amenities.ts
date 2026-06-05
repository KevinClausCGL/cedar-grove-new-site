import { images } from "@/lib/images";

export type AmenityIcon =
  | "trails"
  | "fire"
  | "lake"
  | "hot-tub"
  | "games"
  | "wifi";

export type Amenity = {
  id: string;
  title: string;
  description: string;
  icon: AmenityIcon;
  image: string;
  imageAlt: string;
};

export const amenities: Amenity[] = [
  {
    id: "trails",
    title: "Hiking Trails",
    description:
      "Explore private wooded trails across 65 acres, or venture half a mile to Old Man's Cave and the best hiking in the Hocking Hills.",
    icon: "trails",
    image: "/images/misc/trail.svg",
    imageAlt: "Forest hiking trail through the Hocking Hills",
  },
  {
    id: "fire-pits",
    title: "Fire Pits",
    description:
      "Every cabin includes outdoor fire pits and gas grills—perfect for s'mores, stories, and stargazing with the ones you love.",
    icon: "fire",
    image: images.amenities,
    imageAlt: "Guests gathered around an outdoor fire pit at dusk",
  },
  {
    id: "lake",
    title: "Lake Access",
    description:
      "Cast a line in our stocked pond or enjoy peaceful waterfront moments steps from your cabin—fishing gear welcome.",
    icon: "lake",
    image: "/images/misc/lake.svg",
    imageAlt: "Calm lake surrounded by trees",
  },
  {
    id: "hot-tubs",
    title: "Hot Tubs",
    description:
      "Soak under the stars in private hot tubs at select cabins—the ideal way to unwind after a day on the trails.",
    icon: "hot-tub",
    image: "/images/misc/hottub.svg",
    imageAlt: "Outdoor hot tub on a cabin deck",
  },
  {
    id: "games",
    title: "Outdoor Games",
    description:
      "From lawn games to open meadows for play, there's room for kids and kids-at-heart to spread out and have fun.",
    icon: "games",
    image: "/images/misc/meadow.svg",
    imageAlt: "Family playing games on a grassy lawn",
  },
  {
    id: "wifi",
    title: "Wi‑Fi & Workspace",
    description:
      "Stay connected with free WiFi throughout the property—plus streaming HD TVs when you want to log off and relax instead.",
    icon: "wifi",
    image: "/images/misc/workspace.svg",
    imageAlt: "Bright workspace with laptop by a window",
  },
];

export const experienceHighlights = [
  "Pet-friendly across the entire property",
  "Well-appointed kitchens in every cabin",
  "Landlines with free long-distance",
  "Streaming HD TVs & Blu-ray players",
  "Onsite event space for 250+ guests",
  "Ranked #1 on TripAdvisor in the region",
];
