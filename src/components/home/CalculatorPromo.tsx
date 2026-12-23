import Link from "next/link";
import { ArrowUpRight, Calculator } from "lucide-react";
import { Container } from "@/components/ui/Container";

/** Banner that sends visitors to the free cost calculator. Used on the homepage and services page. */
export function CalculatorPromo() {
  return (
    <section aria-labelledby="calculator-promo-heading" className="py-10 sm:py-14">
      <Container>
        <div className="flex flex-col gap-6 rounded-[var(--radius-card)] bg-ink p-7 text-white sm:p-10 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex items-start gap-5">
            <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-lime text-ink">
              <Calculator aria-hidden="true" className="h-6 w-6" />
            </span>
            <div>
              <h2
                id="calculator-promo-heading"
                className="font-display text-2xl font-bold tracking-[-0.03em] text-balance sm:text-3xl"
              >
                How much will your website or app cost?
              </h2>
              <p className="mt-2 max-w-xl text-white/70">
                Pick what you need and get an instant price range in ₹ or US$, plus a typical timeline. Free, no sign-up.
              </p>
            </div>
          </div>
          <Link
            href="/website-cost-calculator"
            className="inline-flex h-12 shrink-0 items-center justify-center gap-2 self-start rounded-full bg-lime px-6 font-semibold text-ink transition-colors duration-150 hover:bg-white lg:self-auto"
          >
            Try the cost calculator
            <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
          </Link>
        </div>
      </Container>
    </section>
  );
}
