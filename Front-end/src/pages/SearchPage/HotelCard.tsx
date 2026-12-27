import { useNavigate } from "react-router-dom";
import { MapPin, Pencil, Star, Trash2 } from "lucide-react";
import { ratingLabel } from "@/lib/rating";

interface HotelCardProps {
  id: number;
  image: string;
  name: string;
  address: string;
  rating: string;
  reviews: string;
  price: number;
  onDelete: (id: number) => void;
  isEditorMode: boolean;
  checkInDate: string;
  checkOutDate: string;
  onEdit: (hotel: any) => void;
}

/** One search result: photo, name, location, score, price and a details button. */
function HotelCard({
  id,
  image,
  name,
  address,
  rating,
  reviews,
  price,
  onDelete,
  isEditorMode,
  checkInDate,
  checkOutDate,
  onEdit,
}: HotelCardProps) {
  const navigate = useNavigate();
  const numeric_rating = Number(rating) || 0;
  const details_path = `/Details?id=${id}&checkInDate=${checkInDate}&checkOutDate=${checkOutDate}`;

  return (
    <article className="group relative flex flex-col overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-slate-900/5 transition hover:shadow-lg sm:flex-row">
      <div className="relative aspect-[4/3] shrink-0 overflow-hidden bg-slate-200 sm:aspect-auto sm:min-h-56 sm:w-72">
        <img
          src={image}
          alt={name}
          loading="lazy"
          className="absolute inset-0 h-full w-full object-cover transition duration-500 group-hover:scale-105"
        />
        {isEditorMode && (
          <div className="absolute right-3 top-3 flex gap-2">
            <button
              onClick={() => onEdit({ id, image, name, address, rating, reviews, price })}
              className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-primary shadow-md transition hover:bg-secondary"
              aria-label={`Edit ${name}`}
            >
              <Pencil className="h-4 w-4" />
            </button>
            <button
              onClick={() => onDelete(id)}
              className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-rose-600 shadow-md transition hover:bg-rose-50"
              aria-label={`Delete ${name}`}
            >
              <Trash2 className="h-4 w-4" />
            </button>
          </div>
        )}
      </div>

      <div className="flex flex-1 flex-col p-5">
        <div className="flex flex-1 flex-col gap-4 sm:flex-row sm:justify-between">
          <div className="min-w-0">
            <h3 className="text-lg font-semibold text-foreground">{name}</h3>
            <p className="mt-1 flex items-center gap-1.5 text-sm text-muted-foreground">
              <MapPin className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span className="truncate">{address}</span>
            </p>
            <div className="mt-3 flex items-center gap-1" aria-label={`Rated ${numeric_rating} out of 5`}>
              {[1, 2, 3, 4, 5].map((star) => (
                <Star
                  key={star}
                  className={`h-4 w-4 ${star <= Math.round(numeric_rating) ? "fill-amber-400 text-amber-400" : "text-slate-300"}`}
                  aria-hidden="true"
                />
              ))}
            </div>
            <div className="mt-3 flex items-center gap-2 text-sm">
              <span className="rounded-md bg-primary px-2 py-1 text-sm font-bold text-primary-foreground">
                {numeric_rating.toFixed(1)}
              </span>
              <span className="font-semibold text-foreground">{ratingLabel(numeric_rating)}</span>
              <span className="text-muted-foreground">· {reviews} reviews</span>
            </div>
          </div>
          <div className="shrink-0 sm:text-right">
            <p className="text-xs text-muted-foreground">from</p>
            <p className="text-2xl font-bold text-foreground">
              ${Number(price).toFixed(0)}
              <span className="text-sm font-medium text-muted-foreground"> / night</span>
            </p>
            <p className="text-xs text-muted-foreground">excl. taxes</p>
          </div>
        </div>
        <button
          onClick={() => navigate(details_path)}
          className="mt-5 inline-flex h-11 w-full items-center justify-center rounded-xl bg-primary text-sm font-semibold text-primary-foreground transition hover:bg-primary/90 sm:ml-auto sm:w-48"
        >
          View details
        </button>
      </div>
    </article>
  );
}

export default HotelCard;
