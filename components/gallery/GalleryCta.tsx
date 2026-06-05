import { Button } from "@/components/ui/Button";
import Link from "next/link";

export function GalleryCta() {
  return (
    <section className="section-padding bg-cream-muted">
      <div className="container-content text-center">
        <p className="eyebrow">See it in person</p>
        <h2 className="mt-3 font-display text-display-md font-semibold">
          Ready to explore Cedar Grove?
        </h2>
        <p className="lead mx-auto mt-4 max-w-xl">
          Browse our cabins or get in touch to plan your Hocking Hills getaway.
        </p>
        <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <Link href="/cabins">
            <Button className="w-full min-w-[180px] sm:w-auto">View Cabins</Button>
          </Link>
          <Link href="/contact">
            <Button variant="secondary" className="w-full min-w-[180px] sm:w-auto">
              Contact Us
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
}
