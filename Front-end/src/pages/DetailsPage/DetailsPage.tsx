import { API_BASE } from "@/lib/api";
import React, { useEffect, useState } from "react";
import Header from "../Header";
import HotelDetails from "./HotelDetails";
import HotelGallery from "./HotelGallery";
import HotelOverview from "./HotelOverview";
import AvailableRooms from "./AvailableRooms";
import LocationMap from "./LocationMap";
import Amenities from "./Amenities";
import Footer from "../Footer";
import { Link, useLocation } from "react-router-dom";
import { ChevronRight } from "lucide-react";

// Define the structure of the Hotel object
interface Hotel {
  id: number;
  image: string;
  name: string;
  address: string;
  rating: number;
  reviews: string;
  price: number;
  city: string;
  country: string;
}

// Define the structure for the API response for hotels
interface HotelApiResponse {
  HotelID: number;
  Image?: string;
  name: string;
  city: string;
  address: string;
  price: string;
  rating: number | string;
  reviews: string;
  country: string;
}

interface ImageApiResponse {
  image_id: number;
  url1: string;
  url2?: string;
  url3?: string;
  url4?: string;
  url5?: string;
  HotelID: number;
}

// Define the structure for the API response for images
const DetailsPage: React.FC = () => {
  const location = useLocation();
  const queryParams = new URLSearchParams(location.search);
  const hotelIdParam = queryParams.get("id"); // Expecting, for example, "1"
  const checkIn = queryParams.get("checkInDate");
  const checkOut = queryParams.get("checkOutDate");
  const [selectedHotel, setSelectedHotel] = useState<Hotel | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    
    Promise.all([
      fetch(`${API_BASE}/hotel`).then((res) => res.json()),
      fetch(`${API_BASE}/image`).then((res) => res.json())
    ])
      .then(([hotelsJson, imagesJson]) => {
        const mappedHotels: Hotel[] = hotelsJson.map((item: HotelApiResponse) => {
          // Find matching image object using HotelID.
          const imageData: ImageApiResponse | undefined = imagesJson.find(
            (img: ImageApiResponse) => img.HotelID === item.HotelID
          );
          return {
            id: item.HotelID,
            image: imageData ? imageData.url1 : "https://placehold.co/300",
            name: item.name,
            address: `${item.address}, ${item.city}`,
            // Ensure rating is a number. If it's not, convert it.
            rating:
              typeof item.rating === "number"
                ? item.rating
                : Number(item.rating),
            reviews: item.reviews,
            price: parseInt(item.price, 10),
            city: item.city,
            country: item.country,
          };
        });
        const hotelMatch = hotelIdParam
          ? mappedHotels.find((hotel) => hotel.id === Number(hotelIdParam))
          : null;
        setSelectedHotel(hotelMatch || null);
      })
      .catch((error) => console.error("Error fetching hotels and images:", error))
      .finally(() => setIsLoading(false));
  }, [hotelIdParam]);

  if (!selectedHotel) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <div className="mx-auto flex max-w-xl flex-col items-center px-4 py-32 text-center">
          {isLoading ? (
            <p className="text-muted-foreground" role="status">Loading hotel details…</p>
          ) : (
            <>
              <h1 className="text-2xl font-bold text-foreground">Hotel not found</h1>
              <p className="mt-2 text-muted-foreground">It may have been removed. Try searching again.</p>
              <Link to="/search" className="mt-6 inline-flex h-11 items-center rounded-xl bg-primary px-6 text-sm font-semibold text-primary-foreground hover:bg-primary/90">
                Browse stays
              </Link>
            </>
          )}
        </div>
      </div>
    );
  }


  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="mx-auto max-w-7xl px-4 pt-8 sm:px-6 lg:px-8">
        <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1.5 text-sm text-muted-foreground">
          <Link to={`/search?destination=${encodeURIComponent(selectedHotel.country)}`} className="hover:text-primary">
            {selectedHotel.country}
          </Link>
          <ChevronRight className="h-4 w-4" aria-hidden="true" />
          <Link to={`/search?destination=${encodeURIComponent(selectedHotel.city)}`} className="hover:text-primary">
            {selectedHotel.city}
          </Link>
          <ChevronRight className="h-4 w-4" aria-hidden="true" />
          <span className="font-medium text-foreground" aria-current="page">{selectedHotel.name}</span>
        </nav>

        <HotelDetails
          id={selectedHotel.id}
          name={selectedHotel.name}
          address={selectedHotel.address}
          price={selectedHotel.price}
          rating={selectedHotel.rating}
          reviews={selectedHotel.reviews}
          checkInDate={checkIn || ""}
          checkOutDate={checkOut || ""}
        />

        <HotelGallery />

        <div className="divide-y divide-border">
          <HotelOverview
            description={`${selectedHotel.name} sits in the heart of ${selectedHotel.city}, a short walk from local markets, cafés and transport links. Rooms are bright and quiet, with fast Wi-Fi and comfortable beds, and the team at the front desk can arrange airport transfers, tours and restaurant bookings around the clock.`}
            rating={selectedHotel.rating}
            reviews={selectedHotel.reviews}
          />
          <AvailableRooms
            id={selectedHotel.id}
            image={selectedHotel.image}
            name={selectedHotel.name}
            price={selectedHotel.price}
            checkInDate={checkIn || ""}
            checkOutDate={checkOut || ""}
          />
          <LocationMap name={selectedHotel.name} address={selectedHotel.address} />
          <Amenities />
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default DetailsPage;