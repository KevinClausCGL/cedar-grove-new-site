/** Local placeholder images in /public/images — replace with Cedar Grove photography */
const img = (path: string) => path;

export const images = {
  hero: img("/images/heroes/home.svg"),
  cabins: img("/images/misc/cabin.svg"),
  weddings: img("/images/misc/wedding.svg"),
  amenities: img("/images/misc/firepit.svg"),
  retreat: img("/images/misc/retreat.svg"),
  cabinsHero: img("/images/heroes/cabins.svg"),
  weddingsHero: img("/images/heroes/weddings.svg"),
  amenitiesHero: img("/images/heroes/amenities.svg"),
  galleryHero: img("/images/heroes/gallery.svg"),
  contactHero: img("/images/heroes/contact.svg"),
  weddingGallery: [
    img("/images/gallery/wedding-1.svg"),
    img("/images/gallery/wedding-2.svg"),
    img("/images/gallery/wedding-3.svg"),
    img("/images/misc/reception.svg"),
    img("/images/misc/ceremony.svg"),
  ],
} as const;
