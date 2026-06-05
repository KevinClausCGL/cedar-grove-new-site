import { HeroBackground } from "@/components/ui/HeroBackground";
import { images } from "@/lib/images";

type PageHeroProps = {
  eyebrow?: string;
  title: string;
  description?: string;
  image?: string;
  imageAlt?: string;
  compact?: boolean;
};

export function PageHero({
  eyebrow,
  title,
  description,
  image = images.cabinsHero,
  imageAlt = "Scenic view at Cedar Grove Retreat",
  compact = false,
}: PageHeroProps) {
  return (
    <section
      className={`relative flex items-end overflow-hidden ${
        compact ? "min-h-[50vh] md:min-h-[55vh]" : "min-h-[60vh] md:min-h-[65vh]"
      }`}
    >
      <HeroBackground src={image} alt={imageAlt} />
      <div className="hero-overlay" aria-hidden />

      <div className="container-content relative z-10 w-full pb-16 pt-32 md:pb-20 md:pt-40">
        <div className="max-w-2xl">
          {eyebrow && <p className="eyebrow text-cedar-300">{eyebrow}</p>}
          <h1
            className={`font-display text-4xl font-semibold leading-[1.1] text-cream sm:text-5xl md:text-display-lg ${
              eyebrow ? "mt-3" : ""
            }`}
          >
            {title}
          </h1>
          {description && (
            <p className="mt-5 text-lg leading-relaxed text-cedar-100 md:text-xl">
              {description}
            </p>
          )}
        </div>
      </div>

      <div className="absolute bottom-0 inset-x-0 h-20 bg-gradient-to-t from-cream to-transparent" aria-hidden />
    </section>
  );
}
