import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { MapPin, Star } from "lucide-react";
import { API_BASE } from "@/lib/api";

type FeaturedHotel = {
  id: number;
  name: string;
  city: string;
  country: string;
  rating: number;
  reviews: string;
  price: number;
  image: string | null;
};

/** Loads hotels and images from the API and keeps the four best-rated ones. */
async function load_featured_hotels(): Promise<FeaturedHotel[]> {
  const [hotel_response, image_response] = await Promise.all([
    fetch(`${API_BASE}/hotel`),
    fetch(`${API_BASE}/image`),
  ]);
  const hotel_rows: any[] = await hotel_response.json();
  const image_rows: any[] = await image_response.json();

  const hotels: FeaturedHotel[] = hotel_rows.map((row) => {
    const image_row = image_rows.find((image) => image.HotelID === row.HotelID);
    return {
      id: row.HotelID,
      name: row.name,
      city: row.city,
      country: row.country,
      rating: Number(row.rating) || 0,
      reviews: String(row.reviews ?? ""),
      price: Number(row.price) || 0,
      image: image_row?.url1 ?? null,
    };
  });
  hotels.sort((first, second) => second.rating - first.rating);
  return hotels.slice(0, 4);
}

/** Grey placeholder card shown while hotels load. */
function FeaturedSkeleton() {
  return (
    <div className="overflow-hidden rounded-2xl bg-white ring-1 ring-slate-900/5" aria-hidden="true">
      <div className="aspect-[4/3] animate-pulse bg-slate-200" />
      <div className="space-y-3 p-4">
        <div className="h-4 w-3/4 animate-pulse rounded bg-slate-200" />
        <div className="h-3 w-1/2 animate-pulse rounded bg-slate-200" />
        <div className="h-4 w-1/3 animate-pulse rounded bg-slate-200" />
      </div>
    </div>
  );
}

/** "Top-rated stays" row on the landing page, filled from the hotel API. */
function FeaturedStays() {
  const [hotels, set_hotels] = useState<FeaturedHotel[] | null>(null);
  const [has_error, set_has_error] = useState(false);

  useEffect(() => {
    load_featured_hotels()
      .then(set_hotels)
      .catch(() => set_has_error(true));
  }, []);

  if (has_error) {
    return null;
  }

  return (
    <section className="bg-white py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <p className="text-sm font-semibold uppercase tracking-wider text-primary">Guest favourites</p>
        <h2 className="mt-2 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">Top-rated stays</h2>
        <p className="mt-3 max-w-2xl text-muted-foreground">Loved by travelers for their service, location and value.</p>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {hotels === null
            ? [0, 1, 2, 3].map((index) => <FeaturedSkeleton key={index} />)
            : hotels.map((hotel) => (
                <Link
                  key={hotel.id}
                  to={`/Details?id=${hotel.id}`}
                  className="group overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-slate-900/5 transition duration-300 hover:-translate-y-1 hover:shadow-lg"
                >
                  <div className="relative aspect-[4/3] overflow-hidden bg-slate-200">
                    {hotel.image && (
                      <img
                        src={hotel.image}
                        alt={`${hotel.name} in ${hotel.city}`}
                        loading="lazy"
                        className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                      />
                    )}
                    <span className="absolute left-3 top-3 inline-flex items-center gap-1 rounded-full bg-white/95 px-2.5 py-1 text-xs font-semibold text-foreground shadow-sm">
                      <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" aria-hidden="true" />
                      {hotel.rating.toFixed(1)}
                    </span>
                  </div>
                  <div className="p-4">
                    <h3 className="truncate font-semibold text-foreground group-hover:text-primary">{hotel.name}</h3>
                    <p className="mt-1 flex items-center gap-1 text-sm text-muted-foreground">
                      <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                      {hotel.city}, {hotel.country}
                    </p>
                    <p className="mt-3 text-sm text-muted-foreground">
                      <span className="text-lg font-bold text-foreground">${hotel.price.toFixed(0)}</span> / night
                    </p>
                  </div>
                </Link>
              ))}
        </div>
      </div>
    </section>
  );
}

export default FeaturedStays;
