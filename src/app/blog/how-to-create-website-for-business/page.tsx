import type { Metadata } from "next";
import Link from "next/link";
import { pageMetadata } from "@/lib/metadata";
import { getBlogPost } from "@/data/blog";
import { ArticleLayout } from "@/components/blog/ArticleLayout";
import { ArticleToC } from "@/components/blog/ArticleToC";
import { ArticleFAQ } from "@/components/blog/ArticleFAQ";
import { ArticleChecklist } from "@/components/blog/ArticleChecklist";
import { ComparisonTable } from "@/components/blog/ArticleWidgets";
import { whatsappMessages } from "@/lib/whatsapp";

const slug = "how-to-create-website-for-business";
const post = getBlogPost(slug)!;

export const metadata: Metadata = pageMetadata({
  title: post.title,
  description: post.description,
  path: `/blog/${slug}`,
  article: post,
  keywords: [
    "how to create a website for my business",
    "how to make a business website",
    "how to create a website step by step",
    "business website for small business",
    "how to build a website for free",
    "website builder vs web developer",
    "how to start a website",
  ],
});

const options = [
  { label: "Free website builder", a: "₹0 to start, live in a day", b: "Their branding, limited SEO and features, hard to move" },
  { label: "Paid website builder", a: "Monthly fee, easy editing", b: "Ongoing cost; you’re tied to the platform" },
  { label: "WordPress (DIY)", a: "Flexible, huge plugin choice", b: "Updates, security and speed are your job" },
  { label: "Hire a freelancer", a: "Custom, fast, built to bring enquiries", b: "Upfront cost; choose carefully" },
];

const checklist = [
  { id: "goal", label: "Decide the one main action visitors should take (call, WhatsApp, book, buy)" },
  { id: "domain", label: "Register a domain in your own name" },
  { id: "pages", label: "Plan pages: home, services, about, contact (plus prices or FAQ)" },
  { id: "content", label: "Write clear text and gather real photos of your work" },
  { id: "build", label: "Build or hire, mobile-first" },
  { id: "contact", label: "Add a contact form, WhatsApp button and phone link" },
  { id: "seo", label: "Set page titles, descriptions and your city or area" },
  { id: "speed", label: "Check it loads fast on a phone" },
  { id: "google", label: "Connect Google Search Console and Google Business Profile" },
  { id: "launch", label: "Test every form and link, then launch" },
];

const faqs = [
  {
    question: "How do I create a website for my business for free?",
    answer:
      "You can start with a free plan from a website builder, or a free Google Business Profile. Free plans usually show the builder's branding, use a sub-domain and limit features, so most businesses move to a paid plan or a custom site once enquiries matter.",
  },
  {
    question: "How long does it take to create a business website?",
    answer:
      "A simple site with a builder can go live in a day or two. A professionally built small business website usually takes one to three weeks, mostly depending on how quickly the content and feedback are ready.",
  },
  {
    question: "What pages does a small business website need?",
    answer:
      "Home, services (or products), about, and contact are the core. Many businesses add a prices or packages page, FAQs, reviews and a gallery of their work.",
  },
  {
    question: "Should I use a website builder or hire a developer?",
    answer:
      "A builder suits a very small budget and a simple online presence. Hire a developer when the site needs to bring enquiries or sales, load fast, rank on Google and grow with your business.",
  },
];

export default function Article() {
  return (
    <ArticleLayout
      post={post}
      cta={{
        heading: "Want me to create your business website?",
        text: "I build fast, mobile-friendly websites that bring enquiries, from ₹12,000 for a small business site. Tell me about your business.",
        whatsappMessage: whatsappMessages.webDevelopment,
      }}
    >
      <h2>Quick answer</h2>
      <p>
        To create a website for your business: <strong>decide the main goal</strong> (calls, WhatsApp messages,
        bookings or sales), <strong>register a domain</strong> in your name, <strong>plan 4–6 core pages</strong>,
        write clear content with real photos, then <strong>build it</strong> with a website builder or{" "}
        <strong>hire a developer</strong>. Before launch, add contact buttons, page titles and descriptions, check speed
        on a phone, and connect <strong>Google Search Console</strong> and your <strong>Google Business Profile</strong>.
      </p>

      <ArticleToC
        items={[
          { id: "goal", label: "Step 1: Decide what the website must do" },
          { id: "domain", label: "Step 2: Get a domain and hosting" },
          { id: "pages", label: "Step 3: Plan your pages" },
          { id: "content", label: "Step 4: Write content and gather photos" },
          { id: "build", label: "Step 5: Choose how to build it" },
          { id: "launch", label: "Step 6: Set up for Google and launch" },
          { id: "checklist", label: "Launch checklist" },
          { id: "faq", label: "Frequently asked questions" },
        ]}
      />

      <h2 id="goal">Step 1: Decide what the website must do</h2>
      <p>
        A business website isn’t a brochure; it’s a way to get customers. Pick the one action that matters most: call,
        WhatsApp, book an appointment, request a quote, or buy. Every page should lead to it. If you only need one
        offer for ads, a <Link href="/blog/landing-page-vs-website">landing page</Link> may be enough.
      </p>

      <h2 id="domain">Step 2: Get a domain and hosting</h2>
      <p>
        Choose a short, easy-to-spell domain, and register it in your own name. See{" "}
        <Link href="/blog/buy-domain-and-hosting-india">how to buy a domain and hosting</Link> for a step-by-step guide.
      </p>

      <h2 id="pages">Step 3: Plan your pages</h2>
      <ul>
        <li>
          <strong>Home:</strong> what you do, where, for whom, and the main action. Use the{" "}
          <Link href="/blog/business-website-homepage-checklist">homepage checklist</Link>.
        </li>
        <li>
          <strong>Services or products:</strong> one section or page per service, with prices if you can.
        </li>
        <li>
          <strong>About:</strong> who you are and why customers can trust you.
        </li>
        <li>
          <strong>Contact:</strong> form, WhatsApp, phone, address and map.
        </li>
        <li>
          <strong>Optional:</strong> FAQs, reviews, gallery, blog.
        </li>
      </ul>

      <h2 id="content">Step 4: Write content and gather photos</h2>
      <p>
        Write the way you talk to customers. Answer the questions they ask on the phone: price, location, timing, what’s
        included. Real photos of your work, team and premises beat stock images every time. A{" "}
        <Link href="/blog/how-to-write-website-brief">website brief</Link> helps if you hire someone.
      </p>

      <h2 id="build">Step 5: Choose how to build it</h2>
      <ComparisonTable colA="Good for" colB="Watch out for" rows={options} />
      <p>
        More detail: <Link href="/blog/ai-website-builder-vs-custom-website">AI website builders vs a custom site</Link>{" "}
        and <Link href="/blog/react-vs-wordpress-small-business">React vs WordPress</Link>. To estimate a budget, use the{" "}
        <Link href="/website-cost-calculator">website cost calculator</Link>.
      </p>

      <h2 id="launch">Step 6: Set up for Google and launch</h2>
      <ul>
        <li>Give each page a unique title and description that includes your service and city.</li>
        <li>Submit your sitemap in Google Search Console.</li>
        <li>
          Link your site from your <Link href="/blog/google-business-profile-guide-india">Google Business Profile</Link>.
        </li>
        <li>
          Check speed on a phone. See <Link href="/blog/website-speed-small-business-india">website speed</Link>.
        </li>
        <li>
          Follow the full <Link href="/blog/website-launch-checklist">website launch checklist</Link>.
        </li>
      </ul>

      <h2 id="checklist">Launch checklist</h2>
      <ArticleChecklist title="Business website checklist" items={checklist} />

      <p>
        Still choosing the look? See <Link href="/blog/website-design-styles">six website design styles</Link> and{" "}
        <Link href="/blog/how-to-choose-website-colors">how to choose website colours</Link>.
      </p>

      <ArticleFAQ faqs={faqs} />
    </ArticleLayout>
  );
}
