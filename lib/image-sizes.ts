/** Standard dimensions for layout stability (width × height) */
export const imageSizes = {
  hero: { width: 1920, height: 1080 },
  heroCompact: { width: 1920, height: 1080 },
  card: { width: 800, height: 600 },
  cardWide: { width: 800, height: 600 },
  retreat: { width: 1200, height: 900 },
  og: { width: 1200, height: 630 },
  galleryThumb: { width: 384, height: 288 },
} as const;

export const REVALIDATE_SECONDS = 86_400;
