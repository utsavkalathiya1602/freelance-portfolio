import type { Metadata } from "next";
import { pageMetadata } from "@/lib/metadata";
import { ArrowRight, Briefcase, GraduationCap } from "lucide-react";
import { siteConfig } from "@/config/site";
import { processSteps } from "@/data/services";
import { PageHeader } from "@/components/ui/PageHeader";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ProcessSteps } from "@/components/ui/ProcessSteps";
import { Button } from "@/components/ui/Button";
import { ContactCTA } from "@/components/home/ContactCTA";
import { AboutHeroAside } from "@/components/page-heroes/AboutHeroAside";
import { FAQSection } from "@/components/services/FAQSection";
import { aboutFaqs } from "@/data/faqs";
import { BreadcrumbSchema } from "@/components/schema/BreadcrumbSchema";
import { ProfilePageSchema } from "@/components/schema/ProfilePageSchema";
import { Testimonials } from "@/components/home/Testimonials";

const title = "About — Freelance Web Developer in Surat";
const description =
  "Utsav Kalathiya is a freelance web developer and digital marketer in Surat, India, building websites with React.js and Node.js and running Google Ads, Meta Ads and SEO.";

export const metadata: Metadata = pageMetadata({
  title,
  description,
  path: "/about",
  keywords: [
    "freelance web developer Surat India",
    "MERN stack developer Surat",
    "React.js developer available for hire",
    "full stack developer Surat Gujarat",
    "hire web developer India",
    "freelance full stack developer India",
    "web developer and digital marketer Surat",
    "React Native app developer Surat",
    "freelance mobile app developer India",
  ],
});

const skills = [
  {
    label: "Frontend",
    tone: "bg-lime",
    items: ["HTML5", "CSS3", "JavaScript (ES6+)", "React.js", "Tailwind CSS", "Shopify themes (Liquid)", "Responsive web design"],
  },
  {
    label: "Backend",
    tone: "bg-peach",
    items: ["Node.js", "Express.js", "REST API development", "JWT authentication", "Google OAuth"],
  },
  {
    label: "Databases",
    tone: "bg-lavender",
    items: ["MongoDB", "PostgreSQL"],
  },
  {
    label: "Tools",
    tone: "bg-peach",
    items: ["Git", "GitHub", "VS Code", "Postman"],
  },
  {
    label: "Also familiar with",
    tone: "bg-lime",
    items: ["TypeScript", "Next.js (basic)", "Angular (basic)", "React Native (exposure)"],
  },
  {
    label: "Marketing",
    tone: "bg-stone",
    items: ["Google Ads", "Meta Ads (Facebook & Instagram)", "SEO & Google Business Profile", "Conversion tracking"],
  },
];

/** Update this list as your career develops. */
const experience = [
  {
    role: "Full Stack Developer (Remote)",
    company: "Elpiora",
    period: "May 2026 – Present",
    text: "Building full-stack features with React.js, Node.js, Express.js and MongoDB for a product-based startup.",
  },
  {
    role: "Full Stack Developer",
    company: "WRT InfoTech, Surat",
    period: "Nov 2025 – Apr 2026",
    text: "Upgraded an Angular application from v11 to v19, maintained React.js and React Native codebases, and integrated APIs.",
  },
  {
    role: "Full Stack Developer Intern",
    company: "NIQOX, Surat",
    period: "Jul 2025 – Sep 2025",
    text: "Built a MERN job portal with authentication, session handling and CRUD APIs.",
  },
];

const education = [
  { title: "MCA (Online)", place: "Manipal University Jaipur", period: "2025 – Present" },
  { title: "BCA", place: "Sutex Bank College of Computer Application", period: "2022 – 2025" },
];

const quickFacts = [
  { label: "Role", value: "Freelance web developer & digital marketer" },
  { label: "Based in", value: `${siteConfig.location} · works remotely` },
  { label: "Experience", value: "1+ year in web development and digital advertising" },
  { label: "Builds with", value: "React.js, Node.js, Express.js, MongoDB" },
  { label: "Marketing", value: "Google Ads, Meta Ads, SEO" },
  { label: "Languages", value: "English, Gujarati, Hindi" },
  { label: "Studying", value: `${education[0].title}, ${education[0].place}` },
];

export default function AboutPage() {
  return (
    <>
      <ProfilePageSchema description={description} />
      <BreadcrumbSchema items={[{ name: "About", path: "/about" }]} />
      <PageHeader
        eyebrow={`About · ${siteConfig.shortLocation}`}
        title="Hi, I'm Utsav. I build websites that do a job."
        description={`I'm an independent web developer and digital marketer based in ${siteConfig.location}, working with businesses across India and abroad. I help small businesses, startups and service providers with modern websites, web applications, iOS and Android apps, and digital marketing — Google Ads, Meta Ads and SEO.`}
        aside={
          <AboutHeroAside
            currentRole={experience[0]}
            currentStudy={education[0]}
            stack={["React.js", "Shopify", "React Native", "Node.js", "Express.js", "MongoDB", "Google Ads", "Meta Ads", "SEO"]}
          />
        }
      />

      <Section labelledBy="story-heading">
        <SectionHeading eyebrow="How I think about projects" id="story-heading" title="Useful first. Impressive second." />
        {/* Facts card and story start on the same line, so both columns align at the top. */}
        <div className="mt-12 grid gap-10 lg:grid-cols-[1fr_1.3fr] lg:items-start lg:gap-20">
          <div>
            <dl className="divide-y divide-line rounded-[var(--radius-card)] border border-line bg-white px-6">
              {quickFacts.map((fact) => (
                <div key={fact.label} className="grid gap-1 py-4 sm:grid-cols-[9rem_1fr] sm:gap-4">
                  <dt className="text-xs font-semibold uppercase tracking-[0.14em] text-muted sm:pt-0.5">{fact.label}</dt>
                  <dd className="font-medium text-ink">{fact.value}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div className="space-y-5 text-lg leading-relaxed text-muted lg:pt-4">
            <p>
              I&apos;ve spent a little over a year building for the web and running ad campaigns — through developer
              roles, an internship, and my own freelance and personal projects.
            </p>
            <p>
              Most of my development work uses React.js, Node.js, Express.js and MongoDB, and I build online stores on
              Shopify. On the marketing side, I
              currently manage Google Ads for a local business in Surat and have run Meta Ads campaigns on Facebook and
              Instagram.
            </p>
            <p>
              For a business, what matters is simple: a website that clearly explains what you do, works on every screen
              size and makes it easy for customers to get in touch. Where it makes sense, I add Google Ads, Meta Ads or
              SEO so the right people can find you.
            </p>
            <p>
              I keep communication simple and honest — a clear scope, realistic timelines, and no promises I can&apos;t
              keep.
            </p>
            <div className="pt-2">
              <Button href="/contact" variant="dark">
                Start a conversation
                <ArrowRight aria-hidden="true" className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>
      </Section>

      <Section tone="stone" labelledBy="skills-heading">
        <SectionHeading
          eyebrow="Skills"
          id="skills-heading"
          title="Tools and technologies."
          description="The stack I use most often. The right tools for your project depend on what it needs to do."
        />
        <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {skills.map((group) => (
            <li key={group.label} className="rounded-[var(--radius-card)] border border-line bg-white p-6">
              <h3 className="inline-flex items-center gap-2 font-display text-xl font-bold tracking-[-0.02em] text-ink">
                <span aria-hidden="true" className={`h-3 w-3 rounded-full ${group.tone}`} />
                {group.label}
              </h3>
              <ul className="mt-5 flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <li key={item} className="rounded-full bg-ivory px-3 py-1.5 text-sm text-ink">
                    {item}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
      </Section>

      <Section labelledBy="experience-heading">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr] lg:gap-16">
          <div>
            <h2
              id="experience-heading"
              className="flex items-center gap-3 font-display text-3xl font-bold tracking-[-0.03em] text-ink sm:text-4xl"
            >
              <Briefcase aria-hidden="true" className="h-7 w-7" />
              Experience
            </h2>
            <ol className="mt-8 divide-y divide-line border-y border-line">
              {experience.map((item) => (
                <li key={item.company} className="grid gap-2 py-6 sm:grid-cols-[10rem_1fr] sm:gap-6">
                  <p className="text-sm font-medium text-muted">{item.period}</p>
                  <div>
                    <h3 className="font-display text-xl font-bold tracking-[-0.02em] text-ink">{item.role}</h3>
                    <p className="text-sm font-medium text-ink">{item.company}</p>
                    <p className="mt-2 leading-relaxed text-muted">{item.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
          <div>
            <h2 className="flex items-center gap-3 font-display text-3xl font-bold tracking-[-0.03em] text-ink sm:text-4xl">
              <GraduationCap aria-hidden="true" className="h-7 w-7" />
              Education
            </h2>
            <ul className="mt-8 space-y-4">
              {education.map((item) => (
                <li key={item.title} className="rounded-[var(--radius-card)] border border-line bg-white p-6">
                  <p className="text-sm text-muted">{item.period}</p>
                  <h3 className="mt-1 font-display text-xl font-bold tracking-[-0.02em] text-ink">{item.title}</h3>
                  <p className="text-sm text-ink">{item.place}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      <Section tone="ink" labelledBy="process-heading">
        <SectionHeading eyebrow="Working process" id="process-heading" tone="dark" title="How we'll work together." />
        <div className="mt-12">
          <ProcessSteps steps={processSteps} tone="dark" />
        </div>
      </Section>

      <Testimonials />
      <FAQSection faqs={aboutFaqs} description="About who you'll be working with." />
      <ContactCTA />
    </>
  );
}
