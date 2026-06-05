import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { JsonLd } from "@/components/seo/JsonLd";
import { CtaBanner } from "@/components/sections/CtaBanner";
import { Hero } from "@/components/sections/Hero";
import { RetreatExperience } from "@/components/sections/RetreatExperience";
import { ServiceCards } from "@/components/sections/ServiceCards";
import { Testimonials } from "@/components/sections/Testimonials";
import { REVALIDATE_SECONDS } from "@/lib/image-sizes";
import { createPageMetadata } from "@/lib/seo";
import { getLodgingBusinessJsonLd } from "@/lib/structured-data";
import { siteConfig } from "@/lib/site";
import type { Metadata } from "next";

export const revalidate = REVALIDATE_SECONDS;

export const metadata: Metadata = createPageMetadata({
  title: siteConfig.name,
  description: siteConfig.description,
  path: "/",
});

export default function Home() {
  return (
    <>
      <JsonLd data={getLodgingBusinessJsonLd()} />
      <div className="relative">
        <Header overlay />
        <Hero />
      </div>
      <main>
        <ServiceCards />
        <RetreatExperience />
        <Testimonials />
        <CtaBanner />
      </main>
      <Footer />
    </>
  );
}
