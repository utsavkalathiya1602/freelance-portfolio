import type { Metadata } from "next";
import Link from "next/link";
import { pageMetadata } from "@/lib/metadata";
import { getBlogPost } from "@/data/blog";
import { ArticleLayout } from "@/components/blog/ArticleLayout";
import { ArticleToC } from "@/components/blog/ArticleToC";
import { ArticleFAQ } from "@/components/blog/ArticleFAQ";
import { ComparisonTable } from "@/components/blog/ArticleWidgets";
import { ArticleChecklist } from "@/components/blog/ArticleChecklist";

const slug = "how-long-to-build-website-or-app";
const post = getBlogPost(slug)!;

export const metadata: Metadata = pageMetadata({
  title: post.title,
  description: post.description,
  path: `/blog/${slug}`,
  article: post,
  keywords: [
    "how long does it take to build a website",
    "how long does it take to build an app",
    "website development timeline",
    "app development timeline",
    "how long to build a Shopify store",
    "website project schedule",
  ],
});

const rows = [
  { label: "Landing page", a: "1–2 weeks", b: "Final offer, text and photos" },
  { label: "Business website, about 5 pages", a: "2–3 weeks", b: "Text for each page" },
  { label: "Shopify store", a: "2–3 weeks", b: "Product photos and prices" },
  { label: "Web app, about 8 screens", a: "6–9 weeks", b: "Decisions on features and user roles" },
  { label: "Mobile app, about 8 screens", a: "6–9 weeks", b: "Features, store accounts and testers" },
];

const checklist = [
  { id: "item-1", label: "One clear goal for the project" },
  { id: "item-2", label: "A list of pages or screens" },
  { id: "item-3", label: "Must-have features separated from nice-to-have ones" },
  { id: "item-4", label: "Logo, brand colours and photos collected" },
  { id: "item-5", label: "Text for the main pages, even as rough notes" },
  { id: "item-6", label: "Two or three websites or apps you like, with reasons" },
  { id: "item-7", label: "Domain, hosting and store account logins ready" },
  { id: "item-8", label: "One person who gives final approval" },
  { id: "item-9", label: "A launch date with at least one spare week" },
];

const faqs = [
  {
    question: "How long does a 5-page website take?",
    answer:
      "I usually plan 2–3 weeks for a 5-page business website once the scope is agreed. It can be quicker when the text and photos are ready on day one, and slower when content arrives late or approvals take several days.",
  },
  {
    question: "Can a website be built in one day?",
    answer:
      "A simple page from a template or AI builder can go online in a day. A business website usually needs longer, because the message, content, mobile layout, forms, SEO basics and testing all take thought.",
  },
  {
    question: "How long does it take to build a mobile app?",
    answer:
      "I usually plan 6–9 weeks for a simple app of about 8 screens, plus time for store review. Apps with payments, chat, several user roles or a large admin panel take longer.",
  },
  {
    question: "Why do website projects get delayed?",
    answer:
      "The usual reasons are missing text and photos, slow feedback, several people approving, and new features added after work has started. Agreeing the scope in writing prevents most of this.",
  },
];

export default function Article() {
  return (
    <ArticleLayout
      post={post}
      cta={{
        heading: "Have a launch date in mind?",
        text: "Tell me what you need and when you need it. I'll tell you honestly whether the date works, and what to launch first if it doesn't.",
        whatsappMessage: "Hi Utsav, I'd like to know how long my project would take. Here is what I need: ",
      }}
    >
      <h2>Quick answer</h2>
      <p>
        A landing page usually takes <strong>1–2 weeks</strong>, a small business website or Shopify store{" "}
        <strong>2–3 weeks</strong>, and a simple web or mobile app <strong>6–9 weeks</strong>. The build is only part of it.
        Content, feedback and decisions often decide the real launch date.
      </p>

      <ArticleToC
        items={[
          { id: "timelines", label: "Typical timelines" },
          { id: "stages", label: "Where the time goes" },
          { id: "delays", label: "What causes delays" },
          { id: "store-review", label: "Extra time for app stores" },
          { id: "faster", label: "How to launch sooner" },
          { id: "warning", label: "When a fast promise is a bad sign" },
          { id: "checklist", label: "Ready-to-start checklist" },
          { id: "faq", label: "Frequently asked questions" },
        ]}
      />

      <h2 id="timelines">Typical timelines</h2>
      <ComparisonTable
        colA="Usual time"
        colB="What it waits for most"
        rows={rows}
        note="These are my own planning estimates for small projects, counted from the day the scope is agreed. Larger teams and larger projects will differ."
      />
      <p>
        Extra pages and features add time. You can try different options in the{" "}
        <Link href="/website-cost-calculator">website and app cost calculator</Link>, which shows a time estimate as well as a
        price range.
      </p>

      <h2 id="stages">Where the time goes</h2>
      <ol>
        <li><strong>Planning:</strong> goals, page list and features. A clear brief makes everything after it faster.</li>
        <li><strong>Design:</strong> layout for the key pages, first on mobile, then on desktop.</li>
        <li><strong>Build:</strong> turning the design into a working website or app.</li>
        <li><strong>Content:</strong> adding final text, photos, products and prices.</li>
        <li><strong>Testing:</strong> forms, payments, phones, browsers and speed.</li>
        <li><strong>Launch:</strong> domain, analytics, Google Search Console and final checks.</li>
      </ol>
      <p>
        Some stages overlap. For example, you can write the text while the design is being made, which is one of the easiest
        ways to save a week.
      </p>

      <h2 id="delays">What causes delays</h2>
      <ul>
        <li><strong>Late content.</strong> A finished design with no text or photos can’t go live.</li>
        <li><strong>Slow feedback.</strong> If each of four review rounds waits five days, that is 20 days of waiting.</li>
        <li><strong>Too many approvers.</strong> Different opinions arrive at different times and undo each other.</li>
        <li><strong>New features mid-way.</strong> A “small” addition such as customer login can touch many screens.</li>
        <li><strong>Outside accounts.</strong> Payment gateways, WhatsApp API and app stores have their own checks.</li>
      </ul>

      <h2 id="store-review">Extra time for app stores</h2>
      <p>
        A finished app still needs approval. Apple says it reviews <strong>90% of submissions in less than 48 hours</strong>.
        Google Play says some reviews can take <strong>up to seven days, or longer in exceptional cases</strong>.
      </p>
      <p>
        There is one more step many people don’t expect. Personal Google Play accounts created after 13 November 2023 must run
        a closed test with <strong>at least 12 testers for 14 days in a row</strong> before they can apply to publish. If that
        applies to you, start the test early. See{" "}
        <Link href="/blog/publish-app-google-play-app-store">how to publish an app on Google Play and the App Store</Link>.
      </p>

      <h2 id="faster">How to launch sooner</h2>
      <ul>
        <li><strong>Launch a smaller first version.</strong> Five strong pages now beat fifteen pages in three months.</li>
        <li><strong>Prepare content first.</strong> Rough notes are enough. A developer can help you shape them.</li>
        <li><strong>Collect feedback in one list</strong> and send it on an agreed day.</li>
        <li><strong>Use a proven layout.</strong> Fully custom design takes longer and isn’t always needed.</li>
        <li><strong>Move extra ideas to phase two.</strong> Keep a list, so nothing is lost.</li>
      </ul>
      <p>
        For apps, the same idea is called an MVP. Here is <Link href="/blog/how-to-build-mvp-app">how to build an MVP app</Link>{" "}
        without paying for features nobody uses.
      </p>

      <h2 id="warning">When a fast promise is a bad sign</h2>
      <p>
        Be careful if someone promises a full online store or app in a few days without asking questions. Ask what is included,
        who writes the content, how many revisions you get and how it will be tested. This list of{" "}
        <Link href="/blog/questions-to-ask-web-developer">questions to ask a web developer</Link> will help.
      </p>

      <h2 id="checklist">Ready-to-start checklist</h2>
      <ArticleChecklist title="Am I ready to start?" items={checklist} />

      <ArticleFAQ faqs={faqs} />

      <p>
        Sources:{" "}
        <a href="https://developer.apple.com/distribute/app-review/" target="_blank" rel="noopener noreferrer">Apple App Review</a>,{" "}
        <a href="https://support.google.com/googleplay/android-developer/answer/9859751" target="_blank" rel="noopener noreferrer">Google Play review times</a>{" "}
        and{" "}
        <a href="https://support.google.com/googleplay/android-developer/answer/14151465" target="_blank" rel="noopener noreferrer">Google Play testing requirements</a>,
        checked on 25 December 2026.
      </p>
    </ArticleLayout>
  );
}
