import { ExternalLink, MapPin } from "lucide-react";

interface LocationMapProps {
  name: string;
  address: string;
}

/**
 * Embedded map for the hotel. Uses Google's public embed URL, which needs no
 * API key, so nothing secret has to live in the frontend bundle.
 */
function LocationMap({ name, address }: LocationMapProps) {
  const query = encodeURIComponent(`${name}, ${address}`);
  const embed_url = `https://www.google.com/maps?q=${query}&z=15&output=embed`;
  const open_url = `https://www.google.com/maps/search/?api=1&query=${query}`;

  return (
    <section className="py-10" aria-labelledby="location-heading">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h2 id="location-heading" className="text-xl font-bold text-foreground">Location</h2>
        <a
          href={open_url}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex h-10 items-center gap-2 rounded-lg border border-input bg-white px-4 text-sm font-semibold text-foreground transition hover:border-primary hover:text-primary"
        >
          Open in Google Maps
          <ExternalLink className="h-4 w-4" aria-hidden="true" />
        </a>
      </div>
      <div className="mt-5 overflow-hidden rounded-2xl ring-1 ring-slate-900/5">
        <iframe
          title={`Map showing ${name}`}
          src={embed_url}
          className="h-[360px] w-full border-0"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      </div>
      <p className="mt-3 flex items-center gap-1.5 text-sm text-muted-foreground">
        <MapPin className="h-4 w-4" aria-hidden="true" />
        {address}
      </p>
    </section>
  );
}

export default LocationMap;
