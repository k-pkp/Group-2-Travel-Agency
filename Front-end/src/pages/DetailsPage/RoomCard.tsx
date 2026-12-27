import { useNavigate } from "react-router-dom";

interface RoomCardProps {
  id: number;
  image: string;
  name: string;
  detail: string;
  hotelName: string;
  price: number;
  checkInDate: string;
  checkOutDate: string;
}

/** One bookable room row: thumbnail, room name, details, price and book button. */
function RoomCard({ id, image, name, detail, hotelName, price, checkInDate, checkOutDate }: RoomCardProps) {
  const navigate = useNavigate();

  /** Opens the booking page for this hotel with the chosen dates. */
  const handle_book = () => {
    navigate(`/Booking?id=${id}&checkInDate=${checkInDate}&checkOutDate=${checkOutDate}`);
  };

  return (
    <div className="flex flex-col gap-4 p-4 sm:flex-row sm:items-center sm:justify-between">
      <div className="flex items-center gap-4">
        <img src={image} alt={`${name} at ${hotelName}`} loading="lazy" className="h-16 w-16 shrink-0 rounded-xl object-cover" />
        <div>
          <p className="font-semibold text-foreground">{name}</p>
          <p className="text-sm text-muted-foreground">{detail}</p>
        </div>
      </div>
      <div className="flex items-center justify-between gap-6 sm:justify-end">
        <p className="text-xl font-bold text-foreground">
          ${price}
          <span className="text-sm font-medium text-muted-foreground"> / night</span>
        </p>
        <button
          onClick={handle_book}
          className="inline-flex h-11 items-center justify-center rounded-xl bg-primary px-6 text-sm font-semibold text-primary-foreground transition hover:bg-primary/90"
        >
          Book now
        </button>
      </div>
    </div>
  );
}

export default RoomCard;
