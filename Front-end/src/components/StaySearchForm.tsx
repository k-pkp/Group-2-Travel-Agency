import { useState, type FormEvent, type ReactNode } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { addDays, format } from "date-fns";
import { BedDouble, CalendarDays, Minus, Plus, Search, Users } from "lucide-react";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { cn } from "@/lib/utils";

type StaySearchFormProps = {
  /** "hero" is the large card on the landing page, "compact" sits above search results. */
  variant?: "hero" | "compact";
  className?: string;
};

type FieldShellProps = {
  label: string;
  icon: ReactNode;
  children: ReactNode;
  className?: string;
};

/**
 * Shared frame for one search field: small label on top, icon + value below.
 * Built from spans so it is valid inside the popover trigger buttons.
 */
function FieldShell({ label, icon, children, className }: FieldShellProps) {
  return (
    <span
      className={cn(
        "flex min-h-14 items-center gap-3 rounded-xl border border-input bg-white px-4 py-2 text-left transition focus-within:border-primary focus-within:ring-2 focus-within:ring-primary/20 hover:border-slate-400",
        className
      )}
    >
      <span className="shrink-0 text-primary" aria-hidden="true">{icon}</span>
      <span className="flex min-w-0 flex-1 flex-col">
        <span className="text-xs font-medium text-muted-foreground">{label}</span>
        {children}
      </span>
    </span>
  );
}

type CounterRowProps = {
  label: string;
  hint: string;
  value: number;
  minimum: number;
  maximum: number;
  on_change: (value: number) => void;
};

/** A label with minus / plus buttons, used for rooms and guests. */
function CounterRow({ label, hint, value, minimum, maximum, on_change }: CounterRowProps) {
  return (
    <div className="flex items-center justify-between gap-4">
      <div>
        <p className="font-medium text-foreground">{label}</p>
        <p className="text-xs text-muted-foreground">{hint}</p>
      </div>
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={() => on_change(Math.max(value - 1, minimum))}
          disabled={value <= minimum}
          aria-label={`Fewer ${label.toLowerCase()}`}
          className="flex h-9 w-9 items-center justify-center rounded-full border border-input text-foreground transition hover:border-primary hover:text-primary disabled:cursor-not-allowed disabled:opacity-40"
        >
          <Minus className="h-4 w-4" />
        </button>
        <span className="w-6 text-center font-semibold tabular-nums" aria-live="polite">{value}</span>
        <button
          type="button"
          onClick={() => on_change(Math.min(value + 1, maximum))}
          disabled={value >= maximum}
          aria-label={`More ${label.toLowerCase()}`}
          className="flex h-9 w-9 items-center justify-center rounded-full border border-input text-foreground transition hover:border-primary hover:text-primary disabled:cursor-not-allowed disabled:opacity-40"
        >
          <Plus className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}

/** Reads a date from the URL query string, or returns the fallback. */
function read_date_param(params: URLSearchParams, key: string, fallback: Date): Date {
  const raw_value = params.get(key);
  if (!raw_value) {
    return fallback;
  }
  const parsed = new Date(raw_value);
  return Number.isNaN(parsed.getTime()) ? fallback : parsed;
}

/** Destination, dates and guests form that sends the user to /search. */
function StaySearchForm({ variant = "hero", className }: StaySearchFormProps) {
  const navigate = useNavigate();
  const location = useLocation();
  const params = new URLSearchParams(location.search);
  const tomorrow = addDays(new Date(), 1);

  const [destination, set_destination] = useState(params.get("destination") ?? "");
  const [check_in, set_check_in] = useState<Date>(read_date_param(params, "checkIn", tomorrow));
  const [check_out, set_check_out] = useState<Date>(read_date_param(params, "checkOut", addDays(tomorrow, 2)));
  const [rooms, set_rooms] = useState(Number(params.get("rooms")) || 1);
  const [guests, set_guests] = useState(Number(params.get("guests")) || 2);

  /** Keeps check-out after check-in when the check-in date moves. */
  const handle_check_in_change = (date: Date | undefined) => {
    if (!date) {
      return;
    }
    set_check_in(date);
    if (check_out <= date) {
      set_check_out(addDays(date, 1));
    }
  };

  /** Builds the search URL from the form and navigates to the results page. */
  const handle_submit = (event: FormEvent) => {
    event.preventDefault();
    const query = new URLSearchParams({
      destination: destination.trim(),
      checkIn: check_in.toISOString(),
      checkOut: check_out.toISOString(),
      rooms: String(rooms),
      guests: String(guests),
    });
    navigate(`/search?${query.toString()}`);
  };

  const is_hero = variant === "hero";

  return (
    <form
      onSubmit={handle_submit}
      className={cn(
        "rounded-2xl bg-white shadow-xl shadow-slate-900/10 ring-1 ring-slate-900/5",
        is_hero ? "p-5 sm:p-6" : "p-4",
        className
      )}
      role="search"
      aria-label="Search stays"
    >
      {is_hero && (
        <h2 className="mb-4 text-lg font-semibold text-foreground">Where to next?</h2>
      )}
      <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-[1.6fr_1fr_1fr_1.1fr_auto]">
        <FieldShell label="Destination" icon={<BedDouble className="h-5 w-5" />} className="md:col-span-2 lg:col-span-1">
          <input
            value={destination}
            onChange={(event) => set_destination(event.target.value)}
            placeholder="City, country or hotel"
            aria-label="Destination"
            className="w-full bg-transparent text-base font-medium text-foreground outline-none placeholder:font-normal placeholder:text-slate-400 focus-visible:outline-none"
          />
        </FieldShell>

        <Popover>
          <PopoverTrigger asChild>
            <button type="button" className="block w-full" aria-label={`Check in, ${format(check_in, "EEEE d MMMM")}`}>
              <FieldShell label="Check in" icon={<CalendarDays className="h-5 w-5" />}>
                <span className="truncate text-base font-medium text-foreground">{format(check_in, "EEE, d MMM")}</span>
              </FieldShell>
            </button>
          </PopoverTrigger>
          <PopoverContent className="w-auto p-0" align="start">
            <Calendar
              mode="single"
              selected={check_in}
              onSelect={handle_check_in_change}
              disabled={{ before: new Date() }}
              initialFocus
            />
          </PopoverContent>
        </Popover>

        <Popover>
          <PopoverTrigger asChild>
            <button type="button" className="block w-full" aria-label={`Check out, ${format(check_out, "EEEE d MMMM")}`}>
              <FieldShell label="Check out" icon={<CalendarDays className="h-5 w-5" />}>
                <span className="truncate text-base font-medium text-foreground">{format(check_out, "EEE, d MMM")}</span>
              </FieldShell>
            </button>
          </PopoverTrigger>
          <PopoverContent className="w-auto p-0" align="start">
            <Calendar
              mode="single"
              selected={check_out}
              onSelect={(date) => date && set_check_out(date)}
              disabled={{ before: addDays(check_in, 1) }}
              initialFocus
            />
          </PopoverContent>
        </Popover>

        <Popover>
          <PopoverTrigger asChild>
            <button type="button" className="block w-full" aria-label={`Rooms and guests, ${rooms} rooms, ${guests} guests`}>
              <FieldShell label="Rooms & guests" icon={<Users className="h-5 w-5" />}>
                <span className="truncate text-base font-medium text-foreground">
                  {rooms} {rooms === 1 ? "room" : "rooms"} · {guests} {guests === 1 ? "guest" : "guests"}
                </span>
              </FieldShell>
            </button>
          </PopoverTrigger>
          <PopoverContent className="w-72 space-y-5 p-5" align="end">
            <CounterRow label="Rooms" hint="Up to 10" value={rooms} minimum={1} maximum={10} on_change={set_rooms} />
            <CounterRow label="Guests" hint="Adults and children" value={guests} minimum={1} maximum={20} on_change={set_guests} />
          </PopoverContent>
        </Popover>

        <button
          type="submit"
          className="inline-flex min-h-14 items-center justify-center gap-2 rounded-xl bg-primary px-6 text-base font-semibold text-primary-foreground shadow-sm transition hover:bg-primary/90 active:scale-[0.98] md:col-span-2 lg:col-span-1"
        >
          <Search className="h-5 w-5" aria-hidden="true" />
          <span>Search</span>
        </button>
      </div>
    </form>
  );
}

export default StaySearchForm;
