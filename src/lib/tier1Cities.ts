/**
 * Major metropolitan (tier-1 style) cities in India for location picker.
 * Order: common default first, then alphabetical.
 */
export const TIER1_CITIES = [
  "Mumbai",
  "Delhi",
  "Ahmedabad",
  "Bengaluru",
  "Chennai",
  "Hyderabad",
  "Kolkata",
  "Pune",
] as const;

export type Tier1City = (typeof TIER1_CITIES)[number];

export const DEFAULT_TIER1_CITY: Tier1City = "Mumbai";
