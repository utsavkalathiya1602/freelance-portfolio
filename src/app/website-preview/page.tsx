import type { Metadata } from "next";
import { pageMetadata } from "@/lib/metadata";
import Link from "next/link";
import { ArrowDown, ArrowRight } from "lucide-react";
import { getBlogPost } from "@/data/blog";
import { previewPath, sampleDesigns } from "@/data/website-preview";
import { DesktopFrame, PhoneFrame } from "@/components/preview/SiteMock";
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
  "Type your business name and see a homepage idea on desktop and phone in seconds. Free website preview for salons, clinics, cafes, shops and more.";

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
  { title: "Play with it", text: "Choose your business, then try colours and styles until one feels right.", tone: "bg-lime" },
  { title: "Share it", text: "Send the link to your partner, family or team. They see exactly the same design.", tone: "bg-peach" },
  { title: "Get it built", text: "Send it to me on WhatsApp. I reply with questions, a clear scope and a written price.", tone: "bg-lavender" },
];

const guides = [
  "website-design-styles",
  "how-to-choose-website-colors",
  "website-mockup-before-you-pay",
  "salon-website-design-guide",
  "restaurant-website-design-guide",
  "jewellery-website-design-guide",
].map((slug) => getBlogPost(slug)!);

const faqs = [
  {
    question: "Is the website preview really free?",
    answer: "Yes. You can make and share as many previews as you like, with no sign-up and no payment. You only pay if you ask me to build a website and agree to a written quote.",
  },
  {
    question: "Will my real website look exactly like this?",
    answer: "No, this is a starting idea with sample text and stock photos. The prices and details in it are only examples. The real website is designed around your photos, services, prices and customers, and it can look quite different if you want.",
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
        description="Choose your business, type its name and get a full one-page website idea in seconds, on a computer and a phone. Free, with no sign-up."
        accent={false}
        aside={
          <div className="relative pb-10 pr-8 sm:pb-12 sm:pr-12">
            <DesktopFrame sample design={sampleDesigns[2]} />
            <PhoneFrame design={sampleDesigns[5]} className="absolute bottom-0 right-0 w-[27%] !rounded-[1.4rem] !border-[5px]" />
          </div>
        }
      >
        <div className="mt-8 flex flex-wrap gap-3">
          <Button href="#preview" size="lg">
            Design mine now
            <ArrowDown aria-hidden="true" className="h-4 w-4" />
          </Button>
          <Button href="#samples" variant="outline" size="lg">
            See sample designs
          </Button>
        </div>
      </PageHeader>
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

      <Section tone="stone" labelledBy="guides-heading">
        <SectionHeading eyebrow="Guides" id="guides-heading" title="Choose your design with confidence." />
        <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {guides.map((guide) => (
            <li key={guide.slug}>
              <Link
                href={`/blog/${guide.slug}`}
                className="group flex h-full flex-col rounded-[var(--radius-card)] border border-ink/10 bg-white p-6 transition-shadow duration-200 hover:shadow-[0_18px_40px_-24px_rgba(23,23,23,0.45)]"
              >
                <span className="font-display text-lg font-bold leading-snug tracking-[-0.02em] text-ink">{guide.title}</span>
                <span className="mt-3 text-sm leading-relaxed text-muted">{guide.description}</span>
                <span className="mt-auto inline-flex items-center gap-2 pt-5 text-sm font-semibold text-ink">
                  Read guide
                  <ArrowRight aria-hidden="true" className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5" />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </Section>

      <FAQSection faqs={faqs} description="Common questions about the free website preview." />
      <ContactCTA heading="Like what you see?" text="Send me your preview or tell me about your business, and I’ll reply with the next steps." />
    </>
  );
}
