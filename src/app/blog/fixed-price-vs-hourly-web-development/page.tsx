import type { Metadata } from "next";
import Link from "next/link";
import { pageMetadata } from "@/lib/metadata";
import { getBlogPost } from "@/data/blog";
import { ArticleLayout } from "@/components/blog/ArticleLayout";
import { ArticleToC } from "@/components/blog/ArticleToC";
import { ArticleFAQ } from "@/components/blog/ArticleFAQ";
import { ComparisonTable } from "@/components/blog/ArticleWidgets";

const slug = "fixed-price-vs-hourly-web-development";
const post = getBlogPost(slug)!;

export const metadata: Metadata = pageMetadata({
  title: post.title,
  description: post.description,
  path: `/blog/${slug}`,
  article: post,
  keywords: [
    "fixed price vs hourly web development",
    "fixed price vs time and materials",
    "how to pay a freelance developer",
    "web development payment terms",
    "milestone payments freelancer",
    "monthly retainer web developer",
  ],
});

const rows = [
  { label: "Budget certainty", a: "High: price agreed upfront", b: "Lower: depends on hours used" },
  { label: "Flexibility to change", a: "Changes need a change request", b: "Easy: priorities can shift weekly" },
  { label: "Needs a clear scope", a: "Yes, detailed", b: "No, but needs trust and tracking" },
  { label: "Who carries overrun risk", a: "Mostly the developer", b: "Mostly the client" },
  { label: "Admin", a: "Milestone sign-offs", b: "Timesheets and reviews" },
  { label: "Best for", a: "Websites, landing pages, defined apps", b: "Ongoing improvements, unclear or evolving work" },
];

const faqs = [
  {
    question: "Is fixed price or hourly better for a website?",
    answer:
      "For most business websites, fixed price works better: the pages and features can be defined upfront, so you know the cost before work starts. Hourly suits ongoing work or projects where requirements are still unclear.",
  },
  {
    question: "How should milestone payments be split?",
    answer:
      "A common pattern is a deposit to start, a payment when designs or a first version are approved, and the final payment at launch. The exact split varies; the important thing is that each payment matches visible progress.",
  },
  {
    question: "What is a retainer?",
    answer:
      "A retainer is a fixed monthly fee for an agreed amount of ongoing work, such as updates, improvements, SEO or ad management. It suits work that continues after launch.",
  },
  {
    question: "Why do fixed-price quotes cost more than an hourly estimate?",
    answer:
      "Because the developer carries the risk of the work taking longer than expected, so the quote includes some contingency. In exchange, you get budget certainty.",
  },
];

export default function Article() {
  return (
    <ArticleLayout
      post={post}
      cta={{
        heading: "Want a fixed quote?",
        text: "I quote websites and apps as fixed-price projects with milestone payments, and offer monthly plans for ongoing work. Tell me what you need.",
      }}
    >
      <h2>Quick answer</h2>
      <p>
        Choose <strong>fixed price</strong> when the scope is clear, like a business website, landing page or defined
        app: you know the cost upfront and pay in milestones. Choose <strong>hourly or a monthly retainer</strong> for
        ongoing or changing work, such as improvements, maintenance or marketing. Many projects use both: a fixed-price
        build, then a retainer after launch.
      </p>

      <ArticleToC
        items={[
          { id: "compare", label: "Fixed price vs hourly at a glance" },
          { id: "fixed", label: "When fixed price works best" },
          { id: "hourly", label: "When hourly or retainer works best" },
          { id: "milestones", label: "How to structure milestone payments" },
          { id: "protect", label: "How to protect yourself either way" },
          { id: "faq", label: "Frequently asked questions" },
        ]}
      />

      <h2 id="compare">Fixed price vs hourly at a glance</h2>
      <ComparisonTable colA="Fixed price" colB="Hourly / retainer" rows={rows} />

      <h2 id="fixed">When fixed price works best</h2>
      <ul>
        <li>You can list the pages and features you need.</li>
        <li>You have a set budget and need to know the total before you commit.</li>
        <li>You’re hiring someone new and want clear deliverables to judge them by.</li>
      </ul>
      <p>
        The catch: every change outside the agreed scope needs a change request and, sometimes, extra cost. A clear
        brief reduces that. See <Link href="/blog/how-to-write-website-brief">how to write a website brief</Link>.
      </p>

      <h2 id="hourly">When hourly or retainer works best</h2>
      <ul>
        <li>Ongoing improvements, maintenance and small changes.</li>
        <li>Discovery work where you don’t yet know what to build.</li>
        <li>Adding a developer to your existing team.</li>
        <li>Marketing work like SEO and ad management, usually as a monthly retainer.</li>
      </ul>
      <p>
        Set a weekly or monthly cap, and ask for a short update of what was done each period.
      </p>

      <h2 id="milestones">How to structure milestone payments</h2>
      <ol>
        <li>
          <strong>Deposit</strong> to book the work and start planning.
        </li>
        <li>
          <strong>Design or first version approved:</strong> you see the direction before most of the build.
        </li>
        <li>
          <strong>Feature complete on a preview link:</strong> you test everything.
        </li>
        <li>
          <strong>Launch:</strong> final payment when the site is live on your accounts.
        </li>
      </ol>
      <p>
        Avoid paying most of the price upfront to someone you haven’t worked with before, and avoid the opposite:
        a developer shouldn’t do all the work with no payment until the end.
      </p>

      <h2 id="protect">How to protect yourself either way</h2>
      <ul>
        <li>Put the scope, price, timeline and payment terms in writing.</li>
        <li>Keep your domain, hosting and code repository in your own name.</li>
        <li>Agree how changes are requested and priced.</li>
        <li>For international work, agree the currency and who pays transfer fees.</li>
      </ul>
      <p>
        More on hiring: <Link href="/blog/questions-to-ask-web-developer">15 questions to ask a web developer</Link>{" "}
        and <Link href="/blog/freelance-web-developer-rates-india">freelance developer rates in India (USD)</Link>.
      </p>

      <ArticleFAQ faqs={faqs} />

      <p>
        Working with a developer abroad? See how I work with{" "}
        <Link href="/hire-web-developer-india">clients outside India</Link>.
      </p>
    </ArticleLayout>
  );
}
