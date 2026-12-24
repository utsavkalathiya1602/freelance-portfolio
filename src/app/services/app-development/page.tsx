import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { pageMetadata } from "@/lib/metadata";
import { siteConfig } from "@/config/site";
import { appAudiences, appOfferings, appProcess } from "@/data/services";
import { appProjects } from "@/data/apps";
import { blogPosts } from "@/data/blog";
import { ProjectCard } from "@/components/projects/ProjectCard";
import { appFaqs } from "@/data/faqs";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ProcessSteps } from "@/components/ui/ProcessSteps";
import { ServiceHero } from "@/components/services/ServiceHero";
import { OfferingGrid } from "@/components/services/OfferingGrid";
import { FAQSection } from "@/components/services/FAQSection";
import { Testimonials } from "@/components/home/Testimonials";
import { AppIllustration } from "@/components/services/Illustrations";
import { ContactCTA } from "@/components/home/ContactCTA";
import { whatsappMessages } from "@/lib/whatsapp";
import { ServiceSchema } from "@/components/schema/ServiceSchema";
import { BreadcrumbSchema } from "@/components/schema/BreadcrumbSchema";

const title = "iOS & Android App Development — React Native";
const description =
  "iOS and Android apps built with React Native and Expo by a freelance developer in Surat, India: one codebase, a Node.js backend and store submission.";

export const metadata: Metadata = pageMetadata({
  title,
  description,
  path: "/services/app-development",
  keywords: [
    "mobile app development services",
    "React Native app developer",
    "React Native developer for hire",
    "Expo app development",
    "iOS and Android app development",
    "cross-platform app development",
    "freelance app developer India",
    "mobile app developer Surat",
    "Android app developer Surat",
    "iPhone app development India",
    "Google Play and App Store submission",
    "app backend Node.js developer",
    "hire React Native developer India",
    "React Native vs native app development",
    "MVP app development for startups",
    "app development for small business",
    "clinic appointment app development",
    "app developer for international clients",
    "how much does an app cost India",
  ],
});

const appGuides = blogPosts.filter((post) => post.tag === "App Development");

export default function AppDevelopmentPage() {
  return (
    <>
      <BreadcrumbSchema
        items={[
          { name: "Services", path: "/services" },
          { name: "App Development", path: "/services/app-development" },
        ]}
      />
      <ServiceSchema
        name="App Development"
        description="Cross-platform mobile apps for iOS and Android built with React Native and Expo, with Node.js backends and Google Play and App Store submission."
        url={`${siteConfig.url}/services/app-development`}
        serviceType="Mobile App Development"
      />
      <ServiceHero
        eyebrow="App Development"
        breadcrumb="App Development"
        current="app-development"
        title="iOS and Android apps from one codebase."
        description="I build cross-platform mobile apps with React Native and Expo, from the screens your customers use to the backend behind them, and take them through Google Play and App Store submission. For businesses in Surat, across India and abroad."
        primaryCta={{ label: "Request a Project Discussion", href: "/contact" }}
        secondaryCta={{ label: "See Apps I've Worked On", href: "#apps" }}
        aside={<AppIllustration />}
      />

      <Section labelledBy="offerings-heading">
        <SectionHeading
          eyebrow="What I can help with"
          id="offerings-heading"
          title="Everything an app needs to go live."
          description="An app is more than its screens. Accounts, data, store listings and updates all need to work too."
        />
        <div className="mt-12">
          <OfferingGrid offerings={appOfferings} accent="lime" />
        </div>
      </Section>

      <Section tone="stone" labelledBy="fit-heading">
        <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
          <SectionHeading
            eyebrow="Who it's for"
            id="fit-heading"
            className="lg:sticky lg:top-28 lg:self-start"
            title="A good fit when customers use you often."
            description="Apps work best for things people do again and again. If customers only need to find you and get in touch, a website is usually the better first step."
          />
          <ul className="space-y-3">
            {appAudiences.map((item) => (
              <li key={item} className="flex items-start gap-4 rounded-2xl border border-line bg-white p-5">
                <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-peach">
                  <Check aria-hidden="true" className="h-4 w-4" />
                </span>
                <span className="text-[0.95rem] leading-relaxed text-ink">{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </Section>

      <Section labelledBy="process-heading">
        <SectionHeading
          eyebrow="Process"
          id="process-heading"
          title="How an app project runs."
          description="Pricing and timelines depend on scope, so they are agreed in writing during planning, before development starts."
        />
        <div className="mt-12">
          <ProcessSteps steps={appProcess} />
        </div>
      </Section>

      <Section id="apps" tone="stone" labelledBy="apps-heading">
        <SectionHeading
          eyebrow="Related work"
          id="apps-heading"
          title="Apps I've worked on."
          description="All three are live, published by Elpiora Technology: inBond on Google Play and the App Store, ClinicQ and Prompt Trend on Google Play. Read what each app does, or install it and try it yourself."
        />
        <ul className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {appProjects.map((app) => (
            <li key={app.slug}>
              <ProjectCard item={app} headingLevel="h3" />
            </li>
          ))}
        </ul>
      </Section>

      <Section labelledBy="guides-heading">
        <SectionHeading
          eyebrow="Guides"
          id="guides-heading"
          title="Read before you build an app."
          description="Plain-language guides on cost, technology, publishing and whether you need an app at all."
        />
        <ul className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {appGuides.map((guide) => (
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

      <Testimonials service="app-development" />
      <FAQSection faqs={appFaqs} />
      <ContactCTA heading="Have an app idea?" whatsappMessage={whatsappMessages.appDevelopment} />
    </>
  );
}
