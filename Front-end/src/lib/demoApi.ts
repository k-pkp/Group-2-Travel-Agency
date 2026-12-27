/**
 * Demo-mode fetch interceptor.
 *
 * Every request to API_BASE goes through here. Depending on DEMO_MODE it is
 * sent to the real Express backend, answered from the in-browser demo
 * database, or both (real backend first, demo data if the backend is down).
 * The demo database lives in localStorage so changes survive a reload.
 */
import { API_BASE, DEMO_MODE } from "./api";
import { createSeedDatabase, type DemoDatabase } from "./demoData";

const STORAGE_KEY = "traveloke-demo-db-v1";

let backend_unreachable = DEMO_MODE === "true";

/** Reads the demo database from localStorage, or a fresh seed if none is saved. */
function load_database(): DemoDatabase {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      return JSON.parse(saved) as DemoDatabase;
    }
  } catch {
    // Storage blocked or corrupted: fall through to a fresh seed.
  }
  return createSeedDatabase();
}

/** Writes the demo database back to localStorage. */
function save_database(database: DemoDatabase): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(database));
  } catch {
    // Storage unavailable: changes stay in memory for this session only.
  }
}

/** Wraps a value in a JSON Response, like Express res.json(). */
function json_response(body: unknown, status = 200): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: { "Content-Type": "application/json" },
  });
}

/** Returns the next auto-increment id for a table, like MySQL AUTO_INCREMENT. */
function next_id(rows: Record<string, unknown>[], key: string): number {
  let highest = 0;
  for (const row of rows) {
    const value = Number(row[key]);
    if (value > highest) {
      highest = value;
    }
  }
  return highest + 1;
}

/** Reads one request header value from fetch options. */
function read_header(init: RequestInit | undefined, name: string): string | null {
  if (!init?.headers) {
    return null;
  }
  const headers = new Headers(init.headers);
  return headers.get(name);
}

/** Parses the JSON request body from fetch options, or {} if there is none. */
async function read_body(init: RequestInit | undefined): Promise<Record<string, any>> {
  if (!init?.body || typeof init.body !== "string") {
    return {};
  }
  try {
    return JSON.parse(init.body);
  } catch {
    return {};
  }
}

/** Answers one API request from the demo database, mirroring server.js routes. */
async function handle_demo_request(path: string, init?: RequestInit): Promise<Response> {
  const method = (init?.method || "GET").toUpperCase();
  const database = load_database();
  const route = path.toLowerCase().replace(/\/+$/, "") || "/";
  const hotel_id_match = route.match(/^\/hotel\/(\d+)$/);

  if (method === "GET" && route === "/") {
    return json_response("Hello from Backend (demo mode)");
  }

  if (method === "GET" && route === "/hotel") {
    return json_response(database.hotels);
  }

  if (method === "GET" && route === "/image") {
    return json_response(database.images);
  }

  if (method === "GET" && route === "/booking") {
    return json_response(database.bookings);
  }

  if (method === "GET" && route === "/paymentmethod") {
    return json_response(database.paymentMethods);
  }

  if (method === "GET" && route === "/payments") {
    return json_response([]);
  }

  if (method === "GET" && route === "/user") {
    const user_id = read_header(init, "user-id");
    if (!user_id) {
      return json_response({ error: "Unauthorized" }, 401);
    }
    const user = database.users.find((row) => String(row.UserID) === String(user_id));
    if (!user) {
      return json_response({ message: "User not found" }, 404);
    }
    const { PasswordHash: _password, ...public_user } = user;
    return json_response([public_user]);
  }

  if (method === "POST" && route === "/login") {
    const body = await read_body(init);
    const email = String(body.email || "").trim().toLowerCase();
    const password = String(body.password || "").trim();
    const user = database.users.find((row) => row.email.toLowerCase() === email);
    if (!user || user.PasswordHash !== password) {
      return json_response({ error: "Invalid email or password" }, 401);
    }
    return json_response({ UserID: user.UserID, UserType: user.UserType, Email: user.email });
  }

  if (method === "POST" && route === "/hotel") {
    const body = await read_body(init);
    const hotel_id = next_id(database.hotels, "HotelID");
    const hotel = {
      HotelID: hotel_id,
      name: body.name,
      address: body.address,
      city: body.city,
      country: body.country,
      rating: String(body.rating ?? "0"),
      reviews: String(body.reviews ?? "0"),
      price: Number(body.price) || 0,
      room: body.room ?? null,
      isAvailable: 1,
    };
    database.hotels.push(hotel);
    database.images.push({
      image_id: next_id(database.images, "image_id"),
      HotelID: hotel_id,
      url1: body.url1 || null,
      url2: body.url2 || null,
      url3: body.url3 || null,
      url4: body.url4 || null,
      url5: body.url5 || null,
    });
    save_database(database);
    return json_response({ ...hotel, Image: body.url1 }, 201);
  }

  if (hotel_id_match && method === "DELETE") {
    const hotel_id = Number(hotel_id_match[1]);
    const before = database.hotels.length;
    database.hotels = database.hotels.filter((row) => row.HotelID !== hotel_id);
    database.images = database.images.filter((row) => row.HotelID !== hotel_id);
    if (database.hotels.length === before) {
      return json_response({ message: `Hotel with ID ${hotel_id} not found` }, 404);
    }
    save_database(database);
    return json_response({ message: `Hotel with ID ${hotel_id} deleted successfully` });
  }

  if (hotel_id_match && method === "PUT") {
    const hotel_id = Number(hotel_id_match[1]);
    const body = await read_body(init);
    const hotel = database.hotels.find((row) => row.HotelID === hotel_id);
    if (!hotel) {
      return json_response({ message: "Hotel not found" }, 404);
    }
    Object.assign(hotel, body, { HotelID: hotel_id });
    save_database(database);
    return json_response(hotel);
  }

  if (method === "POST" && route === "/paymentmethod") {
    const body = await read_body(init);
    const card = {
      PaymentMethodID: next_id(database.paymentMethods, "PaymentMethodID"),
      UserID: Number(body.UserID),
      HolderName: body.HolderName,
      CardNumber: String(body.CardNumber || ""),
      ExpirationDate: body.ExpirationDate,
      BillingAddress: body.BillingAddress,
    };
    database.paymentMethods.push(card);
    save_database(database);
    return json_response(card, 201);
  }

  return json_response({ message: `Demo mode: no handler for ${method} ${path}` }, 404);
}

/** Wraps window.fetch so API calls work with or without the Express backend. */
export function installDemoApi(): void {
  if (DEMO_MODE === "false") {
    return;
  }
  const real_fetch = window.fetch.bind(window);

  window.fetch = async (input: RequestInfo | URL, init?: RequestInit) => {
    const url = typeof input === "string" ? input : input instanceof URL ? input.href : input.url;
    if (!url.startsWith(API_BASE)) {
      return real_fetch(input, init);
    }
    const path = url.slice(API_BASE.length).split("?")[0] || "/";

    if (!backend_unreachable) {
      try {
        const response = await real_fetch(input, init);
        // A 5xx usually means the server is up but MySQL is not; demo data keeps the site usable.
        if (response.status < 500 || DEMO_MODE !== "auto") {
          return response;
        }
        console.info(`[Traveloke] Backend returned ${response.status}, switching to built-in demo data.`);
      } catch {
        console.info("[Traveloke] Backend unreachable, switching to built-in demo data.");
      }
      backend_unreachable = true;
    }
    return handle_demo_request(path, init);
  };
}

/** True once API calls are being served from demo data. */
export function isDemoActive(): boolean {
  return backend_unreachable;
}

/** Clears demo changes and restores the original seed data. */
export function resetDemoData(): void {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch {
    // Nothing to clear.
  }
}
