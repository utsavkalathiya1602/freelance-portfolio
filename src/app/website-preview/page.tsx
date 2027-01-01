import type { Metadata } from "next";
import { pageMetadata } from "@/lib/metadata";
import { previewPath } from "@/data/website-preview";
import { PageHeader } from "@/components/ui/PageHeader";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { WebsitePreviewTool } from "@/components/preview/WebsitePreviewTool";
import { FAQSection } from "@/components/services/FAQSection";
import { ContactCTA } from "@/components/home/ContactCTA";
import { BreadcrumbSchema } from "@/components/schema/BreadcrumbSchema";

const title = "Free Website Preview: See Your Business Website Now";
const description =
  "Type your business name and see a homepage idea on desktop and phone in seconds. Free website preview for salons, clinics, restaurants, shops and more.";

const base = pageMetadata({
  title,
  description,
  path: previewPath,
  keywords: [
    "free website preview",
    "website mockup generator",
    "business website design ideas",
    "see my website before building",
    "salon website design",
    "clinic website design",
    "restaurant website design",
    "free website demo for business",
  ],
});

const shareImage = { url: `${previewPath}/opengraph-image`, width: 1200, height: 630, alt: "See your website before you pay for it" };

export const metadata: Metadata = {
  ...base,
  openGraph: { ...base.openGraph, images: [shareImage] },
  twitter: { ...base.twitter, images: [shareImage.url] },
};

const steps = [
  { title: "Play with it", text: "Type your name, then try colours and styles until one feels right.", tone: "bg-lime" },
  { title: "Share it", text: "Send the link to your partner, family or team. They see exactly the same design.", tone: "bg-peach" },
  { title: "Get it built", text: "Send it to me on WhatsApp. I reply with questions, a clear scope and a written price.", tone: "bg-lavender" },
];

const faqs = [
  {
    question: "Is the website preview really free?",
    answer: "Yes. You can make and share as many previews as you like, with no sign-up and no payment. You only pay if you ask me to build a website and agree to a written quote.",
  },
  {
    question: "Will my real website look exactly like this?",
    answer: "No, this is a starting idea with sample text and drawings. The real website is designed around your photos, services, prices and customers, and it can look quite different if you want.",
  },
  {
    question: "Do you save the business name I type?",
    answer: "This tool doesn't send it to me. It stays in your browser until you share the link or message me. Anyone you give the link to can see the name and city in it.",
  },
  {
    question: "Is the web address in the preview available?",
    answer: "It is only an example, and I haven't checked it. When we start, I help you find an available domain and buy it in your own name.",
  },
  {
    question: "How much does a website like this cost?",
    answer: "A small business website starts from ₹12,000. The price depends on the number of pages and features, such as online booking or payments. The cost calculator gives you a range in rupees or dollars.",
  },
];

export default function WebsitePreviewPage() {
  return (
    <>
      <BreadcrumbSchema items={[{ name: "Website preview", path: previewPath }]} />
      <PageHeader
        eyebrow="Free tool"
        title="See your website before you pay for it."
        description="Type your business name, pick a colour and a style, and see a homepage idea on a computer and a phone. No sign-up."
      />
      <Section id="preview" tone="white" labelledBy="preview-heading" className="!pt-10 sm:!pt-14">
        <h2 id="preview-heading" className="sr-only">
          Make your website preview
        </h2>
        <WebsitePreviewTool />
      </Section>

      <Section labelledBy="next-heading">
        <SectionHeading eyebrow="What happens next" id="next-heading" title="From idea to real website." />
        <ul className="mt-12 grid gap-5 md:grid-cols-3">
          {steps.map((step) => (
            <li key={step.title} className={`rounded-[var(--radius-card)] border border-ink/10 p-6 sm:p-8 ${step.tone}`}>
              <h3 className="font-display text-2xl font-bold tracking-[-0.02em] text-ink">{step.title}</h3>
              <p className="mt-3 leading-relaxed text-ink/80">{step.text}</p>
            </li>
          ))}
        </ul>
        <div className="mt-10 flex flex-wrap gap-3">
          <Button href="/website-cost-calculator" variant="dark" size="lg">
            Estimate the price
          </Button>
          <Button href="/work" variant="outline" size="lg">
            See real websites I&apos;ve built
          </Button>
        </div>
      </Section>

      <FAQSection faqs={faqs} description="Common questions about the free website preview." />
      <ContactCTA heading="Like what you see?" text="Send me your preview or tell me about your business, and I’ll reply with the next steps." />
    </>
  );
}
