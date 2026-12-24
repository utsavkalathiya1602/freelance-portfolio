import Link from "next/link";
import { ArrowRight, Plus } from "lucide-react";
import { services, type Service, type ServiceSlug } from "@/data/services";
import { PriceText } from "@/components/currency/PriceText";
import { startingPrices } from "@/data/pricing";

const toneBg = { lime: "bg-lime", lavender: "bg-lavender", peach: "bg-peach", sky: "bg-sky" } as const;

/** One short line per service, so each card says what you get. Details are further down the page. */
const summaries: Record<ServiceSlug, string> = {
  "web-development": "Business sites, landing pages and custom web apps",
  "shopify-development": "New stores, theme changes and custom sections",
  "app-development": "iOS and Android apps, built and published for you",
  "digital-marketing": "Google Ads, Meta Ads and local SEO for your area",
};

function ServiceTile({ service }: { service: Service }) {
  const Icon = service.icon;
  const { price, unit } = startingPrices[service.slug];
  return (
    <Link
      href={service.href}
      className={`group flex h-full flex-col rounded-[var(--radius-card)] border border-ink/10 p-5 transition-shadow duration-200 hover:shadow-[0_18px_40px_-24px_rgba(23,23,23,0.45)] ${toneBg[service.tone]}`}
    >
      <span className="flex items-center justify-between">
        <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-ink text-white">
          <Icon aria-hidden="true" className="h-5 w-5" />
        </span>
        <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-white transition-colors duration-150 group-hover:bg-ink group-hover:text-white">
          <ArrowRight aria-hidden="true" className="h-4 w-4" />
        </span>
      </span>
      <span className="mt-4 font-display text-lg font-bold leading-tight tracking-[-0.03em] text-ink">{service.title}</span>
      <span className="mt-1.5 text-pretty text-sm leading-snug text-ink/75">{summaries[service.slug]}</span>
      <span className="mt-auto flex items-baseline gap-1.5 whitespace-nowrap pt-3 text-sm text-ink">
        {price ? (
          <>
            <span>From</span>
            <span className="font-display text-2xl font-bold leading-none tracking-[-0.02em] tabular-nums">
              <PriceText short>{price}</PriceText>
            </span>
            <span className="price-usd text-xs font-semibold">USD</span>
            {unit ? <span>{unit}</span> : null}
          </>
        ) : (
          "Quoted per project"
        )}
      </span>
    </Link>
  );
}

function CombinedTile() {
  return (
    <a
      href="#combined-heading"
      className="group flex items-center gap-4 rounded-[var(--radius-card)] bg-ink p-4 text-white transition-colors duration-150 hover:bg-ink/90 sm:px-5"
    >
      <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-lime text-ink">
        <Plus aria-hidden="true" className="h-5 w-5" />
      </span>
      <span className="flex-1">
        <span className="block font-display text-lg font-bold leading-tight tracking-[-0.02em]">Need a website and ads?</span>
        <span className="mt-0.5 block text-sm text-white/70">I can plan both together</span>
      </span>
      <span className="inline-flex shrink-0 items-center gap-2 text-sm font-semibold text-lime">
        See how
        <ArrowRight aria-hidden="true" className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5" />
      </span>
    </a>
  );
}

/** Equal-height 2 × 2 grid of the services, with the combined offer below. */
export function ServicesHeroAside() {
  return (
    <div className="grid gap-4">
      <ul className="grid gap-4 sm:auto-rows-fr sm:grid-cols-2">
        {services.map((service) => (
          <li key={service.slug}>
            <ServiceTile service={service} />
          </li>
        ))}
      </ul>
      <CombinedTile />
    </div>
  );
}
