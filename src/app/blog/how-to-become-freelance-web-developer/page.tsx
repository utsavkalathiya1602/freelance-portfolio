import type { Metadata } from "next";
import Link from "next/link";
import { pageMetadata } from "@/lib/metadata";
import { getBlogPost } from "@/data/blog";
import { ArticleLayout } from "@/components/blog/ArticleLayout";
import { ArticleToC } from "@/components/blog/ArticleToC";
import { ArticleFAQ } from "@/components/blog/ArticleFAQ";
import { ComparisonTable } from "@/components/blog/ArticleWidgets";

const slug = "how-to-become-freelance-web-developer";
const post = getBlogPost(slug)!;

export const metadata: Metadata = pageMetadata({
  title: post.title,
  description: post.description,
  path: `/blog/${slug}`,
  article: post,
  keywords: [
    "how to become a freelance web developer",
    "freelance web developer",
    "how to get web development clients",
    "freelance web development India",
    "how to start freelancing as a developer",
    "web developer portfolio tips",
    "how much to charge for a website",
  ],
});

const channels = [
  { label: "Local businesses (direct)", a: "No platform fees, repeat work, referrals", b: "You have to reach out and sell" },
  { label: "Freelance platforms", a: "Clients already looking to hire", b: "Fees and heavy price competition" },
  { label: "Your own website and blog", a: "Clients find you through Google, long-term", b: "Slow to start, needs steady effort" },
  { label: "Referrals and networks", a: "Highest trust, easiest to close", b: "Needs a few happy clients first" },
  { label: "Agencies (white-label)", a: "Steady work without selling", b: "Lower rates, less control" },
];

const faqs = [
  {
    question: "Can a beginner become a freelance web developer?",
    answer:
      "Yes, but start small. Build 2 or 3 real projects, ideally for actual businesses, then offer simple, well-defined services such as landing pages or small business websites before taking on complex apps.",
  },
  {
    question: "How do freelance web developers find clients?",
    answer:
      "Through a mix of direct outreach to local businesses, freelance platforms, referrals from past clients and their own portfolio website. Most freelancers find that referrals and their own site bring the best clients over time.",
  },
  {
    question: "How much should I charge as a new freelance web developer?",
    answer:
      "Price per project, not per hour, and base it on the value to the client and the time involved. Research local rates, set a clear starting price, and raise it as your portfolio and reviews grow.",
  },
  {
    question: "Do I need to register a business to freelance in India?",
    answer:
      "Many freelancers start as individuals and declare their income in their tax return. GST registration becomes relevant once you cross the threshold or for certain export services. Speak to a chartered accountant for your situation.",
  },
];

export default function Article() {
  return (
    <ArticleLayout
      post={post}
      cta={{
        heading: "Business owner? Skip the learning curve.",
        text: "I’m a freelance web developer in Surat, India. If you need a website or app built, tell me about it and I’ll reply personally.",
      }}
    >
      <h2>Quick answer</h2>
      <p>
        To become a freelance web developer: <strong>learn one modern stack well</strong>,{" "}
        <strong>build 2–3 real projects</strong> (ideally for real businesses),{" "}
        <strong>publish a portfolio website</strong>, offer a <strong>clear starter service with a fixed price</strong>,
        and find clients through <strong>local outreach, platforms and referrals</strong>. Deliver well, ask for
        reviews, and let your site and blog bring clients over time.
      </p>

      <ArticleToC
        items={[
          { id: "skills", label: "1. Learn the skills clients pay for" },
          { id: "projects", label: "2. Build real projects" },
          { id: "portfolio", label: "3. Make a portfolio that sells" },
          { id: "offer", label: "4. Package a clear offer" },
          { id: "clients", label: "5. Find your first clients" },
          { id: "pricing", label: "6. Set your prices" },
          { id: "deliver", label: "7. Deliver and get referrals" },
          { id: "faq", label: "Frequently asked questions" },
        ]}
      />

      <p>
        I’m a freelance web developer in Surat. This is the practical version of how freelancing works, including the
        parts that have nothing to do with code.
      </p>

      <h2 id="skills">1. Learn the skills clients pay for</h2>
      <p>
        Clients don’t buy frameworks; they buy results: a site that brings enquiries, a store that takes orders, an app
        their customers use. Learn one stack deeply (for example React, Next.js and Node.js) by following the{" "}
        <Link href="/blog/web-developer-roadmap-2027">web developer roadmap</Link>, and add basic SEO, speed and
        analytics, because every business client asks about them.
      </p>

      <h2 id="projects">2. Build real projects</h2>
      <ul>
        <li>Build a site for a friend’s shop, a family business or a local non-profit.</li>
        <li>Redesign a real local business’s site as a concept, to show the difference you’d make.</li>
        <li>Keep it live, with a custom domain, and measure the speed.</li>
      </ul>

      <h2 id="portfolio">3. Make a portfolio that sells</h2>
      <ul>
        <li>Lead with the services you offer and who they’re for, not a list of technologies.</li>
        <li>Show each project as a short case study: the problem, what you built, the result.</li>
        <li>Make contact easy: a form, WhatsApp, email and a clear starting price.</li>
        <li>Add a blog that answers the questions your clients ask. It brings search traffic for years.</li>
      </ul>
      <p>
        You can see how I structure mine on the <Link href="/work">work page</Link> and{" "}
        <Link href="/services">services page</Link>.
      </p>

      <h2 id="offer">4. Package a clear offer</h2>
      <p>
        “I build websites” is hard to buy. “A 5-page business website with WhatsApp enquiries and Google setup, from
        ₹12,000, ready in two weeks” is easy. Pick one type of client and one starter package, and expand from there.
      </p>

      <h2 id="clients">5. Find your first clients</h2>
      <ComparisonTable colA="Advantages" colB="Challenges" rows={channels} />
      <p>
        For local businesses, look for ones with no website, a slow site, or a weak Google Business Profile, and show
        them one specific improvement. See <Link href="/blog/google-business-profile-guide-india">Google Business
        Profile</Link> and <Link href="/blog/get-more-website-enquiries">getting more website enquiries</Link>.
      </p>

      <h2 id="pricing">6. Set your prices</h2>
      <p>
        Quote per project with milestone payments, and list exactly what’s included. For typical ranges, see{" "}
        <Link href="/blog/freelance-web-developer-rates-india">freelance web developer rates in India</Link> and{" "}
        <Link href="/blog/fixed-price-vs-hourly-web-development">fixed price vs hourly</Link>. Try the{" "}
        <Link href="/website-cost-calculator">website cost calculator</Link> to see how scope changes a price.
      </p>

      <h2 id="deliver">7. Deliver and get referrals</h2>
      <ul>
        <li>Agree the scope in writing and send regular updates with a preview link.</li>
        <li>Launch on the client’s own domain and hosting accounts.</li>
        <li>Ask happy clients for a Google review and a referral.</li>
        <li>Offer a monthly maintenance or marketing plan for steady income.</li>
      </ul>

      <ArticleFAQ faqs={faqs} />
    </ArticleLayout>
  );
}
