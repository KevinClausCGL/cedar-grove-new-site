import { mkdir, writeFile, copyFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const publicDir = join(root, "public", "images");

function svg(width, height, label) {
  const fontSize = Math.max(18, Math.min(36, Math.floor(width / 24)));
  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" role="img" aria-label="${label}">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#152a22"/>
      <stop offset="100%" stop-color="#2d5242"/>
    </linearGradient>
  </defs>
  <rect width="100%" height="100%" fill="url(#bg)"/>
  <rect x="0" y="${height - 8}" width="100%" height="8" fill="#5c4a3a" opacity="0.5"/>
  <text x="50%" y="50%" dominant-baseline="middle" text-anchor="middle" fill="#faf9f6" font-family="Georgia, serif" font-size="${fontSize}">${label}</text>
  <text x="50%" y="58%" dominant-baseline="middle" text-anchor="middle" fill="#a0b8a7" font-family="system-ui, sans-serif" font-size="${Math.floor(fontSize * 0.45)}">Cedar Grove · Placeholder</text>
</svg>`;
}

async function writeSvg(relPath, w, h, label) {
  const full = join(publicDir, relPath);
  await mkdir(dirname(full), { recursive: true });
  await writeFile(full, svg(w, h, label), "utf8");
}

async function copyFrom(src, dest) {
  await copyFile(join(publicDir, src), join(publicDir, dest));
}

async function main() {
  const heroes = [
    ["heroes/home.svg", "Home"],
    ["heroes/cabins.svg", "Our Cabins"],
    ["heroes/weddings.svg", "Weddings"],
    ["heroes/amenities.svg", "Amenities"],
    ["heroes/gallery.svg", "Gallery"],
    ["heroes/contact.svg", "Contact"],
  ];

  for (const [path, label] of heroes) {
    await writeSvg(path, 1920, 1080, label);
  }

  await writeSvg("og/default.svg", 1200, 630, "Cedar Grove Lodging");
  await writeSvg("misc/cabin.svg", 800, 600, "Cabin");
  await writeSvg("misc/lodge.svg", 800, 600, "Lodge");
  await writeSvg("misc/wedding.svg", 800, 600, "Wedding");
  await writeSvg("misc/firepit.svg", 800, 600, "Fire Pit");
  await writeSvg("misc/retreat.svg", 1200, 900, "Retreat");
  await writeSvg("misc/lake.svg", 800, 600, "Lake");
  await writeSvg("misc/trail.svg", 800, 600, "Trail");
  await writeSvg("misc/hottub.svg", 800, 600, "Hot Tub");
  await writeSvg("misc/meadow.svg", 800, 600, "Outdoor");
  await writeSvg("misc/workspace.svg", 800, 600, "Workspace");
  await writeSvg("misc/reception.svg", 800, 600, "Reception");
  await writeSvg("misc/ceremony.svg", 800, 600, "Ceremony");

  const cabinSlugs = [
    "cedar-hill",
    "stillwater",
    "oakwood",
    "maplewood",
    "oldfield",
    "pine-grove",
    "deer-run",
    "whispering-pines",
  ];
  for (const slug of cabinSlugs) {
    await copyFrom(
      slug.includes("hill") || slug.includes("stillwater") ? "misc/lodge.svg" : "misc/cabin.svg",
      `cabins/${slug}.svg`
    );
  }

  const galleryNames = [
    "cabin-1",
    "cabin-2",
    "cabin-3",
    "wedding-1",
    "wedding-2",
    "wedding-3",
    "property-1",
    "property-2",
    "property-3",
    "pond-1",
    "pond-2",
    "pond-3",
  ];
  const gallerySources = [
    "misc/cabin.svg",
    "misc/lodge.svg",
    "misc/cabin.svg",
    "misc/wedding.svg",
    "misc/ceremony.svg",
    "misc/reception.svg",
    "misc/trail.svg",
    "misc/retreat.svg",
    "misc/meadow.svg",
    "misc/lake.svg",
    "misc/firepit.svg",
    "misc/hottub.svg",
  ];
  for (let i = 0; i < galleryNames.length; i++) {
    await copyFrom(gallerySources[i], `gallery/${galleryNames[i]}.svg`);
  }

  console.log("Placeholder images written to public/images/");
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
