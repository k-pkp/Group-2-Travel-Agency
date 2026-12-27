# Travelokè — Hotel Booking Web App (ITCS223 Group 16)

A hotel search and booking site built for ITCS223 Introduction to Web Development. Guests can search, filter, compare and book hotels; admins can add, edit and delete hotels.

**Stack:** React 19 · TypeScript · Vite · Tailwind CSS 4 · shadcn/ui (Radix) · Express 5 · MySQL 8

## Features

- Hotel search by destination, dates, rooms and guests
- Filters for price and guest rating, plus sorting by price, rating or recommendation
- Hotel details with gallery, room types, map and amenities
- Booking flow with per-night pricing, taxes and saved payment cards
- Login with Guest and Admin roles; admins can add, edit and delete hotels
- **Demo mode:** runs fully in the browser with built-in sample data when the API or database is unavailable
- Responsive layout, keyboard focus states and reduced-motion support

## Team Members

1. 6688010 Pakkapol Boonluck
2. 6688046 Warut Whankaveephart
3. 6688050 Chaiwat Kor-u-thaisathain
4. 6688053 Kritchanat Kulwanich
5. 6688087 Thanakorn Praditkanok
6. 6688191 Kittiyakarn Kaewmongkun

## Quick start (frontend only, demo data)

Needs Node.js 18 or newer.

```bash
cd Front-end
npm install --legacy-peer-deps
npm run dev
```

Open http://localhost:5173. Log in with one of the demo accounts shown on the login page:

| Role  | Email                  | Password  |
|-------|------------------------|-----------|
| Guest | guest@traveloke.demo   | demo1234  |
| Admin | admin@traveloke.demo   | admin1234 |

Demo changes (added hotels, saved cards) are kept in your browser's localStorage.

## Full stack (Express + MySQL)

1. Import the database: open `HotelBookingSystem.sql` in MySQL Workbench and run it, or
   ```bash
   mysql -u root -p < HotelBookingSystem.sql
   ```
2. Configure and start the API:
   ```bash
   cd Back-end
   cp .env.example .env      # then set DB_USER / DB_PASSWORD
   npm install
   npm run dev               # http://localhost:8081
   ```
3. Start the frontend as in the quick start. It uses the API automatically and falls back to demo data if the API or database is down.

### Frontend settings (`Front-end/.env`, optional)

| Variable         | Default                 | Meaning                                                    |
|------------------|-------------------------|------------------------------------------------------------|
| `VITE_API_URL`   | `http://localhost:8081` | Where the Express API runs                                 |
| `VITE_DEMO_MODE` | `auto`                  | `auto` = API with demo fallback, `true` = demo only, `false` = API only |

## Project structure

```
Back-end/     Express API (server.js) — reads DB settings from .env
Front-end/    React app
  src/lib/          API base URL, demo data + fetch interceptor, pricing, rating helpers
  src/components/   Shared UI (search form, shadcn components, login form)
  src/pages/        One folder per page (Landing, Search, Details, Booking, Account, ...)
HotelBookingSystem.sql   MySQL schema and seed data
```

## Notes

- Passwords in the original seed data are plain text. The API now accepts bcrypt hashes and upgrades a plain-text password to a hash the first time that user logs in.
- Sessions are a simple `userId` cookie/header, which is fine for a course project but not real authentication.
- Hotel photos are from [Unsplash](https://unsplash.com).
