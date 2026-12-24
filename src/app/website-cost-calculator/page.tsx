import type { Metadata } from "next";
import Link from "next/link";
import { pageMetadata } from "@/lib/metadata";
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

const drivers = [
  { title: "Type of project", text: "A landing page, a business website, an online store, a web app and a mobile app each start at very different prices." },
  { title: "Pages or screens", text: "More pages and screens mean more design, content and testing. Each extra one adds a little to the price." },
  { title: "Custom design", text: "A fully custom design takes longer than adapting a clean, proven layout, so it costs more." },
  { title: "Features", text: "Bookings, payments, logins and admin dashboards each need their own development and testing." },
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
      "Yes. Switch the calculator to USD. I work with clients in the US, UK, Canada, Australia and the UAE and quote in their currency.",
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
      />

      <Section tone="stone" labelledBy="calculator-heading" className="!pt-10 sm:!pt-14">
        <h2 id="calculator-heading" className="sr-only">
          Calculator
        </h2>
        <CostCalculator />
      </Section>

      <Section labelledBy="drivers-heading">
        <SectionHeading
          eyebrow="How it works"
          id="drivers-heading"
          title="What changes the price."
          description="Four things decide most of the cost of a website or app."
        />
        <ul className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {drivers.map((item, index) => (
            <li key={item.title} className="rounded-[var(--radius-card)] border border-ink/10 bg-white p-6">
              <span className="font-display text-sm font-semibold text-ink/60">0{index + 1}</span>
              <h3 className="mt-3 font-display text-lg font-bold text-ink">{item.title}</h3>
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
