import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { pageMetadata } from "@/lib/metadata";
import { siteConfig } from "@/config/site";
import { shopifyAudiences, shopifyOfferings, shopifyProcess } from "@/data/services";
import { shopifyProjects } from "@/data/shopify";
import { getBlogPost } from "@/data/blog";
import { shopifyFaqs } from "@/data/faqs";
import { ComparisonTable } from "@/components/blog/ArticleWidgets";
import { ProjectShowcaseList } from "@/components/projects/ProjectShowcaseList";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ProcessSteps } from "@/components/ui/ProcessSteps";
import { ServiceHero } from "@/components/services/ServiceHero";
import { OfferingGrid } from "@/components/services/OfferingGrid";
import { FAQSection } from "@/components/services/FAQSection";
import { Testimonials } from "@/components/home/Testimonials";
import { StoreIllustration } from "@/components/services/Illustrations";
import { ContactCTA } from "@/components/home/ContactCTA";
import { whatsappMessages } from "@/lib/whatsapp";
import { ServiceSchema } from "@/components/schema/ServiceSchema";
import { BreadcrumbSchema } from "@/components/schema/BreadcrumbSchema";

const title = "Shopify Developer in Surat, India";
const description =
  "Freelance Shopify developer in Surat, India: new stores, theme customisation and custom sections. See a live fashion store with over 1,400 products.";

export const metadata: Metadata = pageMetadata({
  title,
  description,
  path: "/services/shopify-development",
  keywords: [
    "Shopify developer Surat",
    "freelance Shopify developer India",
    "hire Shopify developer India",
    "Shopify store development",
    "Shopify theme customisation",
    "custom Shopify sections",
    "Shopify Liquid developer",
    "Shopify website designer India",
    "Shopify store for clothing brand",
    "Shopify expert for small business",
  ],
});

const guides = [
  "how-to-set-up-shopify-store",
  "shopify-store-cost-india",
  "move-website-to-shopify-seo",
  "shopify-vs-custom-ecommerce-website",
  "shopify-mobile-app",
  "online-store-traffic-no-sales",
].flatMap((slug) => getBlogPost(slug) ?? []);

const shopifyVsCustom = [
  { label: "Best for", a: "Selling standard products and starting soon", b: "Unusual products, pricing or checkout rules" },
  { label: "Upfront cost", a: "Lower", b: "Higher" },
  { label: "Ongoing cost", a: "Monthly plan, apps and a fee on third-party payments", b: "Hosting and maintenance" },
  { label: "Managing products", a: "Shopify admin, ready to use", b: "An admin panel built for you" },
  { label: "Freedom to change", a: "Wide, within Shopify’s rules", b: "Full" },
];

export default function ShopifyDevelopmentPage() {
  return (
    <>
      <BreadcrumbSchema
        items={[
          { name: "Services", path: "/services" },
          { name: "Shopify Development", path: "/services/shopify-development" },
        ]}
      />
      <ServiceSchema
        name="Shopify Development"
        description="Shopify store setup, theme customisation and custom theme sections for small businesses and product brands."
        url={`${siteConfig.url}/services/shopify-development`}
        serviceType="Shopify Store Development"
      />
      <ServiceHero
        eyebrow="Shopify Development"
        breadcrumb="Shopify Development"
        current="shopify-development"
        title="Shopify stores that look like your brand."
        description="I build Shopify stores and customise themes, so customers find the right product quickly and you can manage orders yourself. I work with brands in Surat, across India and abroad."
        primaryCta={{ label: "Discuss Your Store", href: "/contact" }}
        secondaryCta={{ label: "See a Live Store", href: "#stores" }}
        aside={<StoreIllustration />}
      />

      <Section labelledBy="offerings-heading">
        <SectionHeading
          eyebrow="What I can help with"
          id="offerings-heading"
          title="From an empty store to first orders."
          description="Start a new store, or improve the one you have."
        />
        <div className="mt-12">
          <OfferingGrid offerings={shopifyOfferings} accent="lime" />
        </div>
      </Section>

      <Section id="stores" tone="stone" labelledBy="stores-heading">
        <SectionHeading
          eyebrow="Client work"
          id="stores-heading"
          title="A Shopify store you can open now."
          description="Built for a women's ethnic wear brand. Browse it on your phone and see how it feels."
        />
        <div className="mt-12">
          <ProjectShowcaseList projects={shopifyProjects} />
        </div>
      </Section>

      <Section labelledBy="fit-heading">
        <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
          <SectionHeading
            eyebrow="Who it's for"
            id="fit-heading"
            className="lg:sticky lg:top-28 lg:self-start"
            title="A good fit when you sell products."
            description="Shopify looks after hosting, checkout and stock. That leaves the design, the products and the marketing to focus on."
          />
          <ul className="space-y-3">
            {shopifyAudiences.map((item) => (
              <li key={item} className="flex items-start gap-4 rounded-2xl border border-line bg-white p-5">
                <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-sky">
                  <Check aria-hidden="true" className="h-4 w-4" />
                </span>
                <span className="text-[0.95rem] leading-relaxed text-ink">{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </Section>

      <Section tone="white" labelledBy="choose-heading">
        <SectionHeading
          eyebrow="Honest advice"
          id="choose-heading"
          title="Shopify or a custom store?"
          description="I build both, so I can recommend the one that suits you."
        />
        <div className="mt-8">
          <ComparisonTable colA="Shopify" colB="Custom store" rows={shopifyVsCustom} />
        </div>
        <p className="mt-6 text-[0.95rem] text-muted">
          Need a custom store instead? See{" "}
          <Link href="/services/web-development" className="font-semibold text-ink underline underline-offset-4">
            website development
          </Link>
          .
        </p>
      </Section>

      <Section labelledBy="process-heading">
        <SectionHeading
          eyebrow="Process"
          id="process-heading"
          title="How a Shopify project runs."
          description="You get the scope, timeline and price in writing before any work starts."
        />
        <div className="mt-12">
          <ProcessSteps steps={shopifyProcess} />
        </div>
      </Section>

      <Section tone="stone" labelledBy="guides-heading">
        <SectionHeading
          eyebrow="Guides"
          id="guides-heading"
          title="Read before you start a store."
          description="What Shopify costs, how it compares and when an app makes sense."
        />
        <ul className="mt-12 grid gap-4 md:grid-cols-3">
          {guides.map((guide) => (
            <li key={guide.slug}>
              <Link
                href={`/blog/${guide.slug}`}
                className="group flex h-full flex-col rounded-[var(--radius-card)] border border-ink/10 bg-white p-6 transition-shadow duration-200 hover:shadow-[0_18px_40px_-24px_rgba(23,23,23,0.45)]"
              >
                <span className="font-display text-lg font-bold leading-snug tracking-[-0.02em] text-ink">
                  {guide.title}
                </span>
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

      <Testimonials service="shopify-development" />
      <FAQSection faqs={shopifyFaqs} />
      <ContactCTA
        heading="Ready to sell online?"
        text="Tell me what you sell, roughly how many products you have, and whether you already have a store. I'll reply with a sensible first step."
        whatsappMessage={whatsappMessages.shopify}
      />
    </>
  );
}
