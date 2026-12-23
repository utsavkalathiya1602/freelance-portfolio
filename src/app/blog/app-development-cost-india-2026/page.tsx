import type { Metadata } from "next";
import Link from "next/link";
import { pageMetadata } from "@/lib/metadata";
import { getBlogPost } from "@/data/blog";
import { ArticleLayout } from "@/components/blog/ArticleLayout";
import { ArticleToC } from "@/components/blog/ArticleToC";
import { ArticleFAQ } from "@/components/blog/ArticleFAQ";
import { ComparisonTable } from "@/components/blog/ArticleWidgets";
import { whatsappMessages } from "@/lib/whatsapp";

const slug = "app-development-cost-india-2026";
const post = getBlogPost(slug)!;

export const metadata: Metadata = pageMetadata({
  title: post.title,
  description: post.description,
  path: `/blog/${slug}`,
  article: post,
  keywords: [
    "app development cost India 2026",
    "mobile app development cost India",
    "how much does an app cost in India",
    "Android app development cost India",
    "iOS app development cost India",
    "React Native app cost",
    "app development price for small business",
    "MVP app cost startup India",
  ],
});

const typeRows = [
  {
    label: "Simple app",
    a: "₹50,000 – ₹1,50,000",
    b: "A few screens, content or a catalogue, contact or enquiry, no user accounts",
  },
  {
    label: "Startup MVP",
    a: "₹1,00,000 – ₹4,00,000",
    b: "The smallest version that tests your idea with real users: one core flow, login, basic admin",
  },
  {
    label: "Business app with backend",
    a: "₹1,50,000 – ₹5,00,000",
    b: "User accounts, bookings or orders, notifications, an admin panel and an API",
  },
  {
    label: "Marketplace or multi-role app",
    a: "₹5,00,000 – ₹15,00,000+",
    b: "Separate customer, provider and admin experiences, payments, ratings, live status",
  },
];

const runningRows = [
  { label: "Google Play developer account", a: "US$25, once", b: "Paid by you, directly to Google" },
  { label: "Apple Developer Program", a: "US$99 a year", b: "Paid by you, directly to Apple; needed to stay on the App Store" },
  { label: "Backend hosting and database", a: "Free tier to a few thousand rupees a month", b: "Grows with users, images and traffic" },
  { label: "Third-party services", a: "Varies", b: "SMS / OTP, maps, payment gateway fees, email, crash reporting" },
  { label: "Maintenance and updates", a: "Often 15–20% of the build cost a year", b: "OS updates, store policy changes, bug fixes, small improvements" },
];

const faqs = [
  {
    question: "How much does it cost to make an app in India?",
    answer:
      "As a rough guide for 2026, a simple app with a few screens costs about ₹50,000 to ₹1,50,000, a business app with user accounts and a backend about ₹1,50,000 to ₹5,00,000, and a marketplace with several user roles ₹5,00,000 or more. These are illustrative ranges; the real price depends on the number of screens, the backend, integrations and who builds it.",
  },
  {
    question: "Is it cheaper to build one app for both Android and iPhone?",
    answer:
      "Usually, yes. With a cross-platform framework such as React Native, one codebase runs on both Android and iOS, so you pay for one build instead of two separate native apps. Some platform-specific work is still needed, but far less than building everything twice.",
  },
  {
    question: "What are the hidden costs of a mobile app?",
    answer:
      "The ones people forget are store accounts (US$25 once for Google Play, US$99 a year for Apple), backend hosting, SMS or OTP charges, payment gateway fees, and yearly maintenance to keep the app working with new Android and iOS versions and store policies.",
  },
  {
    question: "How can I reduce the cost of my app?",
    answer:
      "Start with an MVP: one core flow done well, instead of every feature at once. Use cross-platform development, reuse your website backend if you have one, use proven services for login, payments and notifications instead of custom builds, and write a clear brief so the quote is accurate.",
  },
  {
    question: "Should I choose the cheapest app development quote?",
    answer:
      "Not on price alone. Compare what each quote includes: number of screens, admin panel, backend, testing, store submission, source code ownership and support after launch. A low quote that leaves out the backend or store publishing often ends up costing more.",
  },
];

export default function Article() {
  return (
    <ArticleLayout
      post={post}
      cta={{
        heading: "Planning an app for your business?",
        text: "Tell me what the app should do and who will use it. I’ll suggest what to build first and send a written quote with a clear scope, so you know the cost before any work starts.",
        whatsappMessage: whatsappMessages.appDevelopment,
      }}
    >
      <h2>Quick answer</h2>
      <p>
        In India in 2026, a <strong>simple app</strong> usually costs around <strong>₹50,000 to ₹1,50,000</strong>,
        a <strong>business app with user accounts and a backend</strong> around{" "}
        <strong>₹1,50,000 to ₹5,00,000</strong>, and a <strong>marketplace with several user roles</strong>{" "}
        <strong>₹5,00,000 or more</strong>. Building one cross-platform app for Android and iPhone is usually much
        cheaper than two native apps. Budget separately for store fees, hosting and yearly maintenance.
      </p>

      <ArticleToC
        items={[
          { id: "cost-by-type", label: "App cost by type" },
          { id: "what-drives-cost", label: "What drives the price" },
          { id: "platform", label: "Android, iPhone or both?" },
          { id: "running-costs", label: "Costs after launch" },
          { id: "reduce-cost", label: "How to keep the cost down" },
          { id: "compare-quotes", label: "How to compare quotes" },
          { id: "faq", label: "Frequently asked questions" },
        ]}
      />

      <p>
        I build iOS and Android apps with React Native and Expo, and I’ve worked on apps that are live on Google
        Play. The ranges below are illustrative market figures, not a price list. They’re here so you can sense-check
        a quote and plan a realistic budget before you talk to any developer.
      </p>

      <h2 id="cost-by-type">App cost by type</h2>
      <p>
        The biggest factor is not the platform or the developer’s location. It’s how much the app has to do. These
        are typical ranges for freelancers and small studios in India:
      </p>
      <ComparisonTable
        colA="Typical cost (India, 2026)"
        colB="What it usually includes"
        rows={typeRows}
        note="Illustrative ranges for one cross-platform app (Android + iOS). Large agencies usually charge more. Always ask for a written scope with the screens and features listed."
      />

      <h2 id="what-drives-cost">What drives the price</h2>
      <h3>Number of screens and flows</h3>
      <p>
        Every screen needs design, building and testing. A sign-up, booking and payment flow is several screens with
        error states, loading states and edge cases, not one. Listing the screens you need is the quickest way to get an
        accurate quote.
      </p>
      <h3>User accounts and a backend</h3>
      <p>
        As soon as users log in, save data or see each other’s content, the app needs a backend: a server, a database,
        an API and usually an admin panel so you can manage it. This is often half the work, and it’s the part cheap
        quotes quietly leave out.
      </p>
      <h3>User roles</h3>
      <p>
        A clinic app with patients, doctors and a front desk is effectively three apps sharing one backend. Each extra
        role adds screens, permissions and testing.
      </p>
      <h3>Integrations</h3>
      <p>
        Payments, maps and location, OTP login, push notifications, video calls, chat and third-party APIs each add
        work. Using a proven service is far cheaper than building your own, but each still needs setting up and testing.
      </p>
      <h3>Design</h3>
      <p>
        A clean design using standard components costs less than custom illustrations, animations and a fully bespoke
        look. Both can look professional.
      </p>
      <h3>Real-time features</h3>
      <p>
        Live order tracking, a live queue or token number, or chat all need extra backend work to keep every phone in
        sync. They’re very useful, and they’re one of the bigger cost jumps.
      </p>

      <h2 id="platform">Android, iPhone or both?</h2>
      <p>
        In India, most smartphone users are on Android, so many local businesses start there. If your customers are
        abroad, or your audience is premium, iPhone users matter a lot more.
      </p>
      <p>
        The good news is that you rarely have to choose. With a cross-platform framework such as React Native, one
        codebase produces a native app for both Android and iOS. You pay for one build plus some platform-specific
        polish, rather than two separate apps. I compare the options in{" "}
        <Link href="/blog/react-native-vs-native-app-development">React Native vs native app development</Link>.
      </p>

      <h2 id="running-costs">Costs after launch</h2>
      <p>The build is not the last bill. Plan for these from the start:</p>
      <ComparisonTable colA="Typical cost" colB="Notes" rows={runningRows} note="Store fees are set by Google and Apple and can change; check their current pricing before you budget." />
      <p>
        Maintenance is the one people underestimate. Apple and Google release new OS versions every year and update
        their store rules, and an app that isn’t updated can stop working properly or be removed from the store.
      </p>

      <h2 id="reduce-cost">How to keep the cost down</h2>
      <ul>
        <li>
          <strong>Start with an MVP.</strong> Build the one flow that makes the app worth downloading, launch it, and
          add features based on what users actually do.
        </li>
        <li>
          <strong>Go cross-platform.</strong> One React Native codebase for Android and iOS.
        </li>
        <li>
          <strong>Reuse what you have.</strong> If your website already has a backend, customer data or a product
          catalogue, the app can often share it.
        </li>
        <li>
          <strong>Use proven services.</strong> Ready-made login, payments, notifications and maps instead of building
          them from scratch.
        </li>
        <li>
          <strong>Write a clear brief.</strong> Vague requirements produce padded quotes and change requests later.
        </li>
        <li>
          <strong>Ask whether you need an app at all.</strong> Sometimes a fast mobile website does the job. See{" "}
          <Link href="/blog/app-vs-website-for-small-business">do you need an app or a website</Link>.
        </li>
      </ul>

      <h2 id="compare-quotes">How to compare quotes</h2>
      <p>Two quotes for “the same app” often describe very different work. Check that each one says:</p>
      <ul>
        <li>Which screens and features are included, in a list</li>
        <li>Whether the backend, database and admin panel are included</li>
        <li>Android, iOS or both</li>
        <li>Who publishes the app to Google Play and the App Store, and under whose accounts</li>
        <li>That you own the source code once it’s paid for</li>
        <li>How testing works, and how long bug fixes are included after launch</li>
        <li>The payment stages and what you see at each stage</li>
      </ul>
      <p>
        Ask for live apps you can install, and ask what the developer personally built on them. Here are two I’ve
        worked on: <Link href="/work/clinicq-app">ClinicQ</Link>, a clinic appointment and live token app, and{" "}
        <Link href="/work/prompt-trend-app">Prompt Trend</Link>, an AI prompt discovery app.
      </p>

      <ArticleFAQ faqs={faqs} />

      <p>
        Want a quote for your idea? See the <Link href="/services/app-development">App Development service</Link> for
        how I work, or read the step-by-step guide to{" "}
        <Link href="/blog/publish-app-google-play-app-store">publishing an app on Google Play and the App Store</Link>.
      </p>
      <p>
        Want a number for your own project? Try the <Link href="/website-cost-calculator">website and app cost calculator</Link>.
      </p>
    </ArticleLayout>
  );
}
