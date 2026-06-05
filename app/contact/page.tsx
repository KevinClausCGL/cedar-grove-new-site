import { ContactSection } from "@/components/contact/ContactSection";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { PageHero } from "@/components/layout/PageHero";
import { JsonLd } from "@/components/seo/JsonLd";
import { images } from "@/lib/images";
import { REVALIDATE_SECONDS } from "@/lib/image-sizes";
import { createPageMetadata } from "@/lib/seo";
import { getLocalBusinessJsonLd } from "@/lib/structured-data";
import type { Metadata } from "next";

export const revalidate = REVALIDATE_SECONDS;

export const metadata: Metadata = createPageMetadata({
  title: "Contact Us",
  description:
    "Contact Cedar Grove Lodging in the Hocking Hills—call, email, or send a message about cabin reservations, weddings, and group events.",
  path: "/contact",
  image: images.contactHero,
});

export default function ContactPage() {
  return (
    <>
      <JsonLd data={getLocalBusinessJsonLd()} />
      <div className="relative">
        <Header overlay />
        <PageHero
          eyebrow="Cedar Grove Lodging"
          title="Contact Us"
          description="We'd love to hear from you—whether you're planning a getaway, wedding, or group event in the Hocking Hills."
          image={images.contactHero}
          imageAlt="Welcoming view of Cedar Grove Retreat"
          compact
        />
      </div>
      <main>
        <ContactSection />
      </main>
      <Footer />
    </>
  );
}
