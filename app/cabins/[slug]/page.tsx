import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { JsonLd } from "@/components/seo/JsonLd";
import { Button } from "@/components/ui/Button";
import { getAllCabins, getCabinBySlug } from "@/lib/cabins";
import { REVALIDATE_SECONDS } from "@/lib/image-sizes";
import { createPageMetadata } from "@/lib/seo";
import { getWebPageJsonLd } from "@/lib/structured-data";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

export const revalidate = REVALIDATE_SECONDS;

type PageProps = {
  params: { slug: string };
};

export function generateStaticParams() {
  return getAllCabins().map((cabin) => ({
    slug: cabin.slug,
  }));
}

export function generateMetadata({ params }: PageProps): Metadata {
  const cabin = getCabinBySlug(params.slug);

  if (!cabin) {
    return createPageMetadata({
      title: "Cabin Not Found",
      description: "The requested cabin could not be found at Cedar Grove Lodging.",
      path: `/cabins/${params.slug}`,
      noIndex: true,
    });
  }

  return createPageMetadata({
    title: `${cabin.name} — ${cabin.type === "lodge" ? "Lodge" : "Cabin"}`,
    description: `${cabin.description} Sleeps up to ${cabin.maxOccupancy} guests at Cedar Grove in the Hocking Hills.`,
    path: `/cabins/${cabin.slug}`,
    image: cabin.image,
  });
}

/**
 * Placeholder for full cabin detail pages.
 * Extend with galleries, amenities, availability, and booking when ready.
 */
export default function CabinDetailPage({ params }: PageProps) {
  const cabin = getCabinBySlug(params.slug);

  if (!cabin) {
    notFound();
  }

  return (
    <>
      <JsonLd
        data={getWebPageJsonLd(
          cabin.name,
          cabin.description,
          `/cabins/${cabin.slug}`
        )}
      />
      <Header />
      <main className="section-padding bg-cream">
        <div className="container-content max-w-2xl">
          <p className="eyebrow">Coming soon</p>
          <h1 className="mt-3 font-display text-display-md font-semibold">
            {cabin.name}
          </h1>
          <p className="lead mt-4">{cabin.description}</p>
          <p className="mt-4 text-sm font-medium text-bark">
            Max occupancy: {cabin.maxOccupancy} guests · {cabin.type}
          </p>
          <p className="mt-6 text-cedar-600">
            Full cabin details, photo gallery, and booking will be available
            here soon.
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            <Link href="/cabins">
              <Button variant="secondary">All Cabins</Button>
            </Link>
            <Link href="/contact">
              <Button>Check Availability</Button>
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
