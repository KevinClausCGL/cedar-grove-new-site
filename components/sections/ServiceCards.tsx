import { OptimizedImage } from "@/components/ui/OptimizedImage";
import { images } from "@/lib/images";
import { imageSizes } from "@/lib/image-sizes";
import Link from "next/link";

const services = [
  {
    id: "cabins",
    title: "Cabins & Lodges",
    description:
      "Eight unique stays from cozy two-guest cabins to lodges for up to 85—hot tubs, full kitchens, and fire pits included.",
    href: "/cabins",
    image: images.cabins,
    imageAlt: "Rustic cabin nestled among trees",
  },
  {
    id: "weddings",
    title: "Weddings & Events",
    description:
      "The Haven event center, wooded ceremony amphitheater, and on-site lodging so your guests never have to leave the property.",
    href: "/weddings",
    image: images.weddings,
    imageAlt: "Outdoor wedding venue in a forest setting",
  },
  {
    id: "amenities",
    title: "Amenities",
    description:
      "Pet-friendly property with trails, fishing, WiFi, streaming, and event space for 250+—ranked #1 on TripAdvisor in the region.",
    href: "/amenities",
    image: images.amenities,
    imageAlt: "Campfire and outdoor gathering at dusk",
  },
];

export function ServiceCards() {
  const { width, height } = imageSizes.card;

  return (
    <section className="section-padding section-overlap-top bg-cream">
      <div className="container-content">
        <div className="mx-auto max-w-2xl text-center">
          <p className="eyebrow">Plan Your Stay</p>
          <h2 className="mt-3 font-display text-display-md font-semibold">
            Everything you need in one place
          </h2>
          <p className="lead mt-4">
            Whether you&apos;re booking a romantic getaway or hosting a
            once-in-a-lifetime celebration, Cedar Grove has a space for you.
          </p>
        </div>

        <div className="mt-14 grid gap-8 lg:grid-cols-3">
          {services.map((service) => (
            <Link
              key={service.id}
              href={service.href}
              id={service.id}
              className="group block overflow-hidden rounded-xl border border-cedar-200/60 bg-white shadow-soft transition-shadow duration-300 hover:-translate-y-0.5 hover:shadow-card"
            >
              <div className="image-card rounded-t-xl">
                <OptimizedImage
                  src={service.image}
                  alt={service.imageAlt}
                  width={width}
                  height={height}
                  fill
                  sizes="(max-width: 1024px) 100vw, 33vw"
                  className="transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-forest-dark/40 to-transparent" />
              </div>
              <div className="p-6 md:p-8">
                <h3 className="font-display text-2xl font-semibold text-forest">
                  {service.title}
                </h3>
                <p className="mt-3 text-cedar-700">{service.description}</p>
                <span className="mt-4 inline-block text-sm font-semibold text-forest group-hover:underline">
                  Learn more →
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
