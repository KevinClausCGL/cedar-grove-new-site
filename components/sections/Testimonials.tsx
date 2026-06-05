const testimonials = [
  {
    quote:
      "Our wedding weekend was flawless. Guests stayed on property, the ceremony in the amphitheater was magical, and the team anticipated every need.",
    author: "Sarah & Michael",
    detail: "Wedding at The Haven · June 2025",
    rating: 5,
  },
  {
    quote:
      "We've rented cabins across the Hocking Hills for years—Cedar Grove is in a league of its own. Immaculate, peaceful, and the hot tub at dusk is unbeatable.",
    author: "The Patterson Family",
    detail: "Family reunion · Cedar Hill Lodge",
    rating: 5,
  },
  {
    quote:
      "Perfect couples getaway. Whispering Pines felt miles from everything yet Old Man's Cave was a short drive. Already booked our return trip.",
    author: "Jamie & Alex",
    detail: "Anniversary stay · Whispering Pines",
    rating: 5,
  },
];

function StarRating({ count }: { count: number }) {
  return (
    <div className="flex gap-0.5" aria-label={`${count} out of 5 stars`}>
      {Array.from({ length: count }).map((_, i) => (
        <svg
          key={i}
          className="h-4 w-4 text-bark-light"
          fill="currentColor"
          viewBox="0 0 20 20"
          aria-hidden
        >
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  );
}

export function Testimonials() {
  return (
    <section id="testimonials" className="section-padding bg-cream-muted">
      <div className="container-content">
        <div className="mx-auto max-w-2xl text-center">
          <p className="eyebrow">Guest Stories</p>
          <h2 className="mt-3 font-display text-display-md font-semibold">
            Loved by visitors near and far
          </h2>
          <p className="lead mt-4">
            Join thousands of guests who have made Cedar Grove their home base in
            the Hocking Hills.
          </p>
        </div>

        <div className="mt-14 grid gap-8 md:grid-cols-3">
          {testimonials.map((item) => (
            <blockquote
              key={item.author}
              className="card flex flex-col"
            >
              <StarRating count={item.rating} />
              <p className="mt-5 flex-1 font-display text-xl leading-snug text-cedar-800">
                &ldquo;{item.quote}&rdquo;
              </p>
              <footer className="mt-6 border-t border-cedar-200/60 pt-6">
                <cite className="not-italic">
                  <p className="font-semibold text-forest">{item.author}</p>
                  <p className="mt-1 text-sm text-cedar-600">{item.detail}</p>
                </cite>
              </footer>
            </blockquote>
          ))}
        </div>
      </div>
    </section>
  );
}
