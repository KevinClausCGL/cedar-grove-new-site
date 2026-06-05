import { Button } from "@/components/ui/Button";
import Link from "next/link";

export function ScheduleTourCta() {
  return (
    <section
      id="schedule-tour"
      className="section-padding bg-cream"
    >
      <div className="container-content">
        <div className="relative overflow-hidden rounded-2xl border border-cedar-200/60 bg-forest px-8 py-14 text-center shadow-card md:px-16 md:py-20">
          <div
            className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_rgba(160,184,167,0.15)_0%,_transparent_55%)]"
            aria-hidden
          />
          <div className="relative mx-auto max-w-2xl">
            <p className="eyebrow text-cedar-300">Plan Your Celebration</p>
            <h2 className="mt-4 font-display text-3xl font-semibold text-cream sm:text-display-md">
              Schedule a Tour
            </h2>
            <p className="lead mx-auto mt-5 text-cedar-100">
              Walk the grounds, see The Haven and our ceremony amphitheater, and
              meet our events team. We&apos;ll help you imagine your perfect day
              at Cedar Grove.
            </p>
            <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Link href="mailto:events@cedargrovelodging.com?subject=Schedule%20a%20Tour">
                <Button className="w-full min-w-[220px] bg-cream text-forest hover:bg-cream-muted sm:w-auto">
                  Schedule a Tour
                </Button>
              </Link>
              <Link href="tel:+17405551234">
                <Button
                  variant="secondary"
                  className="w-full min-w-[220px] border-cream text-cream hover:bg-cream hover:text-forest sm:w-auto"
                >
                  Call (740) 555-1234
                </Button>
              </Link>
            </div>
            <p className="mt-8 text-sm text-cedar-400">
              Tours available by appointment · On-site lodging for your wedding party
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
