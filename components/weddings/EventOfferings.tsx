import { OptimizedImage } from "@/components/ui/OptimizedImage";
import { eventOfferings } from "@/lib/weddings";
import { imageSizes } from "@/lib/image-sizes";

export function EventOfferings() {
  const { width, height } = imageSizes.card;

  return (
    <section className="section-padding bg-cream-muted">
      <div className="container-content">
        <div className="mx-auto max-w-2xl text-center">
          <p className="eyebrow">Celebrate Your Way</p>
          <h2 className="mt-3 font-display text-display-md font-semibold">
            Spaces & services tailored to your vision
          </h2>
          <p className="lead mt-4">
            From the first look among the trees to the last dance at The Haven,
            every detail is designed to feel effortless and unforgettable.
          </p>
        </div>

        <div className="mt-14 grid gap-8 lg:grid-cols-3">
          {eventOfferings.map((offering) => (
            <article
              key={offering.id}
              className="group overflow-hidden rounded-xl border border-cedar-200/60 bg-white shadow-soft transition-shadow duration-300 hover:-translate-y-0.5 hover:shadow-card"
            >
              <div className="image-card">
                <OptimizedImage
                  src={offering.image}
                  alt={offering.imageAlt}
                  width={width}
                  height={height}
                  fill
                  sizes="(max-width: 1024px) 100vw, 33vw"
                  className="transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-forest-dark/45 to-transparent" />
              </div>
              <div className="p-6 md:p-8">
                <h3 className="font-display text-2xl font-semibold text-forest">
                  {offering.title}
                </h3>
                <p className="mt-3 leading-relaxed text-cedar-700">
                  {offering.description}
                </p>
                <ul className="mt-5 space-y-2 border-t border-cedar-200/60 pt-5">
                  {offering.highlights.map((item) => (
                    <li key={item} className="flex gap-2 text-sm text-cedar-700">
                      <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-forest" aria-hidden />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
