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

/** The same starting prices for clients outside India, shown when a visitor chooses dollars. */
export const startingPricesUsd: Record<ServiceSlug, string> = {
  "web-development": "US$250",
  "shopify-development": "US$300",
  "app-development": "US$900",
  "digital-marketing": "US$100 / month",
};

/**
 * Rupee amounts and the dollar price shown in their place when a visitor switches currency.
 * PriceText replaces only these amounts, so add a pair here for any new price used in page text.
 */
export const currencyPairs: { inr: string; usd: string }[] = [
  ...(Object.keys(startingPrices) as ServiceSlug[]).map((slug) => ({
    inr: startingPrices[slug].price,
    usd: startingPricesUsd[slug].replace(" / month", ""),
  })),
  // Used in the cost calculator page's FAQ.
  { inr: "₹8,000", usd: "US$150" },
  { inr: "₹30,000", usd: "US$600" },
  { inr: "₹35,000", usd: "US$700" },
].filter((pair) => pair.inr && pair.usd);

/** e.g. "From ₹15,000" — or null when no starting price is set. */
export function priceFrom(slug: ServiceSlug): string | null {
  const entry = startingPrices[slug];
  if (!entry.price) return null;
  return `From ${entry.price}${entry.unit ? ` ${entry.unit}` : ""}`;
}
