import Link from "next/link";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="mt-auto border-t border-cedar-200/60 bg-forest text-cream">
      <div className="container-content section-padding pb-12 pt-16 md:pt-20">
        <div className="grid gap-12 md:grid-cols-3">
          <div>
            <p className="font-display text-2xl font-semibold">Cedar Grove</p>
            <p className="mt-2 text-sm leading-relaxed text-cedar-200">
              65-acre retreat in the heart of the Hocking Hills, just half a mile
              from Old Man&apos;s Cave State Park.
            </p>
          </div>

          <div>
            <p className="eyebrow text-cedar-300">Explore</p>
            <ul className="mt-4 space-y-2 text-sm">
              <li>
                <Link href="/cabins" className="text-cedar-200 transition-colors hover:text-white">
                  Cabins & Lodges
                </Link>
              </li>
              <li>
                <Link href="/weddings" className="text-cedar-200 transition-colors hover:text-white">
                  Weddings & Events
                </Link>
              </li>
              <li>
                <Link href="/amenities" className="text-cedar-200 transition-colors hover:text-white">
                  Amenities
                </Link>
              </li>
              <li>
                <Link href="/gallery" className="text-cedar-200 transition-colors hover:text-white">
                  Gallery
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <p className="eyebrow text-cedar-300">Contact</p>
            <address className="mt-4 space-y-2 text-sm not-italic text-cedar-200">
              <p>Hocking Hills, Ohio</p>
              <p>
                <a href="tel:+17405551234" className="transition-colors hover:text-white">
                  (740) 555-1234
                </a>
              </p>
              <p>
                <a
                  href="mailto:stay@cedargrovelodging.com"
                  className="transition-colors hover:text-white"
                >
                  stay@cedargrovelodging.com
                </a>
              </p>
            </address>
          </div>
        </div>

        <div className="mt-12 border-t border-cedar-700/50 pt-8 text-center text-sm text-cedar-400">
          <p>&copy; {year} Cedar Grove Lodging. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
