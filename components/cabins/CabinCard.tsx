import { Button } from "@/components/ui/Button";
import { OptimizedImage } from "@/components/ui/OptimizedImage";
import type { Cabin } from "@/lib/cabins";
import { imageSizes } from "@/lib/image-sizes";
import Link from "next/link";

type CabinCardProps = {
  cabin: Cabin;
};

export function CabinCard({ cabin }: CabinCardProps) {
  const { width, height } = imageSizes.card;
  const occupancyLabel =
    cabin.maxOccupancy === 1
      ? "1 guest"
      : `Up to ${cabin.maxOccupancy} guests`;

  return (
    <article className="group flex flex-col overflow-hidden rounded-xl border border-cedar-200/60 bg-white shadow-soft transition-shadow duration-300 hover:-translate-y-0.5 hover:shadow-card">
      <div className="image-card">
        <OptimizedImage
          src={cabin.image}
          alt={cabin.imageAlt}
          width={width}
          height={height}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-forest-dark/50 to-transparent" />
        <span className="absolute left-4 top-4 rounded-full bg-cream/95 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-forest">
          {cabin.type}
        </span>
        <span className="absolute bottom-4 right-4 rounded-lg bg-forest/90 px-3 py-1.5 text-sm font-medium text-cream">
          {occupancyLabel}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-6 md:p-7">
        <h2 className="font-display text-2xl font-semibold text-forest">
          {cabin.name}
        </h2>
        <p className="mt-3 flex-1 leading-relaxed text-cedar-700">
          {cabin.description}
        </p>
        <p className="mt-4 flex items-center gap-2 text-sm font-medium text-bark">
          <span className="sr-only">Max occupancy:</span>
          {cabin.maxOccupancy} guests max
        </p>
        <Link href={`/cabins/${cabin.slug}`} className="mt-6">
          <Button className="w-full sm:w-auto">View Details</Button>
        </Link>
      </div>
    </article>
  );
}
