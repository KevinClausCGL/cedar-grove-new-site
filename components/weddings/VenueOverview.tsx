import { venueDetails } from "@/lib/weddings";

export function VenueOverview() {
  return (
    <section className="section-padding -mt-8 bg-cream pt-8 md:-mt-12 md:pt-12">
      <div className="container-content">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16 lg:items-center">
          <div>
            <p className="eyebrow">The Venue</p>
            <h2 className="mt-3 font-display text-display-md font-semibold">
              {venueDetails.name}
            </h2>
            <p className="lead mt-5">{venueDetails.description}</p>
            <div className="mt-8 inline-flex items-center gap-3 rounded-xl border border-cedar-200/60 bg-white px-5 py-4 shadow-soft">
              <span className="flex h-12 w-12 items-center justify-center rounded-full bg-forest font-display text-lg font-semibold text-cream">
                250+
              </span>
              <div>
                <p className="font-semibold text-forest">Event capacity</p>
                <p className="text-sm text-cedar-600">
                  Banquet & meeting space · {venueDetails.capacity}
                </p>
              </div>
            </div>
          </div>

          <div className="rounded-xl border border-cedar-200/60 bg-cream-muted p-6 md:p-8">
            <p className="eyebrow">Perfect for</p>
            <ul className="mt-5 grid gap-3 sm:grid-cols-2">
              {venueDetails.eventTypes.map((type) => (
                <li
                  key={type}
                  className="flex items-center gap-3 rounded-lg bg-white px-4 py-3 text-sm font-medium text-cedar-800 shadow-soft"
                >
                  <span
                    className="h-1.5 w-1.5 shrink-0 rounded-full bg-bark-light"
                    aria-hidden
                  />
                  {type}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
