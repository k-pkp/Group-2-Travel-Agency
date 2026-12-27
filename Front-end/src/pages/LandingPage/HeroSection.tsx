import { BadgeCheck, ShieldCheck, Star } from "lucide-react";
import StaySearchForm from "@/components/StaySearchForm";

const hero_image =
  "https://images.unsplash.com/photo-1737587653765-94bc8fe7b541?q=80&w=2400&auto=format&fit=crop";

const trust_points = [
  { icon: Star, label: "4.7 average guest rating" },
  { icon: BadgeCheck, label: "No booking fees" },
  { icon: ShieldCheck, label: "Free cancellation on most stays" },
];

/** Full-width hero image with the headline and the main search form. */
function HeroSection() {
  return (
    <section className="relative">
      <div className="relative isolate overflow-hidden">
        <img
          src={hero_image}
          alt=""
          className="absolute inset-0 -z-10 h-full w-full object-cover"
          fetchPriority="high"
        />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-slate-950/75 via-slate-950/45 to-slate-950/10" />
        <div className="mx-auto max-w-7xl px-4 pb-40 pt-20 sm:px-6 sm:pt-28 lg:px-8 lg:pb-48">
          <p className="mb-4 inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1 text-sm font-medium text-white ring-1 ring-white/25 backdrop-blur">
            <span className="h-2 w-2 rounded-full bg-amber-400" aria-hidden="true" />
            Winter deals · up to 30% off
          </p>
          <h1 className="max-w-2xl text-4xl font-extrabold leading-tight tracking-tight text-white sm:text-5xl lg:text-6xl">
            Make your travel wishlist. <span className="text-sky-300">We'll do the rest.</span>
          </h1>
          <p className="mt-5 max-w-xl text-lg text-slate-200">
            Compare hand-picked hotels across Asia and Europe, see the full price up front, and book in under a minute.
          </p>
          <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-3 text-sm text-slate-100">
            {trust_points.map(({ icon: Icon, label }) => (
              <li key={label} className="flex items-center gap-2">
                <Icon className="h-4 w-4 text-sky-300" aria-hidden="true" />
                {label}
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="relative z-10 mx-auto -mt-28 max-w-7xl px-4 sm:px-6 lg:px-8">
        <StaySearchForm variant="hero" />
      </div>
    </section>
  );
}

export default HeroSection;
