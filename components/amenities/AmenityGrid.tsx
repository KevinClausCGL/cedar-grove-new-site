import { AmenityCard } from "@/components/amenities/AmenityCard";
import { amenities } from "@/lib/amenities";

export function AmenityGrid() {
  return (
    <section className="section-padding section-overlap-top bg-cream">
      <div className="container-content">
        <div className="mx-auto max-w-2xl text-center">
          <p className="eyebrow">Property Amenities</p>
          <h2 className="mt-3 font-display text-display-md font-semibold">
            Everything you need for the perfect stay
          </h2>
          <p className="lead mt-4">
            From sunrise hikes to evening fires—relaxation, adventure, and
            connection without leaving the property.
          </p>
        </div>

        <ul className="mt-14 grid list-none gap-8 sm:grid-cols-2 lg:grid-cols-3" role="list">
          {amenities.map((amenity) => (
            <li key={amenity.id}>
              <AmenityCard amenity={amenity} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
