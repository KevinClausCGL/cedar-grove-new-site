import { MobileNav } from "@/components/layout/MobileNav";
import { mainNavLinks } from "@/lib/navigation";
import Link from "next/link";

export function Header({ overlay = false }: { overlay?: boolean }) {
  return (
    <header
      className={`z-50 w-full ${
        overlay
          ? "absolute inset-x-0 top-0 border-b border-white/10 bg-forest-dark/20 backdrop-blur-sm"
          : "sticky top-0 border-b border-cedar-200/50 bg-cream/95 backdrop-blur-sm"
      }`}
    >
      <div className="container-content relative flex items-center justify-between py-4">
        <Link href="/" className="group flex flex-col">
          <span
            className={`font-display text-2xl font-semibold transition-colors ${
              overlay
                ? "text-cream group-hover:text-cedar-100"
                : "text-forest group-hover:text-forest-light"
            }`}
          >
            Cedar Grove
          </span>
          <span
            className={`text-xs font-medium uppercase tracking-[0.2em] ${
              overlay ? "text-cedar-300" : "text-cedar-600"
            }`}
          >
            Lodging & Events
          </span>
        </Link>

        <nav className="hidden items-center gap-8 md:flex" aria-label="Main">
          {mainNavLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`text-sm font-medium transition-colors ${
                overlay
                  ? "text-cedar-100 hover:text-white"
                  : "text-cedar-800 hover:text-forest"
              }`}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Link
            href="/contact"
            className={`btn-primary hidden text-sm md:inline-flex ${
              overlay ? "bg-cream text-forest hover:bg-cream-muted" : ""
            }`}
          >
            Reserve Your Stay
          </Link>
          <MobileNav overlay={overlay} />
        </div>
      </div>
    </header>
  );
}
