import { AmenityGrid } from "@/components/amenities/AmenityGrid";
import { AmenitiesCta } from "@/components/amenities/AmenitiesCta";
import { CedarGroveExperience } from "@/components/amenities/CedarGroveExperience";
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
  title: "Amenities",
  description:
    "Cedar Grove amenities include hiking trails, fire pits, lake access, hot tubs, outdoor games, and WiFi—on 65 pet-friendly acres near Old Man's Cave.",
  path: "/amenities",
  image: images.amenitiesHero,
});

export default function AmenitiesPage() {
  return (
    <>
      <JsonLd
        data={getWebPageJsonLd(
          "Amenities at Cedar Grove Lodging",
          "Trails, fire pits, hot tubs, and more on our Hocking Hills retreat property.",
          "/amenities"
        )}
      />
      <div className="relative">
        <Header overlay />
        <PageHero
          eyebrow="Amenities"
          title="Comfort meets the great outdoors"
          description="Trails, fire pits, hot tubs, and every thoughtful touch you need—on 65 private acres just half a mile from Old Man's Cave."
          image={images.amenitiesHero}
          imageAlt="Welcoming cabin porch overlooking peaceful woodland"
          compact
        />
      </div>
      <main>
        <AmenityGrid />
        <CedarGroveExperience />
        <AmenitiesCta />
      </main>
      <Footer />
    </>
  );
}
