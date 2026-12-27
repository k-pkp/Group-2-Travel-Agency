import { ratingLabel } from "@/lib/rating";

interface HotelOverviewProps {
  description: string;
  rating: number;
  reviews: string;
}

const highlights = ["Near city centre", "Free Wi-Fi", "24-hour front desk", "Free cancellation"];

/** Overview text, score card and quick highlights for the hotel. */
function HotelOverview({ description, rating, reviews }: HotelOverviewProps) {
  return (
    <section className="py-10" aria-labelledby="overview-heading">
      <h2 id="overview-heading" className="text-xl font-bold text-foreground">Overview</h2>
      <p className="mt-3 max-w-3xl leading-relaxed text-muted-foreground">{description}</p>
      <div className="mt-6 flex flex-wrap gap-4">
        <div className="flex min-w-40 flex-col justify-between rounded-2xl bg-primary p-5 text-primary-foreground">
          <span className="text-3xl font-bold">{rating.toFixed(1)}</span>
          <span className="mt-6 font-semibold">{ratingLabel(rating)}</span>
          <span className="text-sm text-blue-100">{reviews} reviews</span>
        </div>
        {highlights.map((highlight) => (
          <div
            key={highlight}
            className="flex min-w-40 items-end rounded-2xl bg-white p-5 font-semibold text-foreground ring-1 ring-slate-900/5"
          >
            {highlight}
          </div>
        ))}
      </div>
    </section>
  );
}

export default HotelOverview;
