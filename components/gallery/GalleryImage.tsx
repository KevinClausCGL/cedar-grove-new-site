import { OptimizedImage } from "@/components/ui/OptimizedImage";
import type { GalleryImage as GalleryImageType } from "@/lib/gallery";
import { imageSizes } from "@/lib/image-sizes";

type GalleryImageProps = {
  image: GalleryImageType;
  priority?: boolean;
};

export function GalleryImage({ image, priority = false }: GalleryImageProps) {
  const { width, height } = imageSizes.galleryThumb;

  return (
    <figure className="group relative aspect-[4/3] overflow-hidden rounded-xl border border-cedar-200/40 bg-cedar-100 shadow-soft transition-shadow duration-300 hover:shadow-card">
      <OptimizedImage
        src={image.src}
        alt={image.alt}
        width={width}
        height={height}
        priority={priority}
        fill
        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
        className="transition-transform duration-500 group-hover:scale-105"
      />
      <div className="absolute inset-0 bg-forest-dark/0 transition-colors duration-300 group-hover:bg-forest-dark/10" aria-hidden />
      <figcaption className="sr-only">{image.alt}</figcaption>
    </figure>
  );
}
