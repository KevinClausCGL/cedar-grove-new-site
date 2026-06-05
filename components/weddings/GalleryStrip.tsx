import { OptimizedImage } from "@/components/ui/OptimizedImage";
import { galleryImages } from "@/lib/weddings";
import { imageSizes } from "@/lib/image-sizes";

export function GalleryStrip() {
  const { width, height } = imageSizes.galleryThumb;

  return (
    <section className="overflow-hidden bg-forest py-12 md:py-16" aria-label="Event gallery preview">
      <div className="container-content mb-8 md:mb-10">
        <p className="eyebrow text-cedar-300">Gallery</p>
        <h2 className="mt-2 font-display text-2xl font-semibold text-cream md:text-3xl">
          Moments made in the Hocking Hills
        </h2>
      </div>

      <div className="flex gap-4 overflow-x-auto px-6 pb-2 md:gap-5 lg:px-8">
        {galleryImages.map((image, index) => (
          <figure
            key={image.src}
            className="relative h-56 w-72 shrink-0 overflow-hidden rounded-xl bg-cedar-800 shadow-card sm:h-64 sm:w-80 md:h-72 md:w-96"
          >
            <OptimizedImage
              src={image.src}
              alt={image.alt}
              width={width}
              height={height}
              priority={index < 2}
              fill
              sizes="384px"
              className="transition-transform duration-500 hover:scale-105"
            />
            <figcaption className="sr-only">{image.alt}</figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
