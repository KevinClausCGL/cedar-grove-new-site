import { GalleryContent } from "@/components/gallery/GalleryContent";
import { GalleryCta } from "@/components/gallery/GalleryCta";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { PageHero } from "@/components/layout/PageHero";
import { JsonLd } from "@/components/seo/JsonLd";
import { images } from "@/lib/images";
import { REVALIDATE_SECONDS } from "@/lib/image-sizes";
import { createPageMetadata } from "@/lib/seo";
import { getWebPageJsonLd } from "@/lib/structured-data";
import type { Metadata } from "next";

export const revalidate = REVALIDATE_SECONDS;

export const metadata: Metadata = createPageMetadata({
  title: "Photo Gallery",
  description:
    "Browse photos of Cedar Grove Lodging—cabins, weddings, forest trails, and outdoor spaces on our 65-acre Hocking Hills retreat.",
  path: "/gallery",
  image: images.galleryHero,
});

export default function GalleryPage() {
  return (
    <>
      <JsonLd
        data={getWebPageJsonLd(
          "Cedar Grove Lodging Gallery",
          "Photos of cabins, weddings, property trails, and outdoor spaces.",
          "/gallery"
        )}
      />
      <div className="relative">
        <Header overlay />
        <PageHero
          eyebrow="Cedar Grove"
          title="Gallery"
          description="Explore our cabins, events, trails, and outdoor spaces through the lens of the Hocking Hills."
          image={images.galleryHero}
          imageAlt="Scenic lake and forest view at Cedar Grove Retreat"
          compact
        />
      </div>
      <main>
        <GalleryContent />
        <GalleryCta />
      </main>
      <Footer />
    </>
  );
}
