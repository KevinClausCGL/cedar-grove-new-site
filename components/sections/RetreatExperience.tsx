import { OptimizedImage } from "@/components/ui/OptimizedImage";
import { images } from "@/lib/images";
import { imageSizes } from "@/lib/image-sizes";

const highlights = [
  { value: "65", label: "Wooded acres" },
  { value: "½ mi", label: "To Old Man's Cave" },
  { value: "8", label: "Lodging options" },
  { value: "#1", label: "TripAdvisor in region" },
];

const experiences = [
  "Wake to songbirds and mist rolling through the hollow",
  "Hike private trails or cast a line in our stocked pond",
  "Unwind in a hot tub under a canopy of stars",
  "Gather around fire pits with family long after sunset",
];

export function RetreatExperience() {
  const { width, height } = imageSizes.retreat;

  return (
    <section id="retreat" className="section-padding overflow-hidden bg-forest text-cream">
      <div className="container-content">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <div className="relative order-2 lg:order-1">
            <div className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-cedar-800 shadow-card lg:aspect-[4/5]">
              <OptimizedImage
                src={images.retreat}
                alt="Misty forest valley at sunrise in the Hocking Hills"
                width={width}
                height={height}
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
          </div>

          <div className="order-1 lg:order-2">
            <p className="eyebrow text-cedar-300">The Cedar Grove Experience</p>
            <h2 className="mt-3 font-display text-display-md font-semibold text-cream">
              A true forest retreat—without sacrificing comfort
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-cedar-100">
              Cedar Grove isn&apos;t just a place to sleep. It&apos;s 65 acres where
              couples reconnect, families reunite, and celebrations unfold against a
              backdrop of hemlock, sandstone, and star-filled sky.
            </p>
            <ul className="mt-8 space-y-4">
              {experiences.map((item) => (
                <li key={item} className="flex gap-3 text-cedar-100">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-cedar-400" aria-hidden />
                  {item}
                </li>
              ))}
            </ul>
            <dl className="mt-12 grid grid-cols-2 gap-6 border-t border-cedar-700/50 pt-10 sm:grid-cols-4">
              {highlights.map((item) => (
                <div key={item.label}>
                  <dt className="font-display text-3xl font-semibold text-cream md:text-4xl">
                    {item.value}
                  </dt>
                  <dd className="mt-1 text-sm text-cedar-300">{item.label}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
