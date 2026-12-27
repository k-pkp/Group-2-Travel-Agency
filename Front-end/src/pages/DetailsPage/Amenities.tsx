import { BellRing, Coffee, Dumbbell, Martini, Sparkles, UtensilsCrossed, Waves, Wifi, type LucideIcon } from "lucide-react";

const amenities: { icon: LucideIcon; name: string }[] = [
  { icon: Waves, name: "Outdoor pool" },
  { icon: Sparkles, name: "Spa and wellness centre" },
  { icon: UtensilsCrossed, name: "Restaurant" },
  { icon: BellRing, name: "Room service" },
  { icon: Dumbbell, name: "Fitness centre" },
  { icon: Martini, name: "Bar / lounge" },
  { icon: Wifi, name: "Free Wi-Fi" },
  { icon: Coffee, name: "Tea / coffee machine" },
];

/** Grid of the hotel's amenities with icons. */
function Amenities() {
  return (
    <section className="py-10" aria-labelledby="amenities-heading">
      <h2 id="amenities-heading" className="text-xl font-bold text-foreground">Amenities</h2>
      <ul className="mt-5 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
        {amenities.map(({ icon: Icon, name }) => (
          <li key={name} className="flex items-center gap-3 rounded-xl bg-white p-4 text-sm font-medium text-foreground ring-1 ring-slate-900/5">
            <Icon className="h-5 w-5 shrink-0 text-primary" aria-hidden="true" />
            {name}
          </li>
        ))}
      </ul>
    </section>
  );
}

export default Amenities;
