import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { Button } from "@/components/ui/Button";
import { createPageMetadata } from "@/lib/seo";
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = createPageMetadata({
  title: "Cabin Not Found",
  description: "The requested cabin could not be found at Cedar Grove Lodging.",
  path: "/cabins",
  noIndex: true,
});

export default function CabinNotFound() {
  return (
    <>
      <Header />
      <main className="section-padding bg-cream">
        <div className="container-content max-w-xl text-center">
          <p className="eyebrow">Not found</p>
          <h1 className="mt-3 font-display text-display-md font-semibold">
            Cabin not found
          </h1>
          <p className="lead mt-4">
            We couldn&apos;t find that accommodation. Browse our full collection
            of cabins and lodges.
          </p>
          <Link href="/cabins" className="mt-8 inline-block">
            <Button>View All Cabins</Button>
          </Link>
        </div>
      </main>
      <Footer />
    </>
  );
}
