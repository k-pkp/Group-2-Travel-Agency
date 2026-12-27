import { useNavigate } from "react-router-dom";
import { MapPin, Star } from "lucide-react";
import { ratingLabel } from "@/lib/rating";

interface HotelDetailsProps {
  id: number;
  name: string;
  address: string;
  price: number;
  rating: number;
  reviews: string;
  checkInDate: string;
  checkOutDate: string;
}

/** Title block of the details page: name, stars, address, score, price and booking button. */
function HotelDetails({ id, name, address, price, rating, reviews, checkInDate, checkOutDate }: HotelDetailsProps) {
  const navigate = useNavigate();

  /** Opens the booking page for this hotel with the chosen dates. */
  const handle_book = () => {
    navigate(`/Booking?id=${id}&checkInDate=${checkInDate}&checkOutDate=${checkOutDate}`);
  };

  return (
    <div className="mt-6 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
      <div className="min-w-0">
        <h1 className="text-3xl font-bold tracking-tight text-foreground">{name}</h1>
        <div className="mt-2 flex items-center gap-1" aria-label={`Rated ${rating} out of 5`}>
          {[1, 2, 3, 4, 5].map((star) => (
            <Star
              key={star}
              className={`h-4 w-4 ${star <= Math.round(rating) ? "fill-amber-400 text-amber-400" : "text-slate-300"}`}
              aria-hidden="true"
            />
          ))}
        </div>
        <p className="mt-2 flex items-center gap-1.5 text-sm text-muted-foreground">
          <MapPin className="h-4 w-4 shrink-0" aria-hidden="true" />
          {address}
        </p>
        <div className="mt-3 flex items-center gap-2 text-sm">
          <span className="rounded-md bg-primary px-2 py-1 font-bold text-primary-foreground">{rating.toFixed(1)}</span>
          <span className="font-semibold text-foreground">{ratingLabel(rating)}</span>
          <span className="text-muted-foreground">· {reviews} reviews</span>
        </div>
      </div>
      <div className="flex items-center gap-5 sm:flex-col sm:items-end sm:gap-3">
        <p className="text-3xl font-bold text-foreground">
          ${Number(price).toFixed(0)}
          <span className="text-sm font-medium text-muted-foreground"> / night</span>
        </p>
        <button
          onClick={handle_book}
          className="inline-flex h-12 items-center justify-center rounded-xl bg-primary px-8 text-sm font-semibold text-primary-foreground shadow-sm transition hover:bg-primary/90"
        >
          Book now
        </button>
      </div>
    </div>
  );
}

export default HotelDetails;
