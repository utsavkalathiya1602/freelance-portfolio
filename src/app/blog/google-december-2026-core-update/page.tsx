import type { Metadata } from "next";
import Link from "next/link";
import { pageMetadata } from "@/lib/metadata";
import { getBlogPost } from "@/data/blog";
import { ArticleLayout } from "@/components/blog/ArticleLayout";
import { ArticleToC } from "@/components/blog/ArticleToC";
import { ArticleFAQ } from "@/components/blog/ArticleFAQ";
import { ArticleChecklist } from "@/components/blog/ArticleChecklist";
import { whatsappMessages } from "@/lib/whatsapp";

const slug = "google-december-2026-core-update";
const post = getBlogPost(slug)!;

export const metadata: Metadata = pageMetadata({
  title: post.title,
  description: post.description,
  path: `/blog/${slug}`,
  article: post,
  keywords: [
    "Google December 2026 core update",
    "Google core update December 2026",
    "Google algorithm update December 2026",
    "core update ranking drop what to do",
    "Google core update small business",
    "Google preannounced core update",
    "November 2026 core update",
  ],
});

const checklistItems = [
  { id: "baseline", label: "Export a baseline from Search Console now", detail: "Clicks, impressions and positions for your top pages and queries over the last 3 months." },
  { id: "dashboard", label: "Bookmark the Google Search Status Dashboard", detail: "It shows when the update starts and finishes." },
  { id: "answers", label: "Check your key pages answer real questions fully", detail: "Pricing, process, timelines, who it's for: the longer questions customers actually ask." },
  { id: "proof", label: "Add first-hand proof", detail: "Real photos, project examples, named author, specific details only you would know." },
  { id: "thin", label: "Improve or merge thin pages", detail: "Near-duplicate location or service pages with little unique content." },
  { id: "tech", label: "Fix technical basics", detail: "Pages indexed, fast on mobile, no broken links, correct canonical tags." },
  { id: "gbp", label: "Update your Google Business Profile", detail: "Hours, services, photos and recent posts." },
  { id: "wait", label: "Don't make big changes during the rollout", detail: "Wait until it finishes, then compare data." },
];

const faqs = [
  {
    question: "When is the Google December 2026 core update?",
    answer:
      "Google announced on 24 November 2026 that the core update is scheduled to be released in December 2026. When this article was published on 11 December, the Search Status Dashboard listed it as scheduled without a confirmed start date. Check the dashboard for the current status.",
  },
  {
    question: "What does the December 2026 core update change?",
    answer:
      "Google says it includes improvements to how its systems understand and rank relevant content, including for longer and more complex questions, and improvements to personalised results for people who have personalisation turned on. It applies to all locations and languages.",
  },
  {
    question: "My rankings dropped. Should I change my website right away?",
    answer:
      "No. Rankings often move up and down during a rollout. Wait until Google marks the update as complete, then wait about another week before comparing data with the period before it. Big changes during the rollout make it hard to know what worked.",
  },
  {
    question: "Can I recover from a core update drop?",
    answer:
      "Often, yes, but not with quick fixes. Core updates reassess how helpful and relevant your content is overall. Improving the pages that lost traffic so they answer searchers' questions better, with real expertise and evidence, is what tends to help, and recovery may only show at a later update.",
  },
  {
    question: "Why did Google announce this update in advance?",
    answer:
      "Google had not usually announced core updates before they started. Industry reporting links the change to UK competition regulator requirements, but Google itself has only said the update is scheduled for December 2026.",
  },
];

export default function Article() {
  return (
    <ArticleLayout
      post={post}
      cta={{
        heading: "Worried about your Google rankings?",
        text: "Send me your website. I’ll look at your Search Console data and pages, and tell you honestly what to improve, before or after the update.",
        whatsappMessage: whatsappMessages.digitalMarketing,
      }}
    >
      <h2>Quick answer</h2>
      <p>
        Google <strong>pre-announced</strong> its December 2026 core update on <strong>24 November 2026</strong>,
        saying it is <strong>scheduled to roll out in December</strong>. It focuses on ranking relevant content for{" "}
        <strong>longer, more complex questions</strong> and on <strong>personalised results</strong>. Before it starts,
        save a Search Console baseline and strengthen your key pages. During the rollout, don’t panic or make big
        changes; compare your data about a week after it finishes.
      </p>

      <ArticleToC
        items={[
          { id: "what-we-know", label: "What Google has said" },
          { id: "what-it-means", label: "What it means for small business websites" },
          { id: "before", label: "What to do before it rolls out" },
          { id: "during", label: "During the rollout" },
          { id: "after", label: "After it finishes: how to read your data" },
          { id: "checklist", label: "Core update checklist" },
          { id: "faq", label: "Frequently asked questions" },
        ]}
      />

      <h2 id="what-we-know">What Google has said</h2>
      <ul>
        <li>
          <strong>Announced:</strong> 24 November 2026 on the Google Search Status Dashboard, as a pre-announcement.
          That’s unusual: Google normally announces core updates when they start.
        </li>
        <li>
          <strong>Timing:</strong> “scheduled to be released in December 2026”. As of 11 December 2026, no start
          date had been confirmed on the dashboard.
        </li>
        <li>
          <strong>Focus:</strong> better understanding and ranking of relevant content, including for longer and
          more complex questions, and improved personalised results for people with personalisation turned on.
        </li>
        <li>
          <strong>Scope:</strong> all locations and languages where Google Search is available.
        </li>
        <li>
          <strong>Context:</strong> it follows the November 2026 core update, which finished on 24 November. If your
          traffic moved in November, that update may be the cause rather than this one.
        </li>
      </ul>

      <h2 id="what-it-means">What it means for small business websites</h2>
      <h3>Longer questions reward complete answers</h3>
      <p>
        People increasingly search in full sentences, like “how much does a 5-page website cost in Surat with
        hosting” instead of “website cost”. Pages that answer the whole question clearly, with specifics, are more
        likely to do well than pages that repeat a keyword without saying much.
      </p>
      <h3>Personalisation means rankings vary by person</h3>
      <p>
        If results are more personalised, the position you see when you search yourself is even less reliable.
        Use Search Console’s average position and clicks rather than checking Google by hand.
      </p>
      <h3>Generic content is most exposed</h3>
      <p>
        Pages that say what every other site says, especially AI-written filler, are the most likely to lose ground.
        Pages with first-hand experience, real examples and clear answers tend to hold up better.
      </p>

      <h2 id="before">What to do before it rolls out</h2>
      <ol>
        <li>
          <strong>Save a baseline.</strong> In Search Console, export the last three months of queries and pages. You
          can’t judge the update without a “before”.
        </li>
        <li>
          <strong>Review your top 5 to 10 pages.</strong> Does each one answer the questions a customer really asks:
          price range, process, timeline, who it’s for, what’s included?
        </li>
        <li>
          <strong>Add evidence of experience.</strong> Your own project photos, case studies, a named author, local
          details. Things a generic article can’t copy.
        </li>
        <li>
          <strong>Clean up thin pages.</strong> Merge or improve near-identical pages that exist only to target slightly
          different keywords.
        </li>
        <li>
          <strong>Check technical health.</strong> Make sure important pages are indexed and load quickly on mobile. See{" "}
          <Link href="/blog/website-pages-not-indexed-google">why pages aren’t indexed</Link> and{" "}
          <Link href="/blog/core-web-vitals-optimization-2026">Core Web Vitals</Link>.
        </li>
      </ol>

      <h2 id="during">During the rollout</h2>
      <p>
        Core updates usually take up to around two weeks to roll out fully, and rankings can swing during that time.
        Keep publishing and running your business as normal, but avoid redesigns, URL changes or deleting pages. If
        you change everything mid-rollout, you won’t know what caused any later improvement or drop.
      </p>

      <h2 id="after">After it finishes: how to read your data</h2>
      <ul>
        <li>Wait about a week after Google marks the update complete.</li>
        <li>
          In Search Console, compare an equal number of days before and after, for example 14 days before the start
          with 14 days after the end.
        </li>
        <li>Look at which pages and queries changed, not just the total.</li>
        <li>
          A small drop of a few positions is normal noise. A big drop on specific pages tells you which content Google
          now sees as less helpful.
        </li>
        <li>
          Separate seasonal changes from the update: December traffic is different for many businesses anyway.
        </li>
      </ul>
      <p>
        Also check the generative AI report in Search Console. Some traffic changes now come from AI Overviews and AI
        Mode rather than classic rankings; see{" "}
        <Link href="/blog/ai-overviews-website-traffic">is AI Overviews taking your traffic?</Link>
      </p>

      <h2 id="checklist">Core update checklist</h2>
      <ArticleChecklist title="Before and after the December 2026 core update" items={checklistItems} />

      <ArticleFAQ faqs={faqs} />

      <p>
        Need help with rankings? See the <Link href="/services/digital-marketing">Digital Marketing service</Link>{" "}
        for SEO and Google Business Profile work, or read the{" "}
        <Link href="/blog/local-seo-small-business-india-2026">local SEO guide</Link>.
      </p>
    </ArticleLayout>
  );
}
