import type { ServiceSlug } from "@/data/services";

/**
 * "Starting from" prices shown on the services pages.
 *
 * Enter the lowest price you would genuinely accept for a small project, as you want it shown,
 * e.g. "₹15,000" or "₹8,000 / month". Leave a value empty ("") to keep showing
 * "Quoted per project" for that service instead of a price.
 */
export const startingPrices: Record<ServiceSlug, { price: string; unit?: string; example?: string }> = {
  "web-development": { price: "₹12,000", example: "a small business website" },
  "shopify-development": { price: "₹15,000", example: "a small Shopify store" },
  "app-development": { price: "₹60,000", example: "a simple app" },
  "digital-marketing": { price: "₹5,000", unit: "/ month", example: "Google Ads management" },
};

/** Starting prices for clients outside India, shown on /hire-web-developer-india. Empty hides them. */
export const startingPricesUsd: Record<ServiceSlug, string> = {
  "web-development": "US$250",
  "shopify-development": "US$300",
  "app-development": "US$900",
  "digital-marketing": "US$100 / month",
};

/** e.g. "From ₹15,000" — or null when no starting price is set. */
export function priceFrom(slug: ServiceSlug): string | null {
  const entry = startingPrices[slug];
  if (!entry.price) return null;
  return `From ${entry.price}${entry.unit ? ` ${entry.unit}` : ""}`;
}
