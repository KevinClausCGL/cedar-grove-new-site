import { contactInfo } from "@/lib/contact";
import Link from "next/link";

export function ContactInfo() {
  return (
    <div className="flex flex-col gap-8">
      <div>
        <p className="eyebrow">Get in touch</p>
        <h2 className="mt-3 font-display text-2xl font-semibold text-forest md:text-3xl">
          We&apos;re here to help plan your stay
        </h2>
        <p className="mt-4 text-cedar-700 leading-relaxed">
          Questions about cabins, weddings, or availability? Reach out by phone,
          email, or the form—we typically respond within one business day.
        </p>
      </div>

      <ul className="space-y-6">
        <li>
          <p className="text-xs font-semibold uppercase tracking-widest text-cedar-600">
            Phone
          </p>
          <a
            href={contactInfo.phone.href}
            className="mt-1 block font-display text-xl font-semibold text-forest transition-colors hover:text-forest-light"
          >
            {contactInfo.phone.display}
          </a>
        </li>
        <li>
          <p className="text-xs font-semibold uppercase tracking-widest text-cedar-600">
            Email
          </p>
          <a
            href={contactInfo.email.href}
            className="mt-1 block text-forest link-underline"
          >
            {contactInfo.email.display}
          </a>
          <p className="mt-2 text-sm text-cedar-600">
            Events:{" "}
            <a
              href={contactInfo.eventsEmail.href}
              className="text-forest hover:underline"
            >
              {contactInfo.eventsEmail.display}
            </a>
          </p>
        </li>
        <li>
          <p className="text-xs font-semibold uppercase tracking-widest text-cedar-600">
            Address
          </p>
          <address className="mt-1 not-italic text-cedar-800">
            <p className="font-medium text-forest">{contactInfo.address.line1}</p>
            <p>{contactInfo.address.line2}</p>
          </address>
          <p className="mt-2 text-sm text-cedar-600">
            Half a mile from Old Man&apos;s Cave State Park
          </p>
        </li>
      </ul>

      <div className="overflow-hidden rounded-xl border border-cedar-200/60 shadow-soft">
        <div className="relative flex aspect-[16/10] flex-col items-center justify-center bg-cedar-100 p-6 text-center">
          <div
            className="absolute inset-0 bg-[linear-gradient(135deg,_rgba(30,58,47,0.06)_0%,_rgba(200,214,204,0.3)_100%)]"
            aria-hidden
          />
          <svg
            className="relative h-10 w-10 text-forest"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            aria-hidden
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={1.5}
              d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
            />
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={1.5}
              d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
            />
          </svg>
          <p className="relative mt-3 font-display text-lg font-semibold text-forest">
            Map placeholder
          </p>
          <p className="relative mt-1 text-sm text-cedar-600">
            Interactive map embed coming soon
          </p>
          <Link
            href={`https://www.google.com/maps/search/?api=1&query=${contactInfo.address.mapsQuery}`}
            target="_blank"
            rel="noopener noreferrer"
            className="relative mt-4 text-sm font-semibold text-forest hover:underline"
          >
            Open in Google Maps →
          </Link>
        </div>
      </div>
    </div>
  );
}
