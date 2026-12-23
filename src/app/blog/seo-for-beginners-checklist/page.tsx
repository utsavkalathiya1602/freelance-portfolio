import type { Metadata } from "next";
import Link from "next/link";
import { pageMetadata } from "@/lib/metadata";
import { getBlogPost } from "@/data/blog";
import { ArticleLayout } from "@/components/blog/ArticleLayout";
import { ArticleToC } from "@/components/blog/ArticleToC";
import { ArticleFAQ } from "@/components/blog/ArticleFAQ";
import { ArticleChecklist } from "@/components/blog/ArticleChecklist";
import { whatsappMessages } from "@/lib/whatsapp";

const slug = "seo-for-beginners-checklist";
const post = getBlogPost(slug)!;

export const metadata: Metadata = pageMetadata({
  title: post.title,
  description: post.description,
  path: `/blog/${slug}`,
  article: post,
  keywords: [
    "SEO for beginners",
    "SEO checklist",
    "how to rank on Google",
    "how to rank my website on Google",
    "on-page SEO checklist",
    "SEO tips for small business",
    "free SEO tools",
  ],
});

const setup = [
  { id: "gsc", label: "Add your site to Google Search Console", detail: "Free. Shows which searches you appear for and any indexing problems." },
  { id: "sitemap", label: "Submit your sitemap", detail: "Usually yoursite.com/sitemap.xml." },
  { id: "analytics", label: "Install analytics", detail: "So you can see which pages bring visitors and enquiries." },
  { id: "gbp", label: "Create a Google Business Profile (local businesses)", detail: "The biggest local SEO win for most small businesses." },
  { id: "https", label: "Make sure the site uses HTTPS" },
];

const onPage = [
  { id: "keyword", label: "Choose one main search phrase per page", detail: "Use the words customers actually type, like “dentist in Surat”." },
  { id: "title", label: "Put that phrase in the page title (under about 60 characters)" },
  { id: "desc", label: "Write a meta description that makes people want to click (under about 160 characters)" },
  { id: "h1", label: "Use one clear H1 heading, and H2s for sections" },
  { id: "answer", label: "Answer the question in the first paragraph" },
  { id: "images", label: "Compress images and add descriptive alt text" },
  { id: "links", label: "Link to related pages on your own site" },
  { id: "url", label: "Use short, readable URLs" },
];

const quality = [
  { id: "helpful", label: "Write content that’s genuinely helpful and first-hand" },
  { id: "fresh", label: "Update important pages when facts change" },
  { id: "mobile", label: "Check the site works well on a phone" },
  { id: "speed", label: "Improve loading speed (Core Web Vitals)" },
  { id: "schema", label: "Add structured data (LocalBusiness, FAQ, Article)" },
  { id: "reviews", label: "Collect genuine Google reviews" },
  { id: "backlinks", label: "Earn links from local directories, partners and press" },
];

const faqs = [
  {
    question: "How long does SEO take to work?",
    answer:
      "Small fixes such as better titles can change results within weeks once Google recrawls the page. Building rankings for competitive searches usually takes several months of steady work.",
  },
  {
    question: "Can I do SEO myself for free?",
    answer:
      "Yes. Google Search Console, Google Business Profile and PageSpeed Insights are free, and most of the checklist on this page needs time rather than money.",
  },
  {
    question: "What is the most important SEO factor?",
    answer:
      "There's no single factor, but helpful content that matches what people search for, on a site Google can crawl easily, is the foundation. For local businesses, a complete Google Business Profile and reviews matter a lot.",
  },
  {
    question: "Why is my website not showing on Google?",
    answer:
      "Common reasons are that it's new and not yet indexed, it's blocked by a noindex tag or robots.txt, or it has few pages that match searches. Check the Pages report in Google Search Console first.",
  },
];

export default function Article() {
  return (
    <ArticleLayout
      post={post}
      cta={{
        heading: "Want help ranking on Google?",
        text: "I build fast, SEO-ready websites and set up Search Console, Google Business Profile and local SEO for small businesses. Tell me about yours.",
        whatsappMessage: whatsappMessages.digitalMarketing,
      }}
    >
      <h2>Quick answer</h2>
      <p>
        SEO for beginners comes down to three things: <strong>help Google find your pages</strong> (Search Console,
        sitemap, no blocking), <strong>match each page to one search phrase</strong> (title, description, H1 and a
        direct answer near the top), and <strong>make the site worth ranking</strong> (helpful content, speed, mobile,
        reviews and links). Work through the 20-step checklist below, tick items as you go, and check results in Search
        Console after a few weeks.
      </p>

      <ArticleToC
        items={[
          { id: "how", label: "How Google ranks pages (in plain English)" },
          { id: "setup", label: "Part 1: Setup (5 steps)" },
          { id: "onpage", label: "Part 2: On-page SEO (8 steps)" },
          { id: "quality", label: "Part 3: Quality and trust (7 steps)" },
          { id: "measure", label: "How to measure progress" },
          { id: "faq", label: "Frequently asked questions" },
        ]}
      />

      <h2 id="how">How Google ranks pages (in plain English)</h2>
      <p>
        Google <strong>crawls</strong> your pages, <strong>indexes</strong> the ones it can understand, then{" "}
        <strong>ranks</strong> them for each search based on relevance, quality, usefulness and experience. The same
        foundations help with AI Overviews and AI search. See{" "}
        <Link href="/blog/website-ai-search-engine-visibility">AI search visibility</Link>.
      </p>

      <h2 id="setup">Part 1: Setup (5 steps)</h2>
      <ArticleChecklist title="SEO setup" items={setup} />
      <p>
        Pages not appearing? Read <Link href="/blog/website-pages-not-indexed-google">why pages aren’t indexed</Link>.
      </p>

      <h2 id="onpage">Part 2: On-page SEO (8 steps)</h2>
      <ArticleChecklist title="On-page SEO" items={onPage} />
      <p>
        Tip: in Search Console, open Performance, sort queries by impressions, and look for searches where you appear
        but get few clicks. Rewriting those page titles to match the search is often the fastest win.
      </p>

      <h2 id="quality">Part 3: Quality and trust (7 steps)</h2>
      <ArticleChecklist title="Quality and trust" items={quality} />
      <p>
        Local business? Follow the <Link href="/blog/local-seo-small-business-india-2026">local SEO guide</Link>. Slow
        site? See <Link href="/blog/core-web-vitals-optimization-2026">Core Web Vitals optimisation</Link>.
      </p>

      <h2 id="measure">How to measure progress</h2>
      <ul>
        <li>
          <strong>Impressions:</strong> how often you appear. Rising impressions mean Google is testing your pages.
        </li>
        <li>
          <strong>Average position:</strong> lower is better. Page 1 is positions 1–10.
        </li>
        <li>
          <strong>Clicks and CTR:</strong> better titles and descriptions raise these.
        </li>
        <li>
          <strong>Enquiries:</strong> the number that matters. See{" "}
          <Link href="/blog/track-website-and-ad-enquiries">tracking enquiries</Link>.
        </li>
      </ul>

      <ArticleFAQ faqs={faqs} />
    </ArticleLayout>
  );
}
