import { CreditCard, Headphones, SearchCheck, Tag } from "lucide-react";

const reasons = [
  {
    icon: Tag,
    title: "Honest prices",
    body: "Taxes and fees are shown before you book. What you see is what you pay.",
  },
  {
    icon: SearchCheck,
    title: "Smart filters",
    body: "Narrow results by price, rating, freebies and amenities in a couple of clicks.",
  },
  {
    icon: CreditCard,
    title: "Saved cards",
    body: "Store a card once and check out faster on every future trip.",
  },
  {
    icon: Headphones,
    title: "24/7 support",
    body: "Plans change. Our team helps you rebook or cancel at any hour.",
  },
];

/** Four-column "why book with us" feature list. */
function WhyTraveloke() {
  return (
    <section id="why-traveloke" className="mx-auto max-w-7xl scroll-mt-20 px-4 py-20 sm:px-6 lg:px-8">
      <div className="max-w-2xl">
        <p className="text-sm font-semibold uppercase tracking-wider text-primary">Why Travelokè</p>
        <h2 className="mt-2 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">Booking that just works</h2>
      </div>
      <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {reasons.map(({ icon: Icon, title, body }) => (
          <div key={title} className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-900/5">
            <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-secondary text-primary">
              <Icon className="h-5 w-5" aria-hidden="true" />
            </span>
            <h3 className="mt-4 font-semibold text-foreground">{title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{body}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default WhyTraveloke;
