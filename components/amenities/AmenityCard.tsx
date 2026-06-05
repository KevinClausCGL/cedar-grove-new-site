import { AmenityIcon } from "@/components/amenities/AmenityIcon";
import { OptimizedImage } from "@/components/ui/OptimizedImage";
import type { Amenity } from "@/lib/amenities";
import { imageSizes } from "@/lib/image-sizes";

type AmenityCardProps = {
  amenity: Amenity;
};

export function AmenityCard({ amenity }: AmenityCardProps) {
  const { width, height } = imageSizes.card;

  return (
    <article className="group overflow-hidden rounded-xl border border-cedar-200/60 bg-white shadow-soft transition-shadow duration-300 hover:-translate-y-0.5 hover:shadow-card">
      <div className="image-card">
        <OptimizedImage
          src={amenity.image}
          alt={amenity.imageAlt}
          width={width}
          height={height}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-forest-dark/50 to-transparent" />
        <div className="absolute bottom-4 left-4 flex h-12 w-12 items-center justify-center rounded-xl bg-cream text-forest shadow-soft">
          <AmenityIcon name={amenity.icon} />
        </div>
      </div>
      <div className="p-6 md:p-7">
        <h2 className="font-display text-xl font-semibold text-forest md:text-2xl">
          {amenity.title}
        </h2>
        <p className="mt-3 leading-relaxed text-cedar-700">{amenity.description}</p>
      </div>
    </article>
  );
}
