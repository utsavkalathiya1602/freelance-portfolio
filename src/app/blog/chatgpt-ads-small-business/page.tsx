import type { Metadata } from "next";
import Link from "next/link";
import { pageMetadata } from "@/lib/metadata";
import { getBlogPost } from "@/data/blog";
import { ArticleLayout } from "@/components/blog/ArticleLayout";
import { ArticleToC } from "@/components/blog/ArticleToC";
import { ArticleFAQ } from "@/components/blog/ArticleFAQ";
import { ComparisonTable } from "@/components/blog/ArticleWidgets";
import { whatsappMessages } from "@/lib/whatsapp";

const slug = "chatgpt-ads-small-business";
const post = getBlogPost(slug)!;

export const metadata: Metadata = pageMetadata({
  title: post.title,
  description: post.description,
  path: `/blog/${slug}`,
  article: post,
  keywords: [
    "ChatGPT ads",
    "ChatGPT ads for small business",
    "how to advertise on ChatGPT",
    "ChatGPT Ads Manager",
    "ChatGPT ads India",
    "ChatGPT ads cost per click",
    "ChatGPT ads vs Google Ads",
  ],
});

const compareRows = [
  { label: "Where ads show", a: "Below a ChatGPT answer, labelled", b: "Search results, Maps, YouTube and partner sites" },
  { label: "Intent", a: "People asking questions and planning", b: "People searching for a product or service now" },
  { label: "Targeting maturity", a: "New; tools still being added", b: "Very mature, with years of data" },
  { label: "Measurement", a: "Basic reporting, conversions available", b: "Detailed conversion tracking and attribution" },
  { label: "Local business fit", a: "Unproven", b: "Strong: local search, calls, map listings" },
  { label: "Best use today", a: "A small, tracked test", b: "Core lead generation" },
];

const faqs = [
  {
    question: "Who sees ads in ChatGPT?",
    answer:
      "According to OpenAI, ads may appear for users on the Free and Go plans. Plus, Pro, Business, Enterprise and Edu plans don't have ads, accounts identified as under 18 don't see ads, and Temporary Chats show no ads.",
  },
  {
    question: "Do ads change ChatGPT's answers?",
    answer:
      "OpenAI says no: ads run on separate systems from the chat model and do not influence ChatGPT's answers. Ads are labelled and shown separately, below the response.",
  },
  {
    question: "Can businesses in India advertise on ChatGPT?",
    answer:
      "OpenAI's Ads Manager availability page lists India as available for self-serve advertising, and the advertising entity must be based in a listed country. Which countries' users see the ads is a separate question; OpenAI says ads roll out to eligible users in select regions, so check before planning a campaign aimed at Indian users.",
  },
  {
    question: "How much do ChatGPT ads cost?",
    answer:
      "Ads are bought in an auction, billed on impressions or valid clicks. For manual cost-per-click bids, OpenAI's help centre suggests starting with a maximum bid of US$3 to US$5 per click. Your actual cost depends on competition and your campaign settings.",
  },
  {
    question: "Are there industries that can't advertise on ChatGPT?",
    answer:
      "OpenAI does not currently allow political ads, and ads aren't shown near sensitive topics such as personal health, mental health or politics. Some health and financial services advertisers may qualify under strict criteria. Check OpenAI's ad policies for your category.",
  },
];

export default function Article() {
  return (
    <ArticleLayout
      post={post}
      cta={{
        heading: "Want a second opinion on where to advertise?",
        text: "I run Google Ads and Meta Ads for small businesses. Tell me what you sell and your budget, and I’ll tell you honestly where your money is most likely to bring enquiries.",
        whatsappMessage: whatsappMessages.digitalMarketing,
      }}
    >
      <h2>Quick answer</h2>
      <p>
        ChatGPT now shows <strong>labelled ads below its answers</strong> to users on the Free and Go plans.
        Businesses can buy them through OpenAI’s <strong>self-serve Ads Manager</strong>, which OpenAI lists as
        available to advertisers in many countries, <strong>including India</strong>. It’s promising but new. For most
        small businesses, <strong>Google Ads and Meta Ads should stay the core</strong>, and ChatGPT ads are worth a
        small, carefully tracked test if your customers research purchases in ChatGPT.
      </p>

      <ArticleToC
        items={[
          { id: "how-it-works", label: "How ChatGPT ads work" },
          { id: "timeline", label: "How we got here" },
          { id: "cost", label: "What they cost" },
          { id: "vs-google", label: "ChatGPT ads vs Google Ads" },
          { id: "should-you", label: "Should your business try them?" },
          { id: "test", label: "How to run a sensible first test" },
          { id: "faq", label: "Frequently asked questions" },
        ]}
      />

      <p>
        The facts below come from OpenAI’s own help centre and announcements as of December 2026. This is a fast-moving
        product, so check OpenAI’s current pages before you spend.
      </p>

      <h2 id="how-it-works">How ChatGPT ads work</h2>
      <ul>
        <li>
          <strong>Placement:</strong> ads appear below a ChatGPT response, clearly labelled and separate from the
          answer. They show the advertiser’s name, a headline, text, images and a link.
        </li>
        <li>
          <strong>Who sees them:</strong> users on the Free and Go plans. Paid plans such as Plus and Pro don’t have
          ads, and neither do accounts identified as under 18 or Temporary Chats.
        </li>
        <li>
          <strong>Answers aren’t for sale:</strong> OpenAI says ads run on separate systems and don’t influence what
          ChatGPT answers.
        </li>
        <li>
          <strong>Privacy:</strong> advertisers get aggregated results such as views and clicks, not users’ chats or
          personal details.
        </li>
        <li>
          <strong>Sensitive topics:</strong> ads aren’t shown near conversations about personal health, mental health
          or politics, and political ads aren’t allowed.
        </li>
      </ul>

      <h2 id="timeline">How we got here</h2>
      <ul>
        <li>
          <strong>January 2026:</strong> OpenAI announced its approach to advertising and plans to test ads with Free
          and Go users in the US.
        </li>
        <li>
          <strong>9 February 2026:</strong> ad testing started in the United States.
        </li>
        <li>
          <strong>February to April 2026:</strong> a focused pilot with selected advertisers, followed by self-serve
          onboarding through Ads Manager (beta).
        </li>
        <li>
          <strong>30 October 2026:</strong> “creative enhancements” switched on by default for self-serve campaigns.
        </li>
        <li>
          <strong>November 2026:</strong> Target CPA and Target CPC bidding became available.
        </li>
      </ul>

      <h2 id="cost">What they cost</h2>
      <p>
        ChatGPT ads are sold in an <strong>auction</strong> and billed on impressions or valid clicks. You can optimise
        for views, clicks or conversions. For manual cost-per-click bids, OpenAI suggests starting at a maximum of{" "}
        <strong>US$3 to US$5 per click</strong>. That’s higher than many Indian Google Ads clicks, so the leads need to
        be worth it.
      </p>
      <p>
        <strong>Watch the default settings.</strong> Since 30 October 2026, creative enhancements are on by default.
        They can rewrite your headlines and descriptions, resize images, translate text and even change the destination
        URL, and you can’t preview each variation. If your claims or pricing must be exact, turn this off in Ads
        Manager settings.
      </p>

      <h2 id="vs-google">ChatGPT ads vs Google Ads</h2>
      <ComparisonTable colA="ChatGPT ads" colB="Google Ads" rows={compareRows} />
      <p>
        If you’re choosing between established channels, see{" "}
        <Link href="/blog/google-ads-vs-meta-ads-local-business">Google Ads vs Meta Ads for local businesses</Link>.
      </p>

      <h2 id="should-you">Should your business try them?</h2>
      <h3>Worth a test if:</h3>
      <ul>
        <li>Your customers research before buying: software, courses, travel, B2B services, considered purchases.</li>
        <li>You already have Google or Meta ads working, with conversion tracking in place.</li>
        <li>You can spare a small test budget you’re prepared to lose while learning.</li>
      </ul>
      <h3>Probably wait if:</h3>
      <ul>
        <li>You’re a local service business that gets enquiries from “near me” searches and Maps.</li>
        <li>You don’t yet track which ads bring enquiries.</li>
        <li>Your budget is small and every rupee needs to produce leads now.</li>
        <li>You’re in health, finance or another restricted category.</li>
      </ul>

      <h2 id="test">How to run a sensible first test</h2>
      <ol>
        <li>Set up conversion tracking on your website before you start.</li>
        <li>Send traffic to a focused landing page, not your homepage.</li>
        <li>Decide on creative enhancements deliberately, don’t just accept the default.</li>
        <li>Set a fixed test budget and a time limit, for example four weeks.</li>
        <li>Compare cost per enquiry with your Google and Meta campaigns, not just clicks.</li>
      </ol>
      <p>
        A good landing page matters on every channel: see{" "}
        <Link href="/blog/landing-page-vs-website">landing page vs website</Link>.
      </p>

      <ArticleFAQ faqs={faqs} />

      <p>
        Want your ad budget spent where it works? See the{" "}
        <Link href="/services/digital-marketing">Digital Marketing service</Link>.
      </p>
    </ArticleLayout>
  );
}
