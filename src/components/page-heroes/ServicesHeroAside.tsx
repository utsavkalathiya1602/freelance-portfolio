import Link from "next/link";
import { ArrowRight, Plus } from "lucide-react";
import { services, type Service } from "@/data/services";
import { priceFrom } from "@/data/pricing";

const toneBg = { lime: "bg-lime", lavender: "bg-lavender", peach: "bg-peach", sky: "bg-sky" } as const;

/** How each service is engaged — complements the detailed cards further down the page. */
const engagement: Record<string, { type: string; pricing: string }> = {
  "web-development": { type: "Project-based", pricing: "Quoted per project" },
  "shopify-development": { type: "Project-based", pricing: "Quoted per project" },
  "app-development": { type: "Project-based", pricing: "Quoted per project" },
  "digital-marketing": { type: "Ongoing", pricing: "Monthly management + your ad spend" },
};

/**
 * A 2 × 2 grid of the four services with "Need both?" across the bottom. Shopify's sky card is
 * top-right, in front of PageHeader's peach accent block (a peach card there would blend into it).
 */
function ServiceTile({ service, number }: { service: Service; number: string }) {
  const Icon = service.icon;
  const info = engagement[service.slug];
  return (
    <Link
      href={service.href}
      className={`group flex h-full flex-col rounded-[var(--radius-panel)] border border-ink/10 p-6 transition-shadow duration-200 hover:shadow-[0_18px_40px_-24px_rgba(23,23,23,0.45)] ${toneBg[service.tone]}`}
    >
      <div className="flex items-start justify-between">
        <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-ink text-white">
          <Icon aria-hidden="true" className="h-5 w-5" />
        </span>
        <span className="font-display text-sm font-semibold text-ink/60">{number}</span>
      </div>
      <p className="mt-8 font-display text-2xl font-bold leading-tight tracking-[-0.03em] text-ink">{service.title}</p>
      {info ? (
        <dl className="mt-4 space-y-2 text-sm">
          <div>
            <dt className="text-xs font-semibold uppercase tracking-[0.12em] text-ink/60">Type</dt>
            <dd className="text-ink">{info.type}</dd>
          </div>
          <div>
            <dt className="text-xs font-semibold uppercase tracking-[0.12em] text-ink/60">Pricing</dt>
            <dd className="text-ink">{priceFrom(service.slug) ?? info.pricing}</dd>
          </div>
        </dl>
      ) : null}
      <span className="mt-auto inline-flex items-center gap-2 pt-6 text-sm font-semibold text-ink">
        Details
        <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-white transition-colors duration-150 group-hover:bg-ink group-hover:text-white">
          <ArrowRight aria-hidden="true" className="h-3.5 w-3.5" />
        </span>
      </span>
    </Link>
  );
}

function CombinedTile() {
  return (
    <a
      href="#combined-heading"
      className="group flex flex-col gap-5 rounded-[var(--radius-panel)] bg-ink p-6 text-white transition-colors duration-150 hover:bg-ink/90 sm:flex-row sm:items-center"
    >
      <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-lime text-ink">
        <Plus aria-hidden="true" className="h-5 w-5" />
      </span>
      <span className="flex-1">
        <span className="block font-display text-xl font-bold leading-tight tracking-[-0.03em]">Need both?</span>
        <span className="mt-1 block text-sm leading-relaxed text-white/70">
          Landing page + search campaign, planned together
        </span>
      </span>
      <span className="inline-flex items-center gap-2 text-sm font-semibold text-lime">
        See how
        <ArrowRight aria-hidden="true" className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5" />
      </span>
    </a>
  );
}

export function ServicesHeroAside() {
  return (
    <ul className="grid gap-4 sm:grid-cols-2">
      {services.map((service, index) => (
        <li key={service.slug}>
          <ServiceTile service={service} number={`0${index + 1}`} />
        </li>
      ))}
      <li className="sm:col-span-2">
        <CombinedTile />
      </li>
    </ul>
  );
}
