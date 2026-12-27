import { Link } from "react-router-dom";
import { Facebook, Hotel, Instagram, Twitter, Youtube } from "lucide-react";

type FooterColumnProps = {
  title: string;
  links: { label: string; to: string }[];
};

const footer_columns: FooterColumnProps[] = [
  {
    title: "Destinations",
    links: [
      { label: "Bangkok", to: "/search?destination=Bangkok" },
      { label: "Phuket", to: "/search?destination=Phuket" },
      { label: "Kyoto", to: "/search?destination=Kyoto" },
      { label: "Bali", to: "/search?destination=Bali" },
    ],
  },
  {
    title: "Explore",
    links: [
      { label: "All stays", to: "/search" },
      { label: "Top-rated hotels", to: "/search" },
      { label: "Beach resorts", to: "/search" },
      { label: "City breaks", to: "/search" },
    ],
  },
  {
    title: "Account",
    links: [
      { label: "Log in", to: "/Login" },
      { label: "My bookings", to: "/Account" },
      { label: "Payment methods", to: "/Account" },
    ],
  },
  {
    title: "About",
    links: [
      { label: "Meet the team", to: "/Member" },
      { label: "Why Travelokè", to: "/#why-traveloke" },
    ],
  },
];

const social_links = [
  { label: "Facebook", icon: Facebook },
  { label: "Twitter", icon: Twitter },
  { label: "Instagram", icon: Instagram },
  { label: "YouTube", icon: Youtube },
];

/** One titled list of footer links. */
function FooterColumn({ title, links }: FooterColumnProps) {
  return (
    <div>
      <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-white">{title}</h3>
      <ul className="flex flex-col gap-3">
        {links.map((link) => (
          <li key={link.label}>
            <Link to={link.to} className="text-sm text-slate-300 transition-colors hover:text-white">
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

/** Site-wide footer with brand blurb, link columns and social icons. */
function Footer() {
  return (
    <footer className="bg-brand-deep text-slate-300">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-[1.3fr_2fr]">
          <div>
            <Link to="/" className="flex items-center gap-2" aria-label="Travelokè home">
              <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-white/10 text-white">
                <Hotel className="h-5 w-5" aria-hidden="true" />
              </span>
              <span className="text-xl font-bold tracking-tight text-white">
                Travelok<span className="text-sky-300">è</span>
              </span>
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-relaxed">
              Hand-picked hotels across Asia and Europe, transparent prices, and booking in a few taps.
            </p>
            <div className="mt-6 flex gap-3">
              {social_links.map(({ label, icon: Icon }) => (
                <a
                  key={label}
                  href="#"
                  aria-label={label}
                  className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-white/20"
                >
                  <Icon className="h-4 w-4" aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>
          <div className="grid grid-cols-2 gap-10 sm:grid-cols-4">
            {footer_columns.map((column) => (
              <FooterColumn key={column.title} {...column} />
            ))}
          </div>
        </div>
        <div className="mt-12 flex flex-col gap-2 border-t border-white/10 pt-6 text-xs text-slate-400 sm:flex-row sm:justify-between">
          <p>© {new Date().getFullYear()} Travelokè. ITCS223 course project.</p>
          <p>Photos from Unsplash.</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
