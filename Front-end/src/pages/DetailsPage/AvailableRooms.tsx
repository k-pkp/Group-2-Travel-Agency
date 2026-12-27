import RoomCard from "./RoomCard";

interface AvailableRoomsProps {
  id: number;
  image: string;
  name: string;
  price: number;
  checkInDate: string;
  checkOutDate: string;
}

const room_types = [
  { label: "Superior Double", detail: "1 double bed · 24 m² · City view", price_multiplier: 1 },
  { label: "Deluxe Twin", detail: "2 single beds · 30 m² · Balcony", price_multiplier: 1.25 },
  { label: "Junior Suite", detail: "1 king bed · 45 m² · Lounge area", price_multiplier: 1.7 },
];

/** List of room types for the hotel, priced from its base nightly rate. */
function AvailableRooms({ id, image, name, price, checkInDate, checkOutDate }: AvailableRoomsProps) {
  return (
    <section className="py-10" aria-labelledby="rooms-heading">
      <h2 id="rooms-heading" className="text-xl font-bold text-foreground">Available rooms</h2>
      <div className="mt-5 divide-y divide-border overflow-hidden rounded-2xl bg-white ring-1 ring-slate-900/5">
        {room_types.map((room) => (
          <RoomCard
            key={room.label}
            id={id}
            image={image}
            name={room.label}
            detail={room.detail}
            hotelName={name}
            price={Math.round(price * room.price_multiplier)}
            checkInDate={checkInDate}
            checkOutDate={checkOutDate}
          />
        ))}
      </div>
    </section>
  );
}

export default AvailableRooms;
