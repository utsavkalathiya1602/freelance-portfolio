import type { Metadata } from "next";
import Link from "next/link";
import { pageMetadata } from "@/lib/metadata";
import { getBlogPost } from "@/data/blog";
import { ArticleLayout } from "@/components/blog/ArticleLayout";
import { ArticleToC } from "@/components/blog/ArticleToC";
import { ArticleFAQ } from "@/components/blog/ArticleFAQ";
import { ArticleChecklist } from "@/components/blog/ArticleChecklist";
import { whatsappMessages } from "@/lib/whatsapp";

const slug = "digital-marketing-trends-2027";
const post = getBlogPost(slug)!;

export const metadata: Metadata = pageMetadata({
  title: post.title,
  description: post.description,
  path: `/blog/${slug}`,
  article: post,
  keywords: [
    "digital marketing trends 2027",
    "digital marketing trends 2027 small business",
    "marketing trends 2027 India",
    "SEO trends 2027",
    "social media marketing trends 2027",
    "AI marketing trends 2027",
    "marketing plan 2027 small business",
  ],
});

const planItems = [
  { id: "gsc", label: "Check the generative AI report in Search Console", detail: "See which pages appear in AI Overviews and AI Mode." },
  { id: "answers", label: "Rewrite your top 5 pages answer-first", detail: "A direct answer at the top, then detail and proof." },
  { id: "gbp", label: "Refresh your Google Business Profile", detail: "Services, photos, posts, messaging and reviews." },
  { id: "tracking", label: "Set up conversion tracking", detail: "Calls, forms and WhatsApp clicks from website and ads." },
  { id: "video", label: "Plan one short video a week", detail: "Real work, real people, filmed on a phone is fine." },
  { id: "list", label: "Start or clean up a customer list", detail: "WhatsApp broadcast or email, with permission." },
  { id: "budget", label: "Decide your 2027 ad budget per channel", detail: "Keep most on what works; a small slice to test new channels." },
];

const faqs = [
  {
    question: "What is the biggest digital marketing trend for 2027?",
    answer:
      "Search is shifting towards AI answers. Google's AI Overviews and AI Mode, and assistants like ChatGPT, increasingly answer questions directly. Businesses that structure pages to answer questions clearly and show real expertise are better placed to be cited and still win clicks.",
  },
  {
    question: "Is SEO still worth it in 2027?",
    answer:
      "Yes, but the goal is broader than ranking blue links. Good SEO now means being the source Google and AI assistants trust: clear answers, real experience, technically sound pages and a strong Google Business Profile. Service and local pages, which lead to enquiries, remain very valuable.",
  },
  {
    question: "Should small businesses use AI for marketing in 2027?",
    answer:
      "Use it for drafts, ideas, ad variations and analysis, and keep a human check on everything published. Generic AI-written content is easy to spot and is the kind most at risk from Google's core updates. Your own examples, photos and opinions are what make content work.",
  },
  {
    question: "Which ad platform is best for small businesses in 2027?",
    answer:
      "For most local and service businesses, Google Ads still captures people actively searching, while Meta Ads on Facebook and Instagram build demand with visual ads. Newer options such as ChatGPT ads are worth a small, tracked test once the core channels are working.",
  },
];

export default function Article() {
  return (
    <ArticleLayout
      post={post}
      cta={{
        heading: "Planning your marketing for 2027?",
        text: "Tell me about your business and what’s working now. I’ll suggest where to focus your time and budget in 2027, across SEO, Google Ads and Meta Ads.",
        whatsappMessage: whatsappMessages.digitalMarketing,
      }}
    >
      <h2>Quick answer</h2>
      <p>
        The digital marketing trends that matter most for small businesses in 2027 are:{" "}
        <strong>AI answers changing search</strong>, <strong>more automated ad platforms</strong>,{" "}
        <strong>new ad channels inside AI assistants</strong>, <strong>first-party data and better tracking</strong>,{" "}
        <strong>short real-person video</strong>, and <strong>trust as a ranking and buying factor</strong>. You don’t
        need to chase all of them. Get your website, Google Business Profile and tracking right, then add one new
        channel at a time.
      </p>

      <ArticleToC
        items={[
          { id: "ai-search", label: "1. Search becomes answers" },
          { id: "automation", label: "2. Ad platforms automate more" },
          { id: "ai-ads", label: "3. Ads arrive inside AI assistants" },
          { id: "data", label: "4. First-party data and tracking" },
          { id: "video", label: "5. Short, real video" },
          { id: "trust", label: "6. Trust beats volume" },
          { id: "local", label: "7. Local search keeps growing in value" },
          { id: "plan", label: "Your 2027 action plan" },
          { id: "faq", label: "Frequently asked questions" },
        ]}
      />

      <p>
        Most “trend” lists are written for big brands. This one is for small businesses with limited time and budget,
        based on changes that already happened in 2026 and are shaping 2027.
      </p>

      <h2 id="ai-search">1. Search becomes answers</h2>
      <p>
        Google’s AI Overviews and AI Mode now answer many questions at the top of the results, and Google added a
        generative AI report to Search Console in 2026 so site owners can see how often they appear in them. Google’s
        December 2026 core update also focuses on longer, more complex questions.
      </p>
      <p>
        <strong>What to do:</strong> start key pages with a clear answer, cover the real questions customers ask, and
        show first-hand experience. Read{" "}
        <Link href="/blog/ai-overviews-website-traffic">is AI Overviews taking your traffic?</Link> and{" "}
        <Link href="/blog/google-december-2026-core-update">the December 2026 core update</Link>.
      </p>

      <h2 id="automation">2. Ad platforms automate more</h2>
      <p>
        Google Ads and Meta Ads keep handing more decisions to their AI: targeting, bidding and even ad variations. That
        can work well, but only when the platform gets good signals about which clicks became customers.
      </p>
      <p>
        <strong>What to do:</strong> feed the algorithms good data (conversion tracking, quality lead signals), review
        automated ad text before it runs where you can, and judge campaigns by cost per enquiry, not clicks.
      </p>

      <h2 id="ai-ads">3. Ads arrive inside AI assistants</h2>
      <p>
        ChatGPT started showing labelled ads below answers in 2026, with a self-serve Ads Manager open to advertisers in
        many countries, including India. It’s a new channel with unproven results for small businesses.
      </p>
      <p>
        <strong>What to do:</strong> keep it as a small, tracked test, not a replacement for proven channels. See{" "}
        <Link href="/blog/chatgpt-ads-small-business">ChatGPT ads for small business</Link>.
      </p>

      <h2 id="data">4. First-party data and tracking</h2>
      <p>
        Privacy rules and browser changes make third-party tracking less reliable. Your own data (enquiries, customer
        lists, WhatsApp contacts who opted in) becomes more valuable for ads, follow-ups and repeat business.
      </p>
      <p>
        <strong>What to do:</strong> track calls, forms and WhatsApp clicks properly, and build a permission-based
        customer list. See{" "}
        <Link href="/blog/track-leads-google-ads-website-whatsapp">tracking leads from Google Ads, website and WhatsApp</Link>.
      </p>

      <h2 id="video">5. Short, real video</h2>
      <p>
        Reels, Shorts and short videos keep getting the most reach on social platforms, and ad formats around them keep
        expanding. Polished production matters less than showing real work and real people.
      </p>
      <p>
        <strong>What to do:</strong> film short clips of your work, process, team and customer results on a phone. One a
        week, consistently, beats an expensive video once a year.
      </p>

      <h2 id="trust">6. Trust beats volume</h2>
      <p>
        With AI making content cheap, the internet is full of similar articles and ads. Audiences, and Google, give more
        weight to signs of real expertise: named authors, real reviews, case studies, original photos and clear
        pricing. Platforms are also adding clearer labels for AI-generated ad content.
      </p>
      <p>
        <strong>What to do:</strong> publish fewer, better pages with your own examples, and collect genuine reviews.
      </p>

      <h2 id="local">7. Local search keeps growing in value</h2>
      <p>
        Local “near me” searches lead straight to calls and visits, and they’re less affected by AI answers than
        general questions. Your Google Business Profile is often your most-viewed page.
      </p>
      <p>
        <strong>What to do:</strong> keep your profile complete and active. See{" "}
        <Link href="/blog/google-business-profile-guide-india">the Google Business Profile guide</Link> and{" "}
        <Link href="/blog/local-seo-small-business-india-2026">local SEO for small businesses</Link>.
      </p>

      <h2 id="plan">Your 2027 action plan</h2>
      <ArticleChecklist title="Digital marketing checklist for January 2027" items={planItems} />

      <ArticleFAQ faqs={faqs} />

      <p>
        For the website side of 2027, read{" "}
        <Link href="/blog/website-trends-2027">website trends for 2027</Link>. Want help putting a plan together? See
        the <Link href="/services/digital-marketing">Digital Marketing service</Link>.
      </p>
    </ArticleLayout>
  );
}
