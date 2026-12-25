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

const slug = "how-to-build-mvp-app";
const post = getBlogPost(slug)!;

export const metadata: Metadata = pageMetadata({
  title: post.title,
  description: post.description,
  path: `/blog/${slug}`,
  article: post,
  keywords: [
    "how to build an MVP app",
    "MVP app development",
    "MVP app development cost India",
    "minimum viable product app",
    "startup app development",
    "how to turn an app idea into an app",
  ],
});

const scope = [
  { label: "Sign-in", a: "One method, such as phone or email", b: "Five social logins" },
  { label: "Core task", a: "The one thing the app is for, done well", b: "Second and third use cases" },
  { label: "Payments", a: "Only if you need to test paying", b: "Wallets, coupons and subscriptions" },
  { label: "Notifications", a: "The one or two users would miss", b: "Marketing campaigns and segments" },
  { label: "Admin", a: "A simple list, or even the database tool", b: "Charts, roles and reports" },
  { label: "Design", a: "Clean, consistent, easy to use", b: "Custom animations and themes" },
];

const checklist = [
  { id: "user", label: "I can name one specific type of user" },
  { id: "problem", label: "I can describe their problem in one sentence" },
  { id: "talk", label: "I have talked to at least 5–10 of those people" },
  { id: "today", label: "I know how they solve it today" },
  { id: "core", label: "I have picked the one task the first version must do" },
  { id: "cut", label: "I have a written “not in version 1” list" },
  { id: "measure", label: "I know which number will tell me it works" },
  { id: "budget", label: "I have kept budget for changes after launch" },
];

const faqs = [
  {
    question: "What is an MVP app?",
    answer:
      "MVP stands for minimum viable product. It is the smallest version of an app that solves one real problem for real users, so you can learn whether people want it before you pay for everything else.",
  },
  {
    question: "How much does an MVP app cost in India?",
    answer:
      "It depends on the scope. My own app projects start from ₹60,000 for a simple app. An MVP with accounts, a backend, payments and an admin panel costs more. Cutting features lowers the price more than anything else.",
  },
  {
    question: "How long does it take to build an MVP app?",
    answer:
      "A focused MVP often takes about 6 to 12 weeks, including design, development, testing and store submission. If the plan is much longer than that, the scope is probably too big for a first version.",
  },
  {
    question: "Should I build for Android or iOS first?",
    answer:
      "With a cross-platform framework such as React Native you can build for both from one codebase. If you want to test on one first, choose the platform your users have. In India that is usually Android.",
  },
  {
    question: "How do I stop someone from stealing my app idea?",
    answer:
      "Use an NDA if it makes you comfortable, and make sure your contract says you own the code. In practice, execution matters more than the idea, and talking to users early is worth more than secrecy.",
  },
];

export default function Article() {
  return (
    <ArticleLayout
      post={post}
      cta={{
        heading: "Have an app idea?",
        text: "Send me the idea in a few lines. I’ll help you cut it down to a first version and give you a written quote for Android and iOS.",
        whatsappMessage: whatsappMessages.appDevelopment,
      }}
    >
      <h2>Quick answer</h2>
      <p>
        To build an MVP app: pick <strong>one type of user and one problem</strong>, talk to those people, test the idea
        with a <strong>clickable prototype</strong>, then build <strong>only the core task</strong>, with a simple sign-in
        and backend. Launch to a small group, measure whether they come back, and add features based on what they do. A
        focused MVP often takes about 6 to 12 weeks.
      </p>

      <ArticleToC
        items={[
          { id: "what", label: "What an MVP is (and isn’t)" },
          { id: "validate", label: "Step 1: Check the problem is real" },
          { id: "prototype", label: "Step 2: Test a prototype" },
          { id: "scope", label: "Step 3: Cut the feature list" },
          { id: "build", label: "Step 4: Build it" },
          { id: "launch", label: "Step 5: Launch small and measure" },
          { id: "mistakes", label: "Common mistakes" },
          { id: "checklist", label: "Readiness checklist" },
          { id: "faq", label: "Frequently asked questions" },
        ]}
      />

      <h2 id="what">What an MVP is (and isn’t)</h2>
      <p>
        An MVP is <strong>small, not broken</strong>. It does one thing properly. An app with ten half-working features is
        not an MVP, because when people leave you can’t tell whether they disliked the idea or the bugs.
      </p>

      <h2 id="validate">Step 1: Check the problem is real</h2>
      <p>
        Talk to 5–10 people who have the problem before you spend on development. Don’t ask “Would you use my app?”,
        because most people politely say yes. Ask what they did the last time it happened, what it cost them, and what
        they have already tried. If nobody has tried to solve it, it may not hurt enough.
      </p>

      <h2 id="prototype">Step 2: Test a prototype</h2>
      <p>
        A clickable design in a tool such as Figma looks like an app but has no code. Give it to a few people, ask them to
        complete the main task, and stay quiet. Changing a design takes minutes; changing a finished app takes days.
      </p>

      <h2 id="scope">Step 3: Cut the feature list</h2>
      <p>For each feature, ask: “If this were missing, could the user still finish the main task?” If yes, it waits.</p>
      <ComparisonTable colA="In the first version" colB="Later" rows={scope} />

      <h2 id="build">Step 4: Build it</h2>
      <ul>
        <li>
          <strong>Use one codebase.</strong> React Native covers Android and iOS together. See{" "}
          <Link href="/blog/react-native-vs-native-app-development">React Native vs native</Link>.
        </li>
        <li>
          <strong>Don’t build what you can use.</strong> Sign-in, payments, maps and notifications all have good services.
        </li>
        <li>
          <strong>Ask for test builds every week or two,</strong> so you can use the app on your own phone while it is
          being made.
        </li>
        <li>
          <strong>Keep ownership.</strong> The code, store accounts and server should be in your name.
        </li>
      </ul>
      <p>
        If the idea doesn’t need phone features, a web app may be a faster first version. Compare them in{" "}
        <Link href="/blog/website-vs-web-app">website vs web app</Link>.
      </p>

      <h2 id="launch">Step 5: Launch small and measure</h2>
      <p>
        Start with a group you can talk to. Downloads feel good but prove little. Watch how many people finish the main
        task, and how many come back the next week without a reminder. Those two numbers tell you whether to improve,
        change direction or stop.
      </p>
      <p>
        Plan time for store review and testing rules too:{" "}
        <Link href="/blog/publish-app-google-play-app-store">how to publish an app on Google Play and the App Store</Link>.
      </p>

      <h2 id="mistakes">Common mistakes</h2>
      <ul>
        <li>Copying every feature of a large app that took years to build.</li>
        <li>Spending the whole budget on version 1, with nothing left for changes.</li>
        <li>Launching without analytics, so there is nothing to learn from.</li>
        <li>Waiting for perfect while nobody has used it yet.</li>
      </ul>

      <h2 id="checklist">Readiness checklist</h2>
      <ArticleChecklist title="Am I ready to build?" items={checklist} />
      <p>
        For a budget range, read <Link href="/blog/app-development-cost-india-2026">app development cost in India</Link>{" "}
        and <Link href="/blog/app-maintenance-cost">what an app costs after launch</Link>. For dates, read{" "}
        <Link href="/blog/how-long-to-build-website-or-app">how long an app takes to build</Link>.
      </p>

      <ArticleFAQ faqs={faqs} />
    </ArticleLayout>
  );
}
