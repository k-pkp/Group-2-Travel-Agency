const TAX_RATE = 0.07;
const SERVICE_FEE = 5;

export type StayPrice = {
  nights: number;
  base: number;
  tax: number;
  serviceFee: number;
  total: number;
};

/** Counts nights between two date strings; falls back to 1 when a date is missing or invalid. */
export function countNights(check_in: string | null | undefined, check_out: string | null | undefined): number {
  if (!check_in || !check_out) return 1;
  const start = new Date(check_in);
  const end = new Date(check_out);
  if (Number.isNaN(start.getTime()) || Number.isNaN(end.getTime())) return 1;
  const milliseconds_per_day = 24 * 60 * 60 * 1000;
  const nights = Math.round((end.getTime() - start.getTime()) / milliseconds_per_day);
  return Math.max(nights, 1);
}

/** Price breakdown for a stay: nightly rate × nights, plus 7% tax and a flat service fee. */
export function calculateStayPrice(price_per_night: number, nights: number): StayPrice {
  const base = price_per_night * nights;
  const tax = Math.round(base * TAX_RATE * 100) / 100;
  const total = Math.round((base + tax + SERVICE_FEE) * 100) / 100;
  return { nights, base, tax, serviceFee: SERVICE_FEE, total };
}

/** Formats a number as US dollars, e.g. 1060 → "$1,060.00". */
export function formatUsd(amount: number): string {
  return amount.toLocaleString("en-US", { style: "currency", currency: "USD" });
}
