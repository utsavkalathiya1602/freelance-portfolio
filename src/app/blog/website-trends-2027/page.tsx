import type { Metadata } from "next";
import Link from "next/link";
import { pageMetadata } from "@/lib/metadata";
import { getBlogPost } from "@/data/blog";
import { ArticleLayout } from "@/components/blog/ArticleLayout";
import { ArticleToC } from "@/components/blog/ArticleToC";
import { ArticleFAQ } from "@/components/blog/ArticleFAQ";
import { ComparisonTable } from "@/components/blog/ArticleWidgets";
import { whatsappMessages } from "@/lib/whatsapp";

const slug = "website-trends-2027";
const post = getBlogPost(slug)!;

export const metadata: Metadata = pageMetadata({
  title: post.title,
  description: post.description,
  path: `/blog/${slug}`,
  article: post,
  keywords: [
    "website trends 2027",
    "web design trends 2027",
    "web development trends 2027",
    "business website trends 2027",
    "website design trends small business",
    "does my website need a redesign 2027",
  ],
});

const trendRows = [
  { label: "Answer-first pages for AI search", a: "High", b: "Rewrite key pages; low cost" },
  { label: "Speed and Core Web Vitals", a: "High", b: "Image, font and script fixes" },
  { label: "Messaging and WhatsApp-first contact", a: "High in India", b: "Buttons, prefilled messages, tracking" },
  { label: "Accessibility", a: "Medium to high", b: "Contrast, labels, keyboard use" },
  { label: "Security basics", a: "High", b: "Updates, HTTPS, forms, backups" },
  { label: "AI chatbots on the site", a: "Depends", b: "Only with good content behind them" },
  { label: "Heavy animation and 3D", a: "Low for most", b: "Costly, often slows the site" },
];

const faqs = [
  {
    question: "What are the biggest website trends for 2027?",
    answer:
      "For business websites: pages written to answer questions clearly for AI search, fast loading on mobile, easy contact through messaging such as WhatsApp, accessibility, stronger security, and showing real proof such as projects, reviews and prices. Visual fads matter far less than these.",
  },
  {
    question: "Does my business website need a redesign in 2027?",
    answer:
      "Only if it's slow, hard to use on a phone, hard to update, doesn't bring enquiries, or no longer reflects your business. Many sites only need better content, speed fixes and clearer calls to action rather than a full rebuild.",
  },
  {
    question: "Should I add an AI chatbot to my website?",
    answer:
      "Only if it can give accurate answers from your real content and hand over to a person easily. A chatbot that gives wrong prices or vague answers damages trust. For many small businesses, a clear FAQ and a WhatsApp button work better.",
  },
  {
    question: "Can I build my website with an AI website builder in 2027?",
    answer:
      "For a simple starter site, yes. AI builders are quick and cheap. A custom website makes more sense when you need specific features, better performance, full SEO control or a design that sets you apart.",
  },
];

export default function Article() {
  return (
    <ArticleLayout
      post={post}
      cta={{
        heading: "Want your website ready for 2027?",
        text: "Send me your current website. I’ll tell you what’s worth improving, what isn’t, and whether you need a redesign at all.",
        whatsappMessage: whatsappMessages.webDevelopment,
      }}
    >
      <h2>Quick answer</h2>
      <p>
        The website trends that actually matter for businesses in 2027 are practical, not visual:{" "}
        <strong>pages built to answer questions for AI search</strong>, <strong>fast mobile performance</strong>,{" "}
        <strong>messaging-first contact</strong>, <strong>accessibility</strong>, <strong>security</strong> and{" "}
        <strong>visible proof</strong>. Fix these before spending on animation or redesign trends.
      </p>

      <ArticleToC
        items={[
          { id: "priorities", label: "Which trends are worth your money" },
          { id: "ai-search", label: "1. Written for AI search" },
          { id: "speed", label: "2. Speed is still the basics" },
          { id: "messaging", label: "3. Messaging-first contact" },
          { id: "proof", label: "4. Real proof over stock" },
          { id: "accessibility", label: "5. Accessibility" },
          { id: "security", label: "6. Security" },
          { id: "ai-features", label: "7. AI features on the site" },
          { id: "faq", label: "Frequently asked questions" },
        ]}
      />

      <h2 id="priorities">Which trends are worth your money</h2>
      <ComparisonTable colA="Impact for a business site" colB="Typical effort" rows={trendRows} />

      <h2 id="ai-search">1. Written for AI search</h2>
      <p>
        Google’s AI Overviews and AI Mode, and assistants like ChatGPT, increasingly answer questions directly and cite
        websites as sources. Pages that give a clear answer near the top, use descriptive headings and include FAQs are
        easier to understand and cite. Structured data helps search engines understand what each page is about.
      </p>
      <p>
        See <Link href="/blog/website-ai-search-engine-visibility">making your website visible in AI search</Link> and{" "}
        <Link href="/blog/ai-overviews-website-traffic">how AI Overviews affect traffic</Link>.
      </p>

      <h2 id="speed">2. Speed is still the basics</h2>
      <p>
        Most visitors arrive on a phone, often on mobile data. A slow site loses enquiries before anyone reads it.
        Compressed images, fewer heavy scripts and modern frameworks with good caching make a bigger difference than any
        design trend. Read the <Link href="/blog/core-web-vitals-optimization-2026">Core Web Vitals guide</Link>.
      </p>

      <h2 id="messaging">3. Messaging-first contact</h2>
      <p>
        Many customers would rather send a message than fill in a form or call. In India especially, a WhatsApp button
        with a prefilled message is often the highest-converting contact option. Google Business Profile also lets
        customers message businesses directly.
      </p>
      <p>
        Track those clicks as conversions, so you know which pages and ads bring enquiries. See{" "}
        <Link href="/blog/whatsapp-business-for-small-business">WhatsApp Business for small businesses</Link>.
      </p>

      <h2 id="proof">4. Real proof over stock</h2>
      <p>
        As AI-generated images and text become common, real photos of your work, team and premises stand out. Case
        studies, genuine reviews, clear pricing or price ranges, and a named person behind the business build trust with
        visitors and with search engines.
      </p>

      <h2 id="accessibility">5. Accessibility</h2>
      <p>
        Readable text contrast, labelled forms, keyboard navigation and descriptive image text help everyone, including
        older visitors and people on small screens, and some markets require it by law. Use the{" "}
        <Link href="/blog/website-accessibility-checklist-small-business">accessibility checklist</Link>.
      </p>

      <h2 id="security">6. Security</h2>
      <p>
        Automated attacks target small sites as much as big ones. Keep software and plugins updated, use HTTPS, protect
        forms from spam, use strong logins and keep backups. The{" "}
        <Link href="/blog/website-security-checklist-small-business">website security checklist</Link> covers the
        essentials.
      </p>

      <h2 id="ai-features">7. AI features on the site</h2>
      <p>
        AI chatbots and smart search are becoming easy to add. They’re useful when they answer from your real content and
        hand over to a person when needed. A bot that invents prices or policies does more harm than good. Start with a
        good FAQ; add AI when you have enough content and enquiries to justify it.
      </p>
      <p>
        Thinking of an app as well as a website? Read{" "}
        <Link href="/blog/app-vs-website-for-small-business">does your business need an app?</Link>
      </p>

      <ArticleFAQ faqs={faqs} />

      <p>
        For marketing changes in 2027, see{" "}
        <Link href="/blog/digital-marketing-trends-2027">digital marketing trends for 2027</Link>. Ready to improve your
        site? See the <Link href="/services/web-development">Website Development service</Link> or the{" "}
        <Link href="/blog/website-redesign-vs-new-website">redesign vs new website guide</Link>.
        To choose a look, compare <Link href="/blog/website-design-styles">six website design styles</Link>.
      </p>
    </ArticleLayout>
  );
}
