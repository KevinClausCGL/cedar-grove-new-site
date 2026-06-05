import { OptimizedImage } from "@/components/ui/OptimizedImage";
import { imageSizes } from "@/lib/image-sizes";

type HeroBackgroundProps = {
  src: string;
  alt: string;
  priority?: boolean;
};

/** Full-bleed hero background with reserved aspect ratio to limit layout shift */
export function HeroBackground({ src, alt, priority = false }: HeroBackgroundProps) {
  const { width, height } = imageSizes.hero;

  return (
    <div className="absolute inset-0 overflow-hidden">
      <OptimizedImage
        src={src}
        alt={alt}
        width={width}
        height={height}
        priority={priority}
        fill
        sizes="100vw"
        className="min-h-full min-w-full"
      />
    </div>
  );
}
