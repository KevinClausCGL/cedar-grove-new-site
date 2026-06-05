import { Button } from "@/components/ui/Button";
import { HeroBackground } from "@/components/ui/HeroBackground";
import { images } from "@/lib/images";
import Link from "next/link";

export function Hero() {
  return (
    <section className="relative flex min-h-[88vh] items-center overflow-hidden">
      <HeroBackground
        src={images.hero}
        alt="Forest canopy at Cedar Grove Retreat in the Hocking Hills"
        priority
      />
      <div className="hero-overlay" aria-hidden />

      <div className="container-content relative z-10 py-28 md:py-36">
        <div className="max-w-2xl lg:max-w-3xl">
          <p className="eyebrow text-cedar-300">Hocking Hills · Ohio</p>
          <h1 className="mt-4 font-display text-4xl font-semibold leading-[1.08] text-cream sm:text-5xl md:text-display-xl">
            Your forest retreat awaits at Cedar Grove
          </h1>
          <p className="mt-6 text-lg leading-relaxed text-cedar-100 md:text-xl">
            Escape busy on 65 wooded acres—six cabins, two lodges, and a
            contemporary event venue just half a mile from Old Man&apos;s Cave.
          </p>
          <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:flex-wrap">
            <Link href="/cabins">
              <Button className="w-full sm:w-auto">Explore Cabins</Button>
            </Link>
            <Link href="/contact">
              <Button
                variant="secondary"
                className="w-full border-cream text-cream hover:bg-cream hover:text-forest sm:w-auto"
              >
                Check Availability
              </Button>
            </Link>
          </div>
        </div>
      </div>

      <div className="absolute bottom-0 inset-x-0 h-24 bg-gradient-to-t from-cream to-transparent" aria-hidden />
    </section>
  );
}
