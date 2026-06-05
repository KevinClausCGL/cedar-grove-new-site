import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { PageHero } from "@/components/layout/PageHero";
import { JsonLd } from "@/components/seo/JsonLd";
import { EventOfferings } from "@/components/weddings/EventOfferings";
import { GalleryStrip } from "@/components/weddings/GalleryStrip";
import { ScheduleTourCta } from "@/components/weddings/ScheduleTourCta";
import { VenueOverview } from "@/components/weddings/VenueOverview";
import { images } from "@/lib/images";
import { REVALIDATE_SECONDS } from "@/lib/image-sizes";
import { createPageMetadata } from "@/lib/seo";
import { getEventVenueJsonLd } from "@/lib/structured-data";
import type { Metadata } from "next";

export const revalidate = REVALIDATE_SECONDS;

export const metadata: Metadata = createPageMetadata({
  title: "Weddings & Events",
  description:
    "Host your wedding or celebration at Cedar Grove—The Haven event center, wooded ceremony amphitheater, and on-site lodging for up to 250+ guests in the Hocking Hills.",
  path: "/weddings",
  image: images.weddingsHero,
});

export default function WeddingsPage() {
  return (
    <>
      <JsonLd data={getEventVenueJsonLd()} />
      <div className="relative">
        <Header overlay />
        <PageHero
          eyebrow="Weddings & Events"
          title="Celebrate among the trees"
          description="Say “I do” in the Hocking Hills—with a wooded ceremony amphitheater, The Haven event center, and lodging for your entire wedding party on one breathtaking property."
          image={images.weddingsHero}
          imageAlt="Romantic outdoor wedding reception in a forest setting"
          compact
        />
      </div>
      <main>
        <VenueOverview />
        <EventOfferings />
        <GalleryStrip />
        <ScheduleTourCta />
      </main>
      <Footer />
    </>
  );
}
