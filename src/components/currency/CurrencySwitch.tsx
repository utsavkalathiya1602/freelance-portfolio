"use client";

import { setCurrency, type Currency } from "@/lib/currency";
import { useCurrency } from "./useCurrency";

const options: { value: Currency; symbol: string; label: string }[] = [
  { value: "INR", symbol: "₹", label: "Show prices in Indian rupees" },
  { value: "USD", symbol: "$", label: "Show prices in US dollars" },
];

/** Switches every price on the site between rupees and dollars. "dark" is for ink backgrounds. */
export function CurrencySwitch({ tone = "light" }: { tone?: "light" | "dark" }) {
  const currency = useCurrency();
  const dark = tone === "dark";
  return (
    <div
      role="group"
      aria-label="Currency"
      className={`flex shrink-0 rounded-full p-1 ${dark ? "bg-white/10" : "border border-line bg-white"}`}
    >
      {options.map(({ value, symbol, label }) => (
        <button
          key={value}
          type="button"
          aria-pressed={currency === value}
          aria-label={label}
          title={label}
          onClick={() => setCurrency(value)}
          data-currency-option={value}
          className={`currency-option inline-flex h-8 items-center justify-center rounded-full text-sm font-semibold transition-colors duration-150 ${
            dark ? "currency-option-dark px-3" : "w-8"
          }`}
        >
          {dark ? `${symbol} ${value}` : symbol}
        </button>
      ))}
    </div>
  );
}
