import { GallerySection } from "@/components/gallery/GallerySection";
import { gallerySections } from "@/lib/gallery";

export function GalleryContent() {
  return (
    <section className="section-padding section-overlap-top bg-cream">
      <div className="container-content">
        <div className="mx-auto max-w-2xl text-center">
          <p className="eyebrow">Photo Gallery</p>
          <p className="lead mt-3">
            A glimpse of life at Cedar Grove—replace these placeholders with your
            own photography when ready.
          </p>
        </div>

        <div className="mt-14 space-y-16 md:space-y-20">
          {gallerySections.map((section, index) => (
            <GallerySection
              key={section.id}
              section={section}
              priorityImages={index === 0}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
