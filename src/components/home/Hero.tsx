import Link from "next/link";
import { ArrowRight, ArrowUpRight, Check } from "lucide-react";
import { services } from "@/data/services";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { Eyebrow } from "@/components/ui/SectionHeading";

const toneBg = { lime: "bg-lime", lavender: "bg-lavender", peach: "bg-peach", sky: "bg-sky" } as const;

export function Hero() {
  return (
    <section aria-labelledby="hero-heading" className="border-b border-line">
      <Container className="grid gap-12 py-14 sm:py-20 lg:grid-cols-[1.15fr_1fr] lg:items-center lg:gap-16 lg:py-24">
        <div>
          <Eyebrow>Freelance Web Developer · Surat, India</Eyebrow>
          <h1
            id="hero-heading"
            className="font-display text-[2.6rem] font-bold leading-[1.02] tracking-[-0.04em] text-ink text-balance sm:text-6xl lg:text-[4.4rem]"
          >
            Freelance web{" "}
            <span className="relative whitespace-nowrap">
              <span aria-hidden="true" className="absolute inset-x-[-0.08em] bottom-[0.06em] -z-10 h-[0.38em] bg-lime" />
              developer
            </span>{" "}
            in Surat — websites, apps & digital marketing.
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted">
            I&apos;m Utsav Kalathiya, a freelance web developer based in Surat, Gujarat. I help small
            businesses build modern websites, Shopify stores and iOS and Android apps, and reach the right customers through Google Ads, Meta Ads and SEO —
            in Surat, across India and remotely for clients abroad.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button href="/contact" size="lg">
              Start a Project
              <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
            </Button>
            <Button href="/work" variant="outline" size="lg">
              Explore My Work
            </Button>
          </div>
          <ul className="mt-10 flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted">
            {["Clear written scope", "Responsive by default", "Clients in India & worldwide"].map((item) => (
              <li key={item} className="inline-flex items-center gap-2">
                <Check aria-hidden="true" className="h-4 w-4 text-ink" />
                {item}
              </li>
            ))}
          </ul>
        </div>

        <div className="relative isolate">
          <div
            aria-hidden="true"
            className="absolute -right-3 -top-3 -z-10 hidden h-40 w-40 rounded-[var(--radius-panel)] bg-peach sm:block"
          />
          <ul className="grid gap-4">
            {services.map((service, index) => {
              const Icon = service.icon;
              return (
                <li key={service.slug}>
                  <Link
                    href={service.href}
                    className={`group flex items-center gap-4 rounded-[var(--radius-panel)] border border-ink/10 p-5 transition-shadow duration-200 hover:shadow-[0_18px_40px_-24px_rgba(23,23,23,0.45)] sm:gap-5 sm:p-6 ${toneBg[service.tone]} ${
                      index % 2 === 1 ? "sm:ml-10" : "sm:mr-10"
                    }`}
                  >
                    <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-ink text-white">
                      <Icon aria-hidden="true" className="h-5 w-5" />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block font-display text-xs font-semibold text-ink/60">0{index + 1}</span>
                      <h2 className="font-display text-2xl font-bold leading-tight tracking-[-0.03em] text-ink sm:text-[1.7rem]">
                        {service.title}
                      </h2>
                      <span className="mt-1.5 block text-sm leading-relaxed text-ink/75">
                        {service.includes.slice(0, 3).join(" · ")}
                      </span>
                    </span>
                    <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white transition-colors duration-150 group-hover:bg-ink group-hover:text-white">
                      <ArrowRight aria-hidden="true" className="h-4 w-4" />
                      <span className="sr-only">Learn more about {service.title}</span>
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      </Container>
    </section>
  );
}
