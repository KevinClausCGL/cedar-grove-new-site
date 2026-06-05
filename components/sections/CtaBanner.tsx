import { Button } from "@/components/ui/Button";
import Link from "next/link";

export function CtaBanner() {
  return (
    <section
      id="contact"
      className="relative overflow-hidden bg-forest py-20 md:py-28"
    >
      <div
        className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg width=\'60\' height=\'60\' viewBox=\'0 0 60 60\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cg fill=\'none\' fill-rule=\'evenodd\'%3E%3Cg fill=\'%23ffffff\' fill-opacity=\'0.03\'%3E%3Cpath d=\'M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z\'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E')] opacity-80"
        aria-hidden
      />
      <div
        className="absolute inset-0 bg-gradient-to-br from-forest-dark via-forest to-forest-light/80"
        aria-hidden
      />

      <div className="container-content relative text-center">
        <p className="eyebrow text-cedar-300">Ready to escape busy?</p>
        <h2 className="mx-auto mt-4 max-w-3xl font-display text-3xl font-semibold text-cream sm:text-display-md">
          Make Cedar Grove your home base in the Hocking Hills
        </h2>
        <p className="lead mx-auto mt-6 max-w-xl text-cedar-100">
          Reserve a cabin for two or book the entire property for your wedding,
          reunion, or corporate retreat. Our team is here to help plan every
          detail.
        </p>
        <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <Link href="tel:+17405551234">
            <Button className="w-full min-w-[200px] bg-cream text-forest hover:bg-cream-muted sm:w-auto">
              Call (740) 555-1234
            </Button>
          </Link>
          <Link href="/contact">
            <Button
              variant="secondary"
              className="w-full min-w-[200px] border-cream text-cream hover:bg-cream hover:text-forest sm:w-auto"
            >
              Contact Us
            </Button>
          </Link>
        </div>
        <p className="mt-8 text-sm text-cedar-400">
          Pet-friendly · Free WiFi · Hot tubs · ½ mile from Old Man&apos;s Cave
        </p>
      </div>
    </section>
  );
}
