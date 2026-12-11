import type { Metadata } from "next";
import Link from "next/link";
import { pageMetadata } from "@/lib/metadata";
import { getBlogPost } from "@/data/blog";
import { ArticleLayout } from "@/components/blog/ArticleLayout";
import { ArticleToC } from "@/components/blog/ArticleToC";
import { ArticleFAQ } from "@/components/blog/ArticleFAQ";
import { ComparisonTable } from "@/components/blog/ArticleWidgets";
import { whatsappMessages } from "@/lib/whatsapp";

const slug = "ai-overviews-website-traffic";
const post = getBlogPost(slug)!;

export const metadata: Metadata = pageMetadata({
  title: post.title,
  description: post.description,
  path: `/blog/${slug}`,
  article: post,
  keywords: [
    "AI Overviews website traffic drop",
    "Google AI Mode traffic small business",
    "Search Console generative AI report",
    "AI Overviews impressions Search Console",
    "impressions up clicks down Search Console",
    "how to get cited in AI Overviews",
    "AI Overviews small business",
  ],
});

const exposureRows = [
  { label: "General “what is” explainers", a: "High", b: "AI answers often satisfy the question without a click" },
  { label: "How-to and comparison articles", a: "Medium to high", b: "Clicks go to sources that add depth, tools or examples" },
  { label: "Service and pricing pages", a: "Lower", b: "People still click to contact or compare providers" },
  { label: "Local searches (“near me”)", a: "Lower", b: "The map pack and Business Profile still lead" },
  { label: "Brand searches (your name)", a: "Low", b: "People are looking for you specifically" },
];

const faqs = [
  {
    question: "How do I see AI Overviews traffic in Search Console?",
    answer:
      "Google launched generative AI performance reports in Search Console on 3 June 2026 and rolled them out to all websites by 31 August 2026. They show how often your pages appeared in AI Overviews and AI Mode (combined) and in Discover's AI features, by page, country, device and date.",
  },
  {
    question: "Are AI impressions extra, on top of my normal impressions?",
    answer:
      "No. Google says the generative AI data is also included in the overall Performance report. Don't add the two together; the AI report is a separate view of part of the same total.",
  },
  {
    question: "Why are my impressions up but clicks down?",
    answer:
      "A common reason is that your pages appear in or alongside AI answers, which counts as an impression, but searchers get what they need without clicking. Check which queries are informational, and whether those pages give a reason to click, such as a tool, a checklist, pricing or a way to contact you.",
  },
  {
    question: "Should I block Google's AI features from using my site?",
    answer:
      "For most small businesses, no. Opting out also removes your site from those features, so you lose the visibility and the clicks they do send. It's usually better to make your pages the best source to cite.",
  },
  {
    question: "How do I get my website cited in AI Overviews?",
    answer:
      "There's no special markup that guarantees it. Pages that answer a question directly near the top, are well structured with clear headings, show real experience, and are indexed and fast are the kind of pages AI features draw on. The same work also helps classic rankings.",
  },
];

export default function Article() {
  return (
    <ArticleLayout
      post={post}
      cta={{
        heading: "Want to know what’s happening to your traffic?",
        text: "Send me your website and I’ll go through your Search Console data with you: which pages are losing clicks, which appear in AI answers, and what to change.",
        whatsappMessage: whatsappMessages.digitalMarketing,
      }}
    >
      <h2>Quick answer</h2>
      <p>
        AI Overviews and AI Mode do take some clicks, mostly from <strong>general informational searches</strong>.{" "}
        <strong>Service pages, pricing pages and local searches</strong> are much less affected. To see the impact,
        open the <strong>generative AI report in Search Console</strong>, which shows how often your pages appear in
        AI features. Then make your important pages the best answer to cite, and give visitors a clear reason to
        click through.
      </p>

      <ArticleToC
        items={[
          { id: "whats-changing", label: "What’s changing in Google Search" },
          { id: "who-is-affected", label: "Which pages lose the most clicks" },
          { id: "check", label: "How to check your own traffic" },
          { id: "what-to-do", label: "What to do about it" },
          { id: "dont", label: "What not to do" },
          { id: "faq", label: "Frequently asked questions" },
        ]}
      />

      <h2 id="whats-changing">What’s changing in Google Search</h2>
      <p>
        Google now answers many searches with an <strong>AI Overview</strong> at the top of the results, and{" "}
        <strong>AI Mode</strong> lets people ask follow-up questions in a chat-like view. Both show links to source
        websites, but people often read the answer and stop there.
      </p>
      <p>
        For small businesses, this matters less than the headlines suggest, as long as your traffic comes from people
        who want to <em>hire</em> or <em>buy</em>, not just learn.
      </p>

      <h2 id="who-is-affected">Which pages lose the most clicks</h2>
      <ComparisonTable colA="Exposure to AI answers" colB="Why" rows={exposureRows} note="A general pattern, not a rule. Check your own Search Console data by page." />

      <h2 id="check">How to check your own traffic</h2>
      <h3>1. Open the generative AI report</h3>
      <p>
        Google added generative AI performance reports to Search Console on 3 June 2026, and they were available to
        all websites worldwide by 31 August 2026. They show how often your URLs appeared in AI Overviews and AI Mode
        (counted together), by page, country, device and date.
      </p>
      <h3>2. Don’t double-count</h3>
      <p>
        These impressions are already included in your main Performance report. The AI report is a separate view of
        part of the same total, not extra traffic.
      </p>
      <h3>3. Compare clicks and impressions by page</h3>
      <p>
        In the main Performance report, look for pages where impressions are steady or rising but clicks are falling.
        Those are usually informational pages being answered by AI. Pages where both are falling may have a ranking
        problem instead. Google’s{" "}
        <Link href="/blog/google-december-2026-core-update">December 2026 core update</Link> could also move rankings.
      </p>
      <h3>4. Look at the queries</h3>
      <p>
        “What is”, “how to” and definition-style queries are the most affected. “Near me”, “price”, “hire” and your
        brand name should hold up much better.
      </p>

      <h2 id="what-to-do">What to do about it</h2>
      <ul>
        <li>
          <strong>Put the answer first.</strong> Start important pages with a short, direct answer, then the detail.
          This is the format AI features tend to draw on.
        </li>
        <li>
          <strong>Give people a reason to click.</strong> Calculators, checklists, real prices, project photos,
          downloadable templates, or a quick way to contact you. An AI summary can’t replace those.
        </li>
        <li>
          <strong>Show real experience.</strong> Your own examples, results and local knowledge make your page worth
          citing over generic content.
        </li>
        <li>
          <strong>Strengthen service and local pages.</strong> They’re the least exposed and closest to enquiries.
          Keep your <Link href="/blog/google-business-profile-guide-india">Google Business Profile</Link> complete.
        </li>
        <li>
          <strong>Track enquiries, not just traffic.</strong> Fewer but better visitors can still mean more leads. See{" "}
          <Link href="/blog/track-website-and-ad-enquiries">how to track enquiries</Link>.
        </li>
      </ul>
      <p>
        For a deeper guide to being visible in AI answers, read{" "}
        <Link href="/blog/website-ai-search-engine-visibility">how to make your website visible in AI search</Link>.
      </p>

      <h2 id="dont">What not to do</h2>
      <ul>
        <li>Don’t block Google’s AI features in a panic: you also lose the visibility they give.</li>
        <li>Don’t mass-produce AI-written articles to make up the traffic. That’s the content most at risk.</li>
        <li>Don’t judge one week of data. Compare like-for-like periods.</li>
      </ul>

      <ArticleFAQ faqs={faqs} />

      <p>
        Want help with this? See the <Link href="/services/digital-marketing">Digital Marketing service</Link> for SEO
        and AI search work.
      </p>
    </ArticleLayout>
  );
}
