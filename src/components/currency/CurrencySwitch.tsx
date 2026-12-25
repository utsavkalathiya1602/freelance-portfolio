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
      className={`currency-switch relative grid shrink-0 grid-cols-2 rounded-full p-[3px] ${
        dark ? "currency-switch-dark bg-white/10" : "border border-line bg-white"
      }`}
    >
      {/* The pill that slides behind the chosen currency; its position comes from <html data-currency>. */}
      <span aria-hidden="true" className="currency-thumb absolute inset-y-[3px] left-[3px] w-[calc(50%-3px)] rounded-full" />
      {options.map(({ value, symbol, label }) => (
        <button
          key={value}
          type="button"
          aria-pressed={currency === value}
          aria-label={label}
          title={label}
          onClick={() => setCurrency(value)}
          data-currency-option={value}
          className="currency-option relative inline-flex h-7 items-center justify-center gap-0.5 rounded-full px-2 text-[0.6875rem] font-bold tracking-[0.02em]"
        >
          <span className="currency-symbol text-[0.8125rem] leading-none">{symbol}</span>
          {value}
        </button>
      ))}
    </div>
  );
}
