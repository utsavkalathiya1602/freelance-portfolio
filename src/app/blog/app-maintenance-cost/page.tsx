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

const slug = "app-maintenance-cost";
const post = getBlogPost(slug)!;

export const metadata: Metadata = pageMetadata({
  title: post.title,
  description: post.description,
  path: `/blog/${slug}`,
  article: post,
  keywords: [
    "app maintenance cost",
    "mobile app maintenance cost in India",
    "cost of running an app",
    "app maintenance services",
    "app update cost",
    "how much does it cost to maintain an app",
  ],
});

const costs = [
  { label: "Apple Developer Program", a: "US$99 a year", b: "Your iOS app is removed from sale if it lapses" },
  { label: "Google Play developer account", a: "US$25, once", b: "No yearly fee" },
  { label: "Server and database", a: "Free tier to a few thousand rupees a month for a small app", b: "Grows with users, images and video" },
  { label: "Messages (SMS, WhatsApp)", a: "Charged per message", b: "Login codes by SMS add up quickly" },
  { label: "Third-party services", a: "Often free at low volume", b: "Maps, email, search and AI are billed by use" },
  { label: "Developer time", a: "Monthly plan or hourly", b: "Usually the largest cost" },
];

const checklist = [
  { id: "crash", label: "Check crash reports and fix the most common one", detail: "Weekly" },
  { id: "reviews", label: "Read and answer store reviews", detail: "Weekly" },
  { id: "backup", label: "Confirm database backups exist and can be restored", detail: "Monthly" },
  { id: "bills", label: "Check server and message bills for surprises", detail: "Monthly" },
  { id: "deps", label: "Update libraries and apply security fixes", detail: "Every 1–3 months" },
  { id: "os", label: "Test on the new Android and iOS versions", detail: "Yearly, before they are released widely" },
  { id: "target", label: "Meet the new store requirements before the deadline", detail: "Yearly" },
  { id: "renew", label: "Renew the Apple membership, domain and certificates", detail: "Yearly" },
];

const faqs = [
  {
    question: "How much does it cost to maintain an app per year?",
    answer:
      "A common rule of thumb is 15% to 20% of the original build cost per year for updates and fixes, plus hosting and store fees. It is only a rough guide: a simple app with few users can cost less, and an app that adds features every month costs more.",
  },
  {
    question: "What happens if I don't maintain my app?",
    answer:
      "It may work for a while, but new phone versions, changed APIs and new store rules gradually break it. Google Play can also stop showing an app to new users on newer Android versions if it doesn't meet the current target requirement.",
  },
  {
    question: "Do I have to pay Apple and Google every year?",
    answer:
      "Apple charges US$99 a year to keep an app on the App Store. Google Play charges a one-time US$25 registration fee.",
  },
  {
    question: "Is maintaining a React Native app cheaper?",
    answer:
      "It can be, because Android and iOS share most of the code, so many fixes are made once. You still need to test on both platforms and keep React Native itself up to date.",
  },
];

export default function Article() {
  return (
    <ArticleLayout
      post={post}
      cta={{
        heading: "Need someone to look after your app?",
        text: "Tell me what your app does, what it’s built with and what’s going wrong. I’ll reply with what needs doing first.",
        whatsappMessage: whatsappMessages.appDevelopment,
      }}
    >
      <h2>Quick answer</h2>
      <p>
        A common rule of thumb is to budget <strong>15–20% of the build cost per year</strong> for app maintenance, plus
        hosting and store fees. For an app that cost ₹2,00,000 to build, that is about{" "}
        <strong>₹30,000–40,000 a year</strong> for updates and fixes. Fixed fees are small:{" "}
        <strong>US$99 a year for Apple</strong> and a <strong>one-time US$25 for Google Play</strong>. New features are
        extra.
      </p>

      <ArticleToC
        items={[
          { id: "why", label: "Why apps need maintenance" },
          { id: "costs", label: "What you pay for" },
          { id: "types", label: "Maintenance vs new features" },
          { id: "plans", label: "Monthly plan or pay per fix?" },
          { id: "save", label: "How to keep costs down" },
          { id: "checklist", label: "Maintenance checklist" },
          { id: "faq", label: "Frequently asked questions" },
        ]}
      />

      <h2 id="why">Why apps need maintenance</h2>
      <p>
        An app depends on things you don’t control. Android and iOS release a major version every year. Payment and map
        providers change their APIs. Libraries get security fixes. The stores also raise their rules: Google Play requires
        apps and updates to target a recent Android version, and Apple requires new uploads to be built with a recent
        version of its tools.
      </p>

      <h2 id="costs">What you pay for</h2>
      <ComparisonTable
        colA="Typical cost"
        colB="Good to know"
        rows={costs}
        note="Store fees are set by Apple and Google in US dollars, and local taxes may apply. Check their current pages before budgeting."
      />

      <h2 id="types">Maintenance vs new features</h2>
      <ul>
        <li>
          <strong>Corrective:</strong> fixing bugs and crashes.
        </li>
        <li>
          <strong>Adaptive:</strong> keeping up with new phones, OS versions and store rules.
        </li>
        <li>
          <strong>Preventive:</strong> updates, backups and security checks, so problems don’t happen.
        </li>
        <li>
          <strong>New features:</strong> not maintenance. Quote these separately, or the maintenance budget disappears
          into them.
        </li>
      </ul>

      <h2 id="plans">Monthly plan or pay per fix?</h2>
      <p>
        <strong>Pay per fix</strong> suits a simple app with few users, as long as someone still checks it a few times a
        year. A <strong>monthly plan</strong> suits an app your business depends on, because it buys a response time and
        regular updates. Whichever you choose, get in writing what is included, how quickly urgent problems are handled,
        and what counts as a new feature. The trade-offs are similar to{" "}
        <Link href="/blog/fixed-price-vs-hourly-web-development">fixed price vs hourly</Link>.
      </p>

      <h2 id="save">How to keep costs down</h2>
      <ul>
        <li>Launch with fewer features. Every feature has to be tested and updated for years.</li>
        <li>Use one codebase for Android and iOS.</li>
        <li>Update little and often. Skipping two years of updates turns a small job into a rebuild.</li>
        <li>Set spending alerts on hosting, SMS and maps.</li>
        <li>Add crash reporting from day one, so fixes don’t start with guesswork.</li>
        <li>Keep the code, documentation and accounts in your own name, so you can change developer.</li>
      </ul>
      <p>
        Planning a new app? Start with <Link href="/blog/how-to-build-mvp-app">how to build an MVP app</Link>.
      </p>

      <h2 id="checklist">Maintenance checklist</h2>
      <ArticleChecklist title="App maintenance routine" items={checklist} />

      <ArticleFAQ faqs={faqs} />

      <p>
        For the build itself, see <Link href="/blog/app-development-cost-india-2026">app development cost in India</Link>.
        Have a website too? Read <Link href="/blog/website-maintenance-cost-india">website maintenance cost</Link>.
      </p>
    </ArticleLayout>
  );
}
