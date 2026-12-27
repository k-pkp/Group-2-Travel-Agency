import { Link } from "react-router-dom";
import DestinationCard from "./DestinationCard";

const destinations = [
  {
    city: "Bangkok",
    description: "Street food & rooftop bars",
    price: 98,
    imageUrl:
      "https://images.unsplash.com/photo-1552550018-5253c1b171e1?q=80&w=1200&auto=format&fit=crop",
  },
  {
    city: "Tokyo",
    description: "Neon nights, quiet shrines",
    price: 238,
    imageUrl:
      "https://images.unsplash.com/photo-1596713102414-4d0435fc5ba6?q=80&w=1200&auto=format&fit=crop",
  },
  {
    city: "Paris",
    description: "Cafés along the Seine",
    price: 310,
    imageUrl:
      "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?q=80&w=1200&auto=format&fit=crop",
  },
  {
    city: "London",
    description: "Markets, museums & theatre",
    price: 276,
    imageUrl:
      "https://images.unsplash.com/photo-1547254002-e65e0179fe9f?q=80&w=1200&auto=format&fit=crop",
  },
];

/** Grid of popular destination cards on the landing page. */
function DestinationsSection() {
  return (
    <section id="destinations" className="mx-auto max-w-7xl scroll-mt-20 px-4 py-20 sm:px-6 lg:px-8">
      <div className="mb-10 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-sm font-semibold uppercase tracking-wider text-primary">Trending now</p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">Fall into travel</h2>
          <p className="mt-3 max-w-2xl text-muted-foreground">
            Going home or somewhere new to roam? These are the cities our travelers are booking most this season.
          </p>
        </div>
        <Link
          to="/search"
          className="inline-flex h-11 shrink-0 items-center rounded-lg border border-input bg-white px-5 text-sm font-semibold text-foreground transition hover:border-primary hover:text-primary"
        >
          See all stays
        </Link>
      </div>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {destinations.map((destination) => (
          <DestinationCard key={destination.city} {...destination} />
        ))}
      </div>
    </section>
  );
}

export default DestinationsSection;
