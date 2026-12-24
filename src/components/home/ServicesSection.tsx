import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { services, type ServiceSlug } from "@/data/services";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";

const toneDot = { lime: "bg-lime", lavender: "bg-lavender", peach: "bg-peach", sky: "bg-sky" } as const;

/** Shortcuts from a visitor's situation to the service that usually fits. */
const situations: { need: string; slug: ServiceSlug }[] = [
  { need: "I want customers to find me", slug: "web-development" },
  { need: "I want to sell products online", slug: "shopify-development" },
  { need: "My customers come back often", slug: "app-development" },
  { need: "I need more enquiries", slug: "digital-marketing" },
];

/** Compact homepage overview. The full detail lives on /services and each service page. */
export function ServicesSection() {
  return (
    <Section id="services" labelledBy="services-heading">
      <div className="grid gap-10 lg:grid-cols-[1fr_1.5fr] lg:gap-16">
        <div className="flex flex-col">
          <SectionHeading
            eyebrow="What I do"
            id="services-heading"
            title="Build the website. Bring the right visitors."
            description="Small businesses and service providers in Surat, across India and abroad usually need a website people trust, a store that sells, an app their customers use, or more of the right people finding them. I help with all of these."
          />
          <div className="mt-8">
            <Button href="/services" variant="dark">
              Compare services
              <ArrowRight aria-hidden="true" className="h-4 w-4" />
            </Button>
          </div>
          <div className="mt-8 lg:mt-auto lg:pt-8">
            <div className="rounded-[var(--radius-card)] border border-line bg-white px-6 py-5">
            <h3 className="font-display text-xl font-bold tracking-[-0.02em] text-ink">Not sure which one you need?</h3>
            <ul className="mt-3 divide-y divide-line">
              {situations.map(({ need, slug }) => {
                const service = services.find((item) => item.slug === slug)!;
                return (
                  <li key={slug}>
                    <Link href={service.href} className="group flex items-center gap-3 py-2.5 text-[0.95rem] leading-snug text-ink">
                      <span aria-hidden="true" className={`h-2.5 w-2.5 shrink-0 rounded-full ${toneDot[service.tone]}`} />
                      <span className="flex-1 group-hover:underline group-hover:underline-offset-4">{need}</span>
                      <span className="inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold">
                        {service.shortTitle}
                        <ArrowRight aria-hidden="true" className="h-3.5 w-3.5" />
                      </span>
                    </Link>
                  </li>
                );
              })}
            </ul>
            </div>
          </div>
        </div>

        <ol className="border-t border-ink lg:flex lg:flex-col">
          {services.map((service, index) => (
            <li key={service.slug} className="border-b border-line lg:flex-1">
              <Link
                href={service.href}
                className="group grid h-full gap-3 py-7 transition-colors duration-150 hover:bg-white sm:grid-cols-[4rem_1fr_auto] sm:content-center sm:items-start sm:gap-6 sm:px-4"
              >
                <span className="font-display text-sm font-bold text-muted">0{index + 1}</span>
                <span>
                  <span className="flex items-center gap-3">
                    <span aria-hidden="true" className={`h-3 w-3 rounded-full ${toneDot[service.tone]}`} />
                    <span className="font-display text-2xl font-bold tracking-[-0.02em] text-ink sm:text-3xl">
                      {service.title}
                    </span>
                  </span>
                  <span className="mt-2 block max-w-xl text-[0.95rem] leading-relaxed text-muted">
                    {service.description}
                  </span>
                </span>
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-line bg-white text-ink transition-colors duration-150 group-hover:border-ink group-hover:bg-ink group-hover:text-white">
                  <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
                  <span className="sr-only">View {service.title}</span>
                </span>
              </Link>
            </li>
          ))}
        </ol>
      </div>
    </Section>
  );
}
