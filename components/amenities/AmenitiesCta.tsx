import { Button } from "@/components/ui/Button";
import Link from "next/link";

export function AmenitiesCta() {
  return (
    <section className="section-padding bg-cream-muted">
      <div className="container-content">
        <div className="relative overflow-hidden rounded-2xl border border-cedar-200/60 bg-white px-8 py-14 text-center shadow-card md:px-16 md:py-20">
          <div
            className="absolute inset-0 bg-gradient-to-br from-cedar-50 via-cream to-cedar-100/50"
            aria-hidden
          />
          <div className="relative mx-auto max-w-2xl">
            <p className="eyebrow">Your retreat awaits</p>
            <h2 className="mt-4 font-display text-3xl font-semibold text-forest sm:text-display-md">
              Ready to experience Cedar Grove?
            </h2>
            <p className="lead mx-auto mt-5">
              Browse our cabins and lodges, then book your stay in the heart of
              the Hocking Hills—half a mile from Old Man&apos;s Cave.
            </p>
            <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Link href="/cabins">
                <Button className="w-full min-w-[200px] sm:w-auto">
                  View Cabins
                </Button>
              </Link>
              <Link href="/contact">
                <Button variant="secondary" className="w-full min-w-[200px] sm:w-auto">
                  Book Your Stay
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
