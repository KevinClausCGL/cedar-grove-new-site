import { GalleryImage } from "@/components/gallery/GalleryImage";
import type { GallerySection as GallerySectionType } from "@/lib/gallery";

type GallerySectionProps = {
  section: GallerySectionType;
  priorityImages?: boolean;
};

export function GallerySection({ section, priorityImages = false }: GallerySectionProps) {
  return (
    <section
      id={section.id}
      className="scroll-mt-24 border-b border-cedar-200/50 pb-16 last:border-b-0 last:pb-0 md:pb-20"
      aria-labelledby={`gallery-${section.id}-heading`}
    >
      <div className="mb-8 md:mb-10">
        <h2
          id={`gallery-${section.id}-heading`}
          className="font-display text-2xl font-semibold text-forest md:text-3xl"
        >
          {section.title}
        </h2>
        <p className="mt-2 max-w-xl text-cedar-600">{section.description}</p>
      </div>

      <ul
        className="grid list-none grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3 lg:gap-6 xl:grid-cols-4"
        role="list"
      >
        {section.images.map((image, index) => (
          <li key={`${section.id}-${image.src}`}>
            <GalleryImage
              image={image}
              priority={priorityImages && index < 4}
            />
          </li>
        ))}
      </ul>
    </section>
  );
}
