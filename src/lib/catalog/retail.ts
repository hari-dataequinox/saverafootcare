export const PARTNER_BRANDS = [
  "VKC",
  "Odyssia",
  "Pelabo",
  "Win Heels",
  "Mark",
  "Nexo",
  "Cubix",
  "Xpania",
  "Stylo",
  "Fischer",
] as const;

export const RETAIL_FACEBOOK_URL = "https://www.facebook.com/saverafootwearclt/";

export function storeMapsUrl(parts: {
  address?: string;
  city?: string;
  state?: string;
  postalCode?: string;
}) {
  const query = [parts.address, parts.city, parts.state, parts.postalCode, "India"]
    .filter(Boolean)
    .join(", ");
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;
}
