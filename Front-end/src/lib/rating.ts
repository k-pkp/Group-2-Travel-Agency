/** Turns a 0-5 guest rating into the word shown next to the score. */
export function ratingLabel(rating: number): string {
  if (rating >= 4.7) return "Exceptional";
  if (rating >= 4.4) return "Excellent";
  if (rating >= 4.0) return "Very good";
  if (rating >= 3.5) return "Good";
  return "Pleasant";
}
