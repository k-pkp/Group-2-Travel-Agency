import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

interface DestinationCardProps {
  city: string;
  description: string;
  price: number;
  imageUrl: string;
}

/** Photo card for one destination that links to its search results. */
function DestinationCard({ city, description, price, imageUrl }: DestinationCardProps) {
  return (
    <Link
      to={`/search?destination=${encodeURIComponent(city)}`}
      className="group relative block aspect-[3/4] overflow-hidden rounded-2xl bg-slate-200 shadow-md ring-1 ring-slate-900/5 transition duration-300 hover:-translate-y-1 hover:shadow-xl"
      aria-label={`See stays in ${city}, from $${price} per night`}
    >
      <img
        src={imageUrl}
        alt=""
        loading="lazy"
        className="absolute inset-0 h-full w-full object-cover transition duration-500 group-hover:scale-105"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/20 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 p-5 text-white">
        <p className="text-sm font-medium text-sky-200">{description}</p>
        <h3 className="mt-1 text-2xl font-bold">{city}</h3>
        <div className="mt-4 flex items-center justify-between">
          <p className="text-sm text-slate-200">
            from <span className="text-lg font-semibold text-white">${price}</span> / night
          </p>
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white/15 ring-1 ring-white/30 backdrop-blur transition group-hover:bg-white group-hover:text-primary">
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </span>
        </div>
      </div>
    </Link>
  );
}

export default DestinationCard;
