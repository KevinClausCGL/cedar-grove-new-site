import { CabinsGrid } from "@/components/cabins/CabinsGrid";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { PageHero } from "@/components/layout/PageHero";
import { JsonLd } from "@/components/seo/JsonLd";
import { CtaBanner } from "@/components/sections/CtaBanner";
import { images } from "@/lib/images";
import { REVALIDATE_SECONDS } from "@/lib/image-sizes";
import { createPageMetadata } from "@/lib/seo";
import { getLodgingBusinessJsonLd } from "@/lib/structured-data";
import type { Metadata } from "next";

export const revalidate = REVALIDATE_SECONDS;

export const metadata: Metadata = createPageMetadata({
  title: "Our Cabins & Lodges",
  description:
    "Explore eight unique cabins and lodges at Cedar Grove—from cozy two-guest retreats to lodges for up to 30 guests, with hot tubs and fire pits in the Hocking Hills.",
  path: "/cabins",
  image: images.cabinsHero,
});

export default function CabinsPage() {
  return (
    <>
      <JsonLd data={getLodgingBusinessJsonLd()} />
      <div className="relative">
        <Header overlay />
        <PageHero
          eyebrow="Accommodations"
          title="Our Cabins"
          description="Six cabins and two lodges on 65 wooded acres—each with its own character, modern comforts, and easy access to the best of the Hocking Hills."
          compact
        />
      </div>
      <main>
        <CabinsGrid />
        <CtaBanner />
      </main>
      <Footer />
    </>
  );
}
