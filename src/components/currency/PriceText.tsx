import { Fragment } from "react";
import { currencyPairs } from "@/data/pricing";

const byAmount = new Map(currencyPairs.flatMap((pair) => [[pair.inr, pair], [pair.usd, pair]] as const));

/**
 * Renders text with each of my own prices in both currencies; globals.css shows the one the visitor
 * chose. "short" shows "$250" instead of "US$250", for price cards that name the currency. Amounts that are not in currencyPairs (such as Google's US$25 fee) are left alone.
 */
export function PriceText({ children, short = false }: { children: string; short?: boolean }) {
  return children.split(/(₹\d[\d,]*\d|US\$\d[\d,]*\d)/).map((part, index) => {
    const pair = byAmount.get(part);
    return pair ? (
      <Fragment key={index}>
        <span className="price-inr">{pair.inr}</span>
        <span className="price-usd">{short ? pair.usd.replace("US$", "$") : pair.usd}</span>
      </Fragment>
    ) : (
      part
    );
  });
}
