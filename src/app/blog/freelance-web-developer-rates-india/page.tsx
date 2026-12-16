import type { Metadata } from "next";
import Link from "next/link";
import { pageMetadata } from "@/lib/metadata";
import { getBlogPost } from "@/data/blog";
import { ArticleLayout } from "@/components/blog/ArticleLayout";
import { ArticleToC } from "@/components/blog/ArticleToC";
import { ArticleFAQ } from "@/components/blog/ArticleFAQ";
import { ComparisonTable } from "@/components/blog/ArticleWidgets";

const slug = "freelance-web-developer-rates-india";
const post = getBlogPost(slug)!;

export const metadata: Metadata = pageMetadata({
  title: post.title,
  description: post.description,
  path: `/blog/${slug}`,
  article: post,
  keywords: [
    "freelance web developer rates India",
    "web developer hourly rate India USD",
    "cost to hire a web developer in India",
    "Indian developer hourly rate 2027",
    "how much do Indian freelancers charge",
    "outsourcing web development cost India",
    "React developer rate India",
  ],
});

const hourlyRows = [
  { label: "Junior freelancer (0–2 years)", a: "About US$8–20 / hour", b: "Simple sites, template changes, small fixes" },
  { label: "Mid-level freelancer (2–5 years)", a: "About US$18–40 / hour", b: "Business websites, React apps, integrations" },
  { label: "Senior freelancer (5+ years)", a: "About US$35–70 / hour", b: "Complex web apps, architecture, leading builds" },
  { label: "Small Indian agency", a: "About US$25–60 / hour", b: "Design + development + project management" },
];

const projectRows = [
  { label: "Landing page", a: "About US$150–800", b: "One focused page, form or booking, analytics" },
  { label: "Small business website (5–10 pages)", a: "About US$300–2,500", b: "Custom design, CMS or editable content, SEO basics" },
  { label: "E-commerce website", a: "About US$800–6,000+", b: "Catalogue, cart, payments, orders" },
  { label: "Custom web application", a: "About US$2,500–25,000+", b: "Accounts, dashboards, APIs, admin" },
  { label: "Mobile app (iOS + Android)", a: "About US$1,500–20,000+", b: "Cross-platform app with backend" },
];

const faqs = [
  {
    question: "How much does a freelance web developer in India charge per hour?",
    answer:
      "Rates vary widely. As a rough guide for 2026–2027, junior freelancers often charge around US$8–20 an hour, mid-level developers around US$18–40, and senior developers around US$35–70. Published surveys disagree, so use these as a starting point and compare real quotes.",
  },
  {
    question: "Is it cheaper to hire a web developer from India?",
    answer:
      "Usually, yes: the same budget typically buys more development time than in the US, UK or Australia, because costs of living and rates are lower. The saving only holds if the work is good, so judge developers on live work, communication and a small paid first milestone.",
  },
  {
    question: "Should I pay hourly or a fixed price?",
    answer:
      "For a clearly defined project such as a website, a fixed price with milestone payments gives you budget certainty. Hourly or monthly retainers suit ongoing work where the tasks change. Whichever you choose, get the scope in writing.",
  },
  {
    question: "Why do quotes from Indian developers vary so much?",
    answer:
      "Quotes differ in what they include: custom design or a template, the backend, testing, content, SEO, deployment and support after launch. A very low quote often leaves out parts you'll pay for later. Compare quotes line by line.",
  },
];

export default function Article() {
  return (
    <ArticleLayout
      post={post}
      cta={{
        heading: "Want a fixed quote in your currency?",
        text: "I’m a freelance web and app developer in India working with clients in the US, UK, Canada, Australia and the UAE. Tell me what you need and I’ll send a written quote with a clear scope.",
        whatsappMessage: "Hi Utsav, I'm based outside India and I'd like a quote for a project.",
      }}
    >
      <h2>Quick answer</h2>
      <p>
        Freelance web developers in India commonly charge about <strong>US$8–20 an hour</strong> (junior),{" "}
        <strong>US$18–40</strong> (mid-level) and <strong>US$35–70</strong> (senior). A small business website
        typically costs about <strong>US$300–2,500</strong> as a fixed-price project, and a custom web app from about{" "}
        <strong>US$2,500</strong> upwards. Rates depend on experience, scope and what’s included, so compare written
        quotes, not hourly rates alone.
      </p>

      <ArticleToC
        items={[
          { id: "hourly", label: "Hourly rates by experience" },
          { id: "project", label: "Typical project prices" },
          { id: "why-vary", label: "Why rates vary so much" },
          { id: "hidden", label: "Costs a quote may not include" },
          { id: "compare", label: "How to compare quotes fairly" },
          { id: "faq", label: "Frequently asked questions" },
        ]}
      />

      <p>
        I’m a freelance developer in Surat, India, and I quote for clients abroad. Published rate surveys for India
        disagree a lot, partly because they mix students, full-time freelancers and agencies. The ranges below are
        rounded, illustrative figures to help you sense-check quotes, not a price list.
      </p>

      <h2 id="hourly">Hourly rates by experience</h2>
      <ComparisonTable
        colA="Typical rate (USD)"
        colB="Usually suits"
        rows={hourlyRows}
        note="Illustrative ranges for 2026–2027, rounded. Rates on freelance platforms also include platform fees paid by the client and the freelancer."
      />

      <h2 id="project">Typical project prices</h2>
      <p>
        For defined projects, many Indian freelancers quote a fixed price instead of hourly. That gives you budget
        certainty and puts the risk of overruns on the developer.
      </p>
      <ComparisonTable colA="Typical price (USD)" colB="What it usually includes" rows={projectRows} />
      <p>
        For rupee pricing aimed at Indian businesses, see the{" "}
        <Link href="/blog/website-development-cost-india-2026">website development cost guide</Link> and the{" "}
        <Link href="/blog/app-development-cost-india-2026">app development cost guide</Link>.
      </p>

      <h2 id="why-vary">Why rates vary so much</h2>
      <ul>
        <li>
          <strong>Experience and track record:</strong> live, working projects and repeat clients justify higher rates.
        </li>
        <li>
          <strong>Communication:</strong> clear written English, proactive updates and overlap with your hours are worth
          paying for.
        </li>
        <li>
          <strong>Stack:</strong> modern React, Next.js, Node.js and React Native work usually costs more than template
          customisation.
        </li>
        <li>
          <strong>Platform vs direct:</strong> marketplaces add fees on both sides, which pushes listed rates up.
        </li>
        <li>
          <strong>Scope clarity:</strong> vague briefs get padded quotes. A clear brief gets a sharper price. See{" "}
          <Link href="/blog/how-to-write-website-brief">how to write a website brief</Link>.
        </li>
      </ul>

      <h2 id="hidden">Costs a quote may not include</h2>
      <ul>
        <li>Domain, hosting and email, normally paid by you, in your name</li>
        <li>Premium themes, plugins, fonts, stock images and APIs</li>
        <li>Copywriting and translation</li>
        <li>App store fees: US$25 once for Google Play, US$99 a year for Apple</li>
        <li>International transfer and currency conversion fees</li>
        <li>Maintenance and updates after the support period</li>
      </ul>

      <h2 id="compare">How to compare quotes fairly</h2>
      <ol>
        <li>Send every developer the same written brief.</li>
        <li>Ask for a list of pages, features and deliverables, not just a total.</li>
        <li>Check what’s included after launch: bug fixes, support, training.</li>
        <li>Confirm you’ll own the code, domain and hosting accounts.</li>
        <li>Agree the currency, payment method and who pays transfer fees.</li>
        <li>Start with a small paid milestone before committing to the whole project.</li>
      </ol>
      <p>
        Also read <Link href="/blog/questions-to-ask-web-developer">15 questions to ask a web developer</Link> and{" "}
        <Link href="/blog/fixed-price-vs-hourly-web-development">fixed price vs hourly</Link>.
      </p>

      <ArticleFAQ faqs={faqs} />

      <p>
        Looking for a developer in India? See how I work with{" "}
        <Link href="/hire-web-developer-india">clients outside India</Link>.
      </p>
    </ArticleLayout>
  );
}
