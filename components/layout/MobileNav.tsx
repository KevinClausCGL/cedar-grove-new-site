"use client";

import { mobileNavLinks } from "@/lib/navigation";
import Link from "next/link";
import { useState } from "react";

export function MobileNav({ overlay = false }: { overlay?: boolean }) {
  const [open, setOpen] = useState(false);

  const linkClass = overlay
    ? "text-cedar-100 hover:text-white"
    : "text-cedar-800 hover:text-forest";

  const buttonClass = overlay
    ? "text-cream hover:bg-white/10"
    : "text-forest hover:bg-cedar-100";

  return (
    <div className="md:hidden">
      <button
        type="button"
        className={`rounded-lg p-2 transition-colors ${buttonClass}`}
        onClick={() => setOpen(!open)}
        aria-expanded={open}
        aria-controls="mobile-menu"
        aria-label={open ? "Close menu" : "Open menu"}
      >
        {open ? (
          <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden>
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        ) : (
          <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden>
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        )}
      </button>

      {open && (
        <nav
          id="mobile-menu"
          className={`absolute left-0 right-0 top-full border-t px-6 py-4 shadow-card ${
            overlay
              ? "border-white/10 bg-forest-dark/95 backdrop-blur-md"
              : "border-cedar-200/60 bg-cream"
          }`}
        >
          <ul className="flex flex-col gap-1">
            {mobileNavLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className={`block rounded-lg px-3 py-2.5 text-sm font-medium transition-colors ${linkClass}`}
                  onClick={() => setOpen(false)}
                >
                  {link.label}
                </Link>
              </li>
            ))}
            <li className="mt-2 border-t border-cedar-200/30 pt-2">
              <Link
                href="/contact"
                className="btn-primary block text-center text-sm"
                onClick={() => setOpen(false)}
              >
                Reserve Your Stay
              </Link>
            </li>
          </ul>
        </nav>
      )}
    </div>
  );
}
