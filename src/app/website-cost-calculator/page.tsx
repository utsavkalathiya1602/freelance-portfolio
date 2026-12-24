import type { Metadata } from "next";
import Link from "next/link";
import { ArrowDown, ArrowRight, Check, FileText, Layers, Minus, Paintbrush, Puzzle } from "lucide-react";
import { pageMetadata } from "@/lib/metadata";
import { services } from "@/data/services";
import { PriceText } from "@/components/currency/PriceText";
import { startingPrices } from "@/data/pricing";
import { Button } from "@/components/ui/Button";
import { PageHeader } from "@/components/ui/PageHeader";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { CostCalculator } from "@/components/tools/CostCalculator";
import { FAQSection } from "@/components/services/FAQSection";
import { ContactCTA } from "@/components/home/ContactCTA";
import { BreadcrumbSchema } from "@/components/schema/BreadcrumbSchema";

const path = "/website-cost-calculator";
const title = "Website Cost Calculator: Estimate Your Website or App Price";
const description =
  "Free website and app cost calculator. Pick the type, pages and features to get an instant price range in ₹ INR or US$ USD, plus a typical timeline.";

export const metadata: Metadata = pageMetadata({
  title,
  description,
  path,
  keywords: [
    "website cost calculator",
    "website price calculator India",
    "app development cost calculator",
    "how much does a website cost",
    "website development cost estimator",
    "ecommerce website cost calculator",
    "mobile app cost calculator India",
    "website cost in USD",
  ],
});

const toneBg = { lime: "bg-lime", lavender: "bg-lavender", peach: "bg-peach", sky: "bg-sky" } as const;

const included = [
  "A written scope and price before work starts",
  "A layout that works on phones, tablets and desktops",
  "Progress updates while your project is being built",
  "A walkthrough of how everything works at handover",
  "Direct contact with the person building it",
];

const separate = [
  "Domain and hosting",
  "Shopify plan, and any paid themes, plugins or apps",
  "Google Play and Apple developer accounts",
  "Ad spend on Google or Meta",
  "Stock photos or professional photography",
];

const drivers = [
  { icon: Layers, title: "Type of project", text: "A landing page, a business website, an online store, a web app and a mobile app each start at very different prices." },
  { icon: FileText, title: "Pages or screens", text: "More pages and screens mean more design, content and testing. Each extra one adds a little to the price." },
  { icon: Paintbrush, title: "Custom design", text: "A fully custom design takes longer than adapting a clean, proven layout, so it costs more." },
  { icon: Puzzle, title: "Features", text: "Bookings, payments, logins and admin dashboards each need their own development and testing." },
];

const faqs = [
  {
    question: "How much does a website cost in India?",
    answer:
      "A simple landing page often starts around ₹8,000, a small business website around ₹12,000 to ₹30,000, a Shopify store from ₹15,000, and a custom-built online store from around ₹35,000. Web apps and mobile apps usually start from around ₹60,000. Use the calculator to see a range for your project.",
  },
  {
    question: "How accurate is this calculator?",
    answer:
      "It gives a realistic range for planning, based on my own starting prices. Your exact price depends on the final scope, content and integrations, which is why every project gets a written quote before work starts.",
  },
  {
    question: "What is not included in the estimate?",
    answer:
      "Third-party costs paid in your name: domain, hosting, email, paid plugins or themes, stock images and app store fees (US$25 once for Google Play, US$99 a year for Apple).",
  },
  {
    question: "Can I get the price in US dollars?",
    answer:
      "Yes. Use the ₹ / $ switch at the top of the site and every starting price and estimate changes to US dollars. I work with clients in the US, UK, Canada, Australia and the UAE and quote in their currency.",
  },
];

export default function WebsiteCostCalculatorPage() {
  return (
    <>
      <BreadcrumbSchema items={[{ name: "Website cost calculator", path }]} />
      <PageHeader
        eyebrow="Pricing · Free tool"
        title="Website & app cost calculator."
        description="Choose what you need, how big it is and the features you want. You’ll get an instant price range in rupees or US dollars and a typical timeline, then you can ask me for an exact quote."
        accent={false}
        aside={
          <div>
            <h2 className="sr-only">Starting prices</h2>
            <ul className="grid grid-cols-2 gap-3 sm:gap-4">
              {services.map((service) => {
                const Icon = service.icon;
                const { price, unit, example } = startingPrices[service.slug];
                return (
                  <li key={service.slug}>
                    <Link
                      href={service.href}
                      className={`group flex h-full flex-col rounded-[var(--radius-card)] border border-ink/10 p-4 transition-shadow duration-200 hover:shadow-[0_18px_40px_-24px_rgba(23,23,23,0.45)] sm:p-6 ${toneBg[service.tone]}`}
                    >
                      <span className="flex items-center justify-between">
                        <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-ink text-white">
                          <Icon aria-hidden="true" className="h-5 w-5" />
                        </span>
                        <ArrowRight aria-hidden="true" className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5" />
                      </span>
                      <span className="mt-6 text-sm font-semibold text-ink">{service.title}</span>
                      <span className="mt-1 flex items-baseline gap-1.5 whitespace-nowrap text-sm font-medium text-ink">
                        <span>From</span>
                        <span className="font-display text-2xl font-bold tracking-[-0.02em] tabular-nums sm:text-3xl">
                          <PriceText short>{price}</PriceText>
                        </span>
                        <span className="price-usd text-xs font-semibold">USD</span>
                      </span>
                      <span className="mt-1 text-sm text-ink/75">
                        {unit ? "a month, " : ""}for {example}
                      </span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        }
      >
        <div className="mt-8">
          <Button href="#calculator" size="lg">
            Estimate my project
            <ArrowDown aria-hidden="true" className="h-4 w-4" />
          </Button>
        </div>
        <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted">
          {["Free, no sign-up", "Prices in ₹ and US$", "Written quote before work starts"].map((item) => (
            <li key={item} className="inline-flex items-center gap-2">
              <Check aria-hidden="true" className="h-4 w-4 text-ink" />
              {item}
            </li>
          ))}
        </ul>
      </PageHeader>

      <Section id="calculator" tone="stone" labelledBy="calculator-heading" className="scroll-mt-16">
        <SectionHeading
          eyebrow="Calculator"
          id="calculator-heading"
          title="Build your estimate."
          description="Choose your options and the price updates as you go."
        />
        <div className="mt-10">
          <CostCalculator />
        </div>
      </Section>

      <Section tone="white" labelledBy="included-heading">
        <SectionHeading eyebrow="No surprises" id="included-heading" title="What the price covers." />
        <div className="mt-12 grid gap-5 md:grid-cols-2">
          <div className="rounded-[var(--radius-card)] border border-ink/10 bg-lime p-6 sm:p-8">
            <h3 className="font-display text-2xl font-bold tracking-[-0.02em] text-ink">Included in every project</h3>
            <ul className="mt-6 space-y-3.5">
              {included.map((item) => (
                <li key={item} className="flex items-start gap-3 text-[0.95rem] leading-relaxed text-ink">
                  <Check aria-hidden="true" className="mt-1 h-4 w-4 shrink-0" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-[var(--radius-card)] border border-line bg-ivory p-6 sm:p-8">
            <h3 className="font-display text-2xl font-bold tracking-[-0.02em] text-ink">Paid separately, in your name</h3>
            <ul className="mt-6 space-y-3.5">
              {separate.map((item) => (
                <li key={item} className="flex items-start gap-3 text-[0.95rem] leading-relaxed text-muted">
                  <Minus aria-hidden="true" className="mt-1 h-4 w-4 shrink-0 text-ink" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      <Section labelledBy="drivers-heading">
        <SectionHeading
          eyebrow="How it works"
          id="drivers-heading"
          title="What changes the price."
          description="Four things decide most of the cost of a website or app."
        />
        <ul className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {drivers.map(({ icon: Icon, ...item }) => (
            <li key={item.title} className="rounded-[var(--radius-card)] border border-ink/10 bg-white p-6">
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-lime text-ink">
                <Icon aria-hidden="true" className="h-5 w-5" />
              </span>
              <h3 className="mt-6 font-display text-lg font-bold text-ink">{item.title}</h3>
              <p className="mt-2 text-[0.95rem] leading-relaxed text-muted">{item.text}</p>
            </li>
          ))}
        </ul>
        <p className="mt-8 text-[0.95rem] text-muted">
          Detailed guides:{" "}
          <Link href="/blog/website-development-cost-india-2026" className="font-semibold text-ink underline underline-offset-4">
            website cost in India
          </Link>
          ,{" "}
          <Link href="/blog/app-development-cost-india-2026" className="font-semibold text-ink underline underline-offset-4">
            app cost in India
          </Link>{" "}
          and{" "}
          <Link href="/blog/freelance-web-developer-rates-india" className="font-semibold text-ink underline underline-offset-4">
            developer rates in USD
          </Link>
          .
        </p>
      </Section>

      <FAQSection faqs={faqs} description="Common questions about website and app pricing." />

      <ContactCTA
        heading="Want an exact price?"
        text="Send me what you picked in the calculator, or describe your project, and I’ll reply with a written quote."
      />
    </>
  );
}
