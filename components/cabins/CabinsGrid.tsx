import { CabinCard } from "@/components/cabins/CabinCard";
import { getAllCabins } from "@/lib/cabins";

export function CabinsGrid() {
  const cabins = getAllCabins();

  return (
    <section className="section-padding section-overlap-top bg-cream">
      <div className="container-content">
        <div className="mx-auto max-w-2xl text-center">
          <p className="eyebrow">Eight Unique Stays</p>
          <h2 className="mt-3 font-display text-display-md font-semibold">
            From intimate cabins to group lodges
          </h2>
          <p className="lead mt-4">
            Every accommodation includes well-appointed kitchens, outdoor fire
            pits, free WiFi, and the peace of our 65-acre forest retreat.
          </p>
        </div>

        <ul className="mt-14 grid list-none gap-8 sm:grid-cols-2 lg:grid-cols-3" role="list">
          {cabins.map((cabin) => (
            <li key={cabin.slug}>
              <CabinCard cabin={cabin} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
