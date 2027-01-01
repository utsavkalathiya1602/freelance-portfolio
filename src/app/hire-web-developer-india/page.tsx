import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Check, Clock, FileText, Globe2, MessageCircle, ShieldCheck, Wallet } from "lucide-react";
import { pageMetadata } from "@/lib/metadata";
import { siteConfig, whatsappHref } from "@/config/site";
import { PriceText } from "@/components/currency/PriceText";
import { startingPricesUsd } from "@/data/pricing";
import { services } from "@/data/services";
import { PageHeader } from "@/components/ui/PageHeader";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { FAQSection } from "@/components/services/FAQSection";
import { PreviewPromo } from "@/components/preview/PreviewPromo";
import { ContactCTA } from "@/components/home/ContactCTA";
import { BreadcrumbSchema } from "@/components/schema/BreadcrumbSchema";
import { ServiceSchema } from "@/components/schema/ServiceSchema";

const path = "/hire-web-developer-india";
const title = "Hire a Freelance Web Developer in India";
const description =
  "Hire a freelance web and app developer in India for your business in the US, UK, Canada, Australia or UAE. Fixed USD quotes and time-zone overlap.";

export const metadata: Metadata = pageMetadata({
  title,
  description,
  path,
  keywords: [
    "hire freelance web developer India",
    "hire web developer India",
    "freelance web developer India",
    "hire React developer India",
    "hire React Native developer India",
    "outsource web development to India",
    "web developer India for US clients",
    "web developer India for UK clients",
    "remote web developer India",
  ],
});

const whatsappMessage = "Hi Utsav, I'm based outside India and I'd like to discuss a project.";

const reasons = [
  {
    icon: MessageCircle,
    title: "You talk to the developer",
    text: "No account manager or sales team. You work directly with the person planning and building your project.",
  },
  {
    icon: FileText,
    title: "Fixed written quote",
    text: "Scope, price, milestones and timeline in writing before any work starts. Quoted in USD, GBP, EUR or AUD.",
  },
  {
    icon: Clock,
    title: "Time-zone overlap",
    text: "India is UTC+5:30. I keep a daily overlap window for calls and updates, and work while you sleep.",
  },
  {
    icon: ShieldCheck,
    title: "You own everything",
    text: "Domain, hosting, code repository and app store accounts stay in your name. Code is handed over once paid.",
  },
  {
    icon: Wallet,
    title: "Pay in stages",
    text: "Milestone payments by international bank transfer or a service such as Wise or PayPal, agreed in writing.",
  },
  {
    icon: Globe2,
    title: "Built for your market",
    text: "Your currency, your time zone, local payment methods and copy written for your customers, not a template.",
  },
];

const overlap = [
  { region: "UK (London)", note: "Your morning is my afternoon: easy same-day calls" },
  { region: "UAE (Dubai)", note: "Only 1.5 hours apart: almost full working-day overlap" },
  { region: "Australia (Sydney)", note: "Your afternoon is my morning" },
  { region: "US East (New York)", note: "Your early morning or my late evening, by arrangement" },
  { region: "US West (California)", note: "Async updates daily, calls in your evening / my morning" },
];

const steps = [
  { title: "Short call or message", text: "Tell me what you need. I reply personally with questions or a first view." },
  { title: "Written proposal", text: "Scope, deliverables, price in your currency, milestones and timeline." },
  { title: "Build in milestones", text: "You see progress on a live preview link and approve each stage before paying for the next." },
  { title: "Launch and handover", text: "Deployed to your accounts, with access, documentation and a support period included." },
];

const faqs = [
  {
    question: "How much does it cost to hire a web developer in India?",
    answer: `It depends on the project, but I quote a fixed price per project rather than an open hourly rate. As a guide, websites start from ${startingPricesUsd["web-development"]}, Shopify stores from ${startingPricesUsd["shopify-development"]}, apps from ${startingPricesUsd["app-development"]} and marketing management from ${startingPricesUsd["digital-marketing"]}. You get a written quote in your currency before any work starts.`,
  },
  {
    question: "How do I pay you from the US, UK or another country?",
    answer:
      "By international bank transfer or through services such as Wise, PayPal or Payoneer. The invoice currency, payment method and who covers transfer fees are agreed in writing, and payments are split into milestones.",
  },
  {
    question: "What time zone do you work in?",
    answer:
      "India Standard Time (IST), UTC+5:30, all year. I agree a regular overlap window with each client for calls, and send written updates so work keeps moving between calls.",
  },
  {
    question: "Who owns the website or app?",
    answer:
      "You do. Your domain, hosting, code repository and app store accounts are set up in your name, and full ownership of the code transfers to you once the project is paid for.",
  },
  {
    question: "Can you work with my existing team or agency?",
    answer:
      "Yes. I can work as an extra developer alongside your team, take on a defined part of a project, or build something end to end. Tell me how your team works and I'll fit around it.",
  },
  {
    question: "Do you sign NDAs and contracts?",
    answer:
      "Yes. I'm happy to sign a reasonable NDA, and every project has a written agreement covering scope, payments, timelines and ownership of the work.",
  },
];

export default function HireWebDeveloperIndiaPage() {
  const whatsapp = whatsappHref(whatsappMessage);

  return (
    <>
      <BreadcrumbSchema items={[{ name: "Hire a web developer in India", path }]} />
      <ServiceSchema
        name="Freelance web and app development for international clients"
        description={description}
        url={`${siteConfig.url}${path}`}
        serviceType="Web Development"
      />

      <PageHeader
        eyebrow="For clients outside India"
        title="Hire a freelance web developer in India."
        description="I build business websites, web apps and iOS and Android apps for clients in the US, UK, Canada, Australia, the UAE and India. Clear fixed quotes in your currency, a daily time-zone overlap, and you work directly with me."
      >
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Button href="/contact" size="lg">
            Get a fixed quote
            <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
          </Button>
          {whatsapp ? (
            <Button href={whatsapp} variant="outline" size="lg" external>
              <MessageCircle aria-hidden="true" className="h-4 w-4" />
              WhatsApp
            </Button>
          ) : null}
        </div>
      </PageHeader>

      <Section labelledBy="why-heading">
        <SectionHeading
          eyebrow="Why work with me"
          id="why-heading"
          title="The benefits of India, without the usual risks."
          description="Lower cost only matters if the work is good and the process is safe. This is how I keep it that way."
        />
        <ul className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {reasons.map((item) => {
            const Icon = item.icon;
            return (
              <li key={item.title} className="rounded-[var(--radius-card)] border border-ink/10 bg-white p-6">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-lime text-ink">
                  <Icon aria-hidden="true" className="h-5 w-5" />
                </span>
                <h3 className="mt-5 font-display text-lg font-bold text-ink">{item.title}</h3>
                <p className="mt-2 text-[0.95rem] leading-relaxed text-muted">{item.text}</p>
              </li>
            );
          })}
        </ul>
      </Section>

      <Section tone="stone" labelledBy="services-heading">
        <SectionHeading
          eyebrow="What I build"
          id="services-heading"
          title="Services and starting prices."
          description="Every project gets a fixed written quote. These are the starting points for a small project."
        />
        <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((service) => {
            const Icon = service.icon;
            return (
              <li key={service.slug}>
                <Link
                  href={service.href}
                  className="group flex h-full flex-col rounded-[var(--radius-card)] border border-ink/10 bg-white p-6 transition-shadow duration-200 hover:shadow-[0_18px_40px_-24px_rgba(23,23,23,0.45)]"
                >
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-ink text-white">
                    <Icon aria-hidden="true" className="h-5 w-5" />
                  </span>
                  <span className="mt-5 font-display text-xl font-bold text-ink">{service.title}</span>
                  <span className="mt-2 text-[0.95rem] leading-relaxed text-muted">{service.description}</span>
                  {startingPricesUsd[service.slug] ? (
                    <span className="mt-5 self-start whitespace-nowrap rounded-full bg-lime px-3 py-1 text-sm font-semibold text-ink">
                      <PriceText>{`From ${startingPricesUsd[service.slug]}`}</PriceText>
                    </span>
                  ) : null}
                  <span className="mt-auto inline-flex items-center gap-2 pt-5 text-sm font-semibold text-ink">
                    Details
                    <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
        <p className="mt-6 text-sm text-muted">
          Prices exclude third-party costs such as hosting, domains, paid plugins and app store fees, which are paid
          directly in your name.
        </p>
      </Section>

      <PreviewPromo />

      <Section labelledBy="overlap-heading">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.2fr] lg:gap-16">
          <SectionHeading
            eyebrow="Time zones"
            id="overlap-heading"
            title="Working hours that fit yours."
            description="India Standard Time is UTC+5:30 all year. Here’s how that usually works with clients abroad."
          />
          <ul className="divide-y divide-line rounded-[var(--radius-card)] border border-line bg-white">
            {overlap.map((item) => (
              <li key={item.region} className="flex flex-col gap-1 p-5 sm:flex-row sm:items-center sm:justify-between">
                <span className="font-semibold text-ink">{item.region}</span>
                <span className="text-sm text-muted sm:text-right">{item.note}</span>
              </li>
            ))}
          </ul>
        </div>
      </Section>

      <Section tone="stone" labelledBy="process-heading">
        <SectionHeading eyebrow="How it works" id="process-heading" title="From first message to launch." />
        <ol className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, index) => (
            <li key={step.title} className="rounded-[var(--radius-card)] border border-ink/10 bg-white p-6">
              <span className="font-display text-sm font-semibold text-ink/60">0{index + 1}</span>
              <h3 className="mt-3 font-display text-lg font-bold text-ink">{step.title}</h3>
              <p className="mt-2 text-[0.95rem] leading-relaxed text-muted">{step.text}</p>
            </li>
          ))}
        </ol>
        <ul className="mt-10 flex flex-wrap gap-x-6 gap-y-2 text-sm text-ink">
          {["See live work before you decide", "Start with a small paid milestone", "NDA on request"].map((item) => (
            <li key={item} className="inline-flex items-center gap-2">
              <Check aria-hidden="true" className="h-4 w-4" />
              {item}
            </li>
          ))}
        </ul>
        <p className="mt-6 text-[0.95rem] text-muted">
          See <Link href="/work" className="font-semibold text-ink underline underline-offset-4">my work</Link>, or read
          the guide to{" "}
          <Link href="/blog/hire-web-developer-from-india" className="font-semibold text-ink underline underline-offset-4">
            hiring a web developer from India
          </Link>{" "}
          and{" "}
          <Link href="/blog/freelance-web-developer-rates-india" className="font-semibold text-ink underline underline-offset-4">
            typical rates in USD
          </Link>
          .
        </p>
      </Section>

      <FAQSection faqs={faqs} description="Common questions from clients outside India." />
      <ContactCTA
        heading="Tell me about your project."
        text="Share what you need, your timeline and your time zone. I’ll reply personally with questions or a first proposal."
        whatsappMessage={whatsappMessage}
      />
    </>
  );
}
