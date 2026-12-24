"use client";

import { useSyncExternalStore } from "react";
import { getCurrency, subscribeToCurrency, type Currency } from "@/lib/currency";

/** The visitor's currency. Rupees during server rendering, corrected on hydration. */
export function useCurrency(): Currency {
  return useSyncExternalStore(subscribeToCurrency, getCurrency, () => "INR");
}
