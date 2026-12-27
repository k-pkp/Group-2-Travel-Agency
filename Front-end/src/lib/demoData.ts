/**
 * Fictional seed data for demo mode. Shapes match the MySQL tables returned
 * by Back-end/server.js so pages work the same with or without the backend.
 */

/** Builds a sized Unsplash image URL from a photo id. */
const unsplash = (photo_id: string) =>
  `https://images.unsplash.com/photo-${photo_id}?auto=format&fit=crop&w=1200&q=75`;

export type HotelRow = {
  HotelID: number;
  name: string;
  address: string;
  city: string;
  country: string;
  rating: string;
  reviews: string;
  price: number;
  room: number | null;
  isAvailable: number;
};

export type ImageRow = {
  image_id: number;
  HotelID: number;
  url1: string | null;
  url2: string | null;
  url3: string | null;
  url4: string | null;
  url5: string | null;
};

export type UserRow = {
  UserID: number;
  Name: string;
  UserType: "Guest" | "Admin" | "Employee";
  email: string;
  PasswordHash: string;
  PhoneNumber: string;
  DateOfBirth: string;
  Address: string;
};

export type BookingRow = {
  BookingID: number;
  UserID: number;
  HotelID: number;
  StartDate: string;
  EndDate: string;
  NumberOfRoom: number;
  TotalPrice: number;
  Status: string;
};

export type PaymentMethodRow = {
  PaymentMethodID: number;
  UserID: number;
  HolderName: string;
  CardNumber: string;
  ExpirationDate: string;
  BillingAddress: string;
};

export type DemoDatabase = {
  hotels: HotelRow[];
  images: ImageRow[];
  users: UserRow[];
  bookings: BookingRow[];
  paymentMethods: PaymentMethodRow[];
};

const photo = {
  lobby: unsplash("1566073771259-6a8506099945"),
  pool_resort: unsplash("1582719478250-c89cae4dc85b"),
  beach_villa: unsplash("1551882547-ff40c63fe5fa"),
  tropical_pool: unsplash("1520250497591-112f2f40a3f4"),
  facade: unsplash("1542314831-068cd1dbfeeb"),
  infinity_pool: unsplash("1571896349842-33c89424de2d"),
  suite: unsplash("1611892440504-42a792e24d32"),
  bedroom: unsplash("1590490360182-c33d57733427"),
  twin_room: unsplash("1578683010236-d716f9a3f461"),
  bathroom: unsplash("1584132967334-10e028bd69f7"),
  terrace: unsplash("1596394516093-501ba68a0ba6"),
  modern_room: unsplash("1618773928121-c32242e63f39"),
  king_room: unsplash("1631049307264-da0ec9d70304"),
  resort_aerial: unsplash("1564501049412-61c2a3083791"),
  cozy_room: unsplash("1445019980597-93fa8acb246c"),
  boutique: unsplash("1561501900-3701fa6a0864"),
  city_view: unsplash("1535827841776-24afc1e255ac"),
  hillside: unsplash("1549294413-26f195200c16"),
  loft: unsplash("1455587734955-081b22074882"),
  palms: unsplash("1559599238-308793637427"),
  dining: unsplash("1586375300773-8384e3e4916f"),
  skyline: unsplash("1512918728675-ed5a9ecdebfd"),
  lagoon: unsplash("1540541338287-41700207dee6"),
  garden: unsplash("1600011689032-8b628b8a8747"),
};

const hotels: HotelRow[] = [
  { HotelID: 1, name: "The Riverside Atelier", address: "48 Charoen Krung Rd", city: "Bangkok", country: "Thailand", rating: "4.8", reviews: "1,284", price: 189, room: 14, isAvailable: 1 },
  { HotelID: 2, name: "Saffron Courtyard Hotel", address: "12 Sukhumvit Soi 24", city: "Bangkok", country: "Thailand", rating: "4.5", reviews: "862", price: 124, room: 22, isAvailable: 1 },
  { HotelID: 3, name: "Andaman Cove Resort", address: "18 Kata Noi Rd", city: "Phuket", country: "Thailand", rating: "4.9", reviews: "2,041", price: 265, room: 9, isAvailable: 1 },
  { HotelID: 4, name: "Teak & Lantern House", address: "6 Ratchadamnoen Rd", city: "Chiang Mai", country: "Thailand", rating: "4.6", reviews: "734", price: 98, room: 18, isAvailable: 1 },
  { HotelID: 5, name: "Kintsugi Garden Inn", address: "3-11 Gion-machi", city: "Kyoto", country: "Japan", rating: "4.7", reviews: "1,105", price: 212, room: 7, isAvailable: 1 },
  { HotelID: 6, name: "Shibuya Skyline Suites", address: "2-24-1 Dogenzaka", city: "Tokyo", country: "Japan", rating: "4.4", reviews: "1,967", price: 238, room: 31, isAvailable: 1 },
  { HotelID: 7, name: "Maison Lumière", address: "17 Rue de Rivoli", city: "Paris", country: "France", rating: "4.6", reviews: "1,452", price: 310, room: 12, isAvailable: 1 },
  { HotelID: 8, name: "The Thames Ledger", address: "90 Southwark St", city: "London", country: "United Kingdom", rating: "4.3", reviews: "988", price: 276, room: 20, isAvailable: 1 },
  { HotelID: 9, name: "Ubud Rice Terrace Villas", address: "88 Jalan Raya Tegallalang", city: "Bali", country: "Indonesia", rating: "4.9", reviews: "1,630", price: 172, room: 6, isAvailable: 1 },
  { HotelID: 10, name: "Harbourline Hotel", address: "5 Marina View", city: "Singapore", country: "Singapore", rating: "4.5", reviews: "2,310", price: 295, room: 26, isAvailable: 1 },
  { HotelID: 11, name: "Coral Lagoon Retreat", address: "Hulhumalé Lagoon Drive", city: "Malé", country: "Maldives", rating: "4.8", reviews: "542", price: 420, room: 5, isAvailable: 1 },
  { HotelID: 12, name: "Old Quarter Lantern Hotel", address: "21 Hang Bac St", city: "Hanoi", country: "Vietnam", rating: "4.2", reviews: "611", price: 76, room: 16, isAvailable: 1 },
];

const gallery: Record<number, string[]> = {
  1: [photo.lobby, photo.suite, photo.bathroom, photo.dining, photo.city_view],
  2: [photo.boutique, photo.modern_room, photo.twin_room, photo.bathroom, photo.dining],
  3: [photo.pool_resort, photo.beach_villa, photo.king_room, photo.terrace, photo.palms],
  4: [photo.garden, photo.cozy_room, photo.bedroom, photo.dining, photo.terrace],
  5: [photo.hillside, photo.cozy_room, photo.garden, photo.bathroom, photo.suite],
  6: [photo.skyline, photo.modern_room, photo.loft, photo.city_view, photo.bathroom],
  7: [photo.facade, photo.suite, photo.bedroom, photo.dining, photo.bathroom],
  8: [photo.city_view, photo.loft, photo.twin_room, photo.lobby, photo.bathroom],
  9: [photo.tropical_pool, photo.resort_aerial, photo.king_room, photo.terrace, photo.garden],
  10: [photo.infinity_pool, photo.skyline, photo.modern_room, photo.dining, photo.bathroom],
  11: [photo.lagoon, photo.beach_villa, photo.suite, photo.palms, photo.pool_resort],
  12: [photo.loft, photo.bedroom, photo.cozy_room, photo.dining, photo.city_view],
};

const images: ImageRow[] = hotels.map((hotel, index) => {
  const urls = gallery[hotel.HotelID];
  return {
    image_id: index + 1,
    HotelID: hotel.HotelID,
    url1: urls[0],
    url2: urls[1],
    url3: urls[2],
    url4: urls[3],
    url5: urls[4],
  };
});

const users: UserRow[] = [
  { UserID: 1, Name: "Alex Morgan", UserType: "Guest", email: "guest@traveloke.demo", PasswordHash: "demo1234", PhoneNumber: "081-234-5678", DateOfBirth: "1998-04-12", Address: "221 Rama IV Rd, Bangkok" },
  { UserID: 2, Name: "Sam Rivera", UserType: "Admin", email: "admin@traveloke.demo", PasswordHash: "admin1234", PhoneNumber: "089-876-5432", DateOfBirth: "1993-09-02", Address: "77 Nimman Rd, Chiang Mai" },
];

const bookings: BookingRow[] = [
  { BookingID: 1, UserID: 1, HotelID: 3, StartDate: "2027-01-14", EndDate: "2027-01-18", NumberOfRoom: 1, TotalPrice: 1060, Status: "Confirmed" },
  { BookingID: 2, UserID: 1, HotelID: 5, StartDate: "2027-03-02", EndDate: "2027-03-05", NumberOfRoom: 1, TotalPrice: 636, Status: "Pending" },
  { BookingID: 3, UserID: 2, HotelID: 10, StartDate: "2027-02-10", EndDate: "2027-02-12", NumberOfRoom: 2, TotalPrice: 1180, Status: "Confirmed" },
];

const paymentMethods: PaymentMethodRow[] = [
  { PaymentMethodID: 1, UserID: 1, HolderName: "Alex Morgan", CardNumber: "4111111111111111", ExpirationDate: "2029-08-31", BillingAddress: "221 Rama IV Rd, Bangkok" },
  { PaymentMethodID: 2, UserID: 2, HolderName: "Sam Rivera", CardNumber: "5555555555554444", ExpirationDate: "2028-11-30", BillingAddress: "77 Nimman Rd, Chiang Mai" },
];

/** Returns a fresh deep copy of the seed so callers can mutate it freely. */
export function createSeedDatabase(): DemoDatabase {
  return structuredClone({ hotels, images, users, bookings, paymentMethods });
}

export const DEMO_ACCOUNTS = [
  { label: "Guest", email: "guest@traveloke.demo", password: "demo1234" },
  { label: "Admin", email: "admin@traveloke.demo", password: "admin1234" },
];
