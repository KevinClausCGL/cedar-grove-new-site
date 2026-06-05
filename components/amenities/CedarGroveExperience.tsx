import { OptimizedImage } from "@/components/ui/OptimizedImage";
import { experienceHighlights } from "@/lib/amenities";
import { images } from "@/lib/images";
import { imageSizes } from "@/lib/image-sizes";

export function CedarGroveExperience() {
  const { width, height } = imageSizes.retreat;

  return (
    <section className="section-padding overflow-hidden bg-forest text-cream">
      <div className="container-content">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <p className="eyebrow text-cedar-300">The Cedar Grove Experience</p>
            <h2 className="mt-3 font-display text-display-md font-semibold text-cream">
              More than amenities—a place to truly unwind
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-cedar-100">
              Cedar Grove blends the rustic charm of the Hocking Hills with
              thoughtful modern comforts on 65 private acres.
            </p>
          </div>

          <div>
            <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-cedar-800 shadow-card">
              <OptimizedImage
                src={images.retreat}
                alt="Panoramic view of forested hills at Cedar Grove Retreat"
                width={width}
                height={height}
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
            <ul className="mt-8 grid gap-3 sm:grid-cols-2">
              {experienceHighlights.map((item) => (
                <li
                  key={item}
                  className="flex items-center gap-3 rounded-lg border border-cedar-700/40 bg-forest-light/50 px-4 py-3 text-sm text-cedar-100"
                >
                  <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-cedar-400/30 text-xs" aria-hidden>
                    ✓
                  </span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
