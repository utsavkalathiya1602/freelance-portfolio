import type { Metadata } from "next";
import Link from "next/link";
import { pageMetadata } from "@/lib/metadata";
import { getBlogPost } from "@/data/blog";
import { ArticleLayout } from "@/components/blog/ArticleLayout";
import { ArticleToC } from "@/components/blog/ArticleToC";
import { ArticleFAQ } from "@/components/blog/ArticleFAQ";
import { ComparisonTable } from "@/components/blog/ArticleWidgets";
import { ArticleChecklist } from "@/components/blog/ArticleChecklist";

const slug = "app-rejected-app-store-google-play";
const post = getBlogPost(slug)!;

export const metadata: Metadata = pageMetadata({
  title: post.title,
  description: post.description,
  path: `/blog/${slug}`,
  article: post,
  keywords: [
    "app rejected by App Store",
    "app rejected Google Play",
    "App Store rejection reasons",
    "guideline 2.1 app completeness",
    "guideline 4.2 minimum functionality",
    "Google Play app rejected how to fix",
  ],
});

const rows = [
  { label: "Who reviews it", a: "App Review team at Apple", b: "Google Play review" },
  { label: "Usual review time", a: "90% in under 48 hours", b: "Varies; up to 7 days or longer in some cases" },
  { label: "Where to read the reason", a: "App Store Connect", b: "Play Console and email" },
  { label: "Common problem", a: "Crashes, placeholder content, missing login details", b: "Data safety form, permissions, old target Android version" },
  { label: "Extra rule for new accounts", a: "Developer Program membership", b: "12 testers for 14 days on newer personal accounts" },
];

const checklist = [
  { id: "item-1", label: "Tested on real phones, including a slow connection" },
  { id: "item-2", label: "No placeholder text, empty screens or broken links" },
  { id: "item-3", label: "Backend is live and will stay on during review" },
  { id: "item-4", label: "Demo login added to the review notes" },
  { id: "item-5", label: "Privacy policy link works and matches what the app collects" },
  { id: "item-6", label: "Account deletion works inside the app" },
  { id: "item-7", label: "A web link for account deletion is added for Google Play" },
  { id: "item-8", label: "Only the permissions the app really needs" },
  { id: "item-9", label: "Screenshots show the current app" },
  { id: "item-10", label: "Android app targets the required API level" },
  { id: "item-11", label: "Digital items use the store's billing where it is required" },
];

const faqs = [
  {
    question: "How long does App Store review take?",
    answer:
      "Apple says it typically reviews at least 50% of submissions in less than 24 hours and 90% in less than 48 hours. Incomplete submissions can take longer.",
  },
  {
    question: "Does a rejection harm my developer account?",
    answer:
      "A normal rejection for a bug or missing detail is common and can be fixed and resubmitted. Hiding features from reviewers, copying other apps or repeating serious policy violations is different and can put the account at risk.",
  },
  {
    question: "Can I publish my website as an app?",
    answer:
      "Apple's guideline 4.2 says an app should go beyond a repackaged website. Add features that suit a phone, such as notifications, camera use, offline access or faster repeat orders, or stay with a good mobile website.",
  },
  {
    question: "Do I need to offer Sign in with Apple?",
    answer:
      "If your app uses a social login such as Google or Facebook for the main account, Apple's guideline 4.8 asks for another equivalent login option that limits data collection and lets users keep their email private. Sign in with Apple meets this, and the guideline lists some exceptions.",
  },
];

export default function Article() {
  return (
    <ArticleLayout
      post={post}
      cta={{
        heading: "Stuck on an app rejection?",
        text: "Send me the message from Apple or Google. I'll tell you what it means and what needs to change.",
        whatsappMessage: "Hi Utsav, my app was rejected and I'd like help. The message says: ",
      }}
    >
      <h2>Quick answer</h2>
      <p>
        Most rejections can be fixed. Read the exact reason, repeat the problem on a real phone, correct it, then resubmit with
        clear notes. Apple says <strong>over 40% of unresolved issues</strong> relate to one rule, app completeness: crashes,
        placeholder content and missing information.
      </p>

      <ArticleToC
        items={[
          { id: "compare", label: "Apple and Google compared" },
          { id: "first", label: "What to do first" },
          { id: "apple", label: "Common Apple rejections" },
          { id: "google", label: "Common Google Play rejections" },
          { id: "reply", label: "How to reply to the review team" },
          { id: "checklist", label: "Checklist before you resubmit" },
          { id: "faq", label: "Frequently asked questions" },
        ]}
      />

      <h2 id="compare">Apple and Google compared</h2>
      <ComparisonTable colA="App Store" colB="Google Play" rows={rows} />

      <h2 id="first">What to do first</h2>
      <ol>
        <li>Read the full message and note the guideline number or policy name.</li>
        <li>Open the screenshots. They often show the exact screen that failed.</li>
        <li>Repeat the steps on the same type of device, with a fresh install and a new account.</li>
        <li>Decide which it is: a bug, missing information, or a rule about what the app does.</li>
        <li>Fix the same problem everywhere in the app, not only on the screen in the picture.</li>
      </ol>

      <h2 id="apple">Common Apple rejections</h2>
      <h3>Guideline 2.1: the app isn’t complete</h3>
      <p>
        The app crashed, showed test content, or the reviewer couldn’t log in. Remove placeholders, keep your server running,
        and give a <strong>working demo account</strong> in the review notes. If login needs an OTP, provide a test number or a
        demo mode, because the reviewer can’t receive your SMS.
      </p>
      <h3>Guideline 4.2: not enough functionality</h3>
      <p>
        This is common when an app only shows a website. Apple expects an app to go “beyond a repackaged website”. Add features
        people actually use on a phone, or ask first whether you{" "}
        <Link href="/blog/app-vs-website-for-small-business">need an app or a website</Link>.
      </p>
      <h3>Guideline 4.2.6: template apps</h3>
      <p>
        Apps made with an app-generation service must be submitted by the <strong>business that owns the content</strong>, not
        by the service on its behalf. This is a good reason to publish from your own developer account.
      </p>
      <h3>Guideline 5.1.1: privacy and accounts</h3>
      <ul>
        <li>Your privacy policy must be easy to open and match what the app does.</li>
        <li>If people can create an account, they must be able to <strong>delete it inside the app</strong>.</li>
        <li>Don’t force a login when the app works without one.</li>
      </ul>
      <h3>Guideline 3.1.1: payments</h3>
      <p>
        Digital items such as premium features and subscriptions generally need Apple’s in-app purchase, though rules differ in
        some countries. Physical products and real-world services, such as food orders or clinic visits, use normal payment
        methods.
      </p>

      <h2 id="google">Common Google Play rejections</h2>
      <ul>
        <li>
          <strong>Old target version.</strong> Since 31 August 2026, new phone apps and updates must target{" "}
          <strong>Android 16 (API level 36)</strong> or higher.
        </li>
        <li>
          <strong>Data safety form doesn’t match the app.</strong> Include data collected by analytics, ads and login tools, not
          only your own code.
        </li>
        <li>
          <strong>No way to delete an account.</strong> Google asks for a deletion option in the app and a{" "}
          <strong>web link</strong> where people can request it.
        </li>
        <li>
          <strong>Too many permissions.</strong> Ask for location, contacts or SMS only when a main feature needs it.
        </li>
        <li>
          <strong>Misleading listing.</strong> The title, icon and screenshots must show the real app.
        </li>
        <li>
          <strong>Testing not finished.</strong> Personal accounts created after 13 November 2023 need 12 testers opted in for 14
          days in a row before asking for production access.
        </li>
      </ul>

      <h2 id="reply">How to reply to the review team</h2>
      <p>Be short, polite and specific. For example:</p>
      <blockquote>
        <p>
          “Thank you for the review. We fixed the crash on the booking screen in version 1.0.3. To test it, log in with the demo
          account in the review notes, open Bookings and choose any time. Account deletion is under Profile, then Settings.”
        </p>
      </blockquote>
      <p>
        If you believe the reviewer misunderstood the app, explain why with steps or a short screen recording. Both stores let
        you appeal. Appeal only when you’re sure the app follows the rule, because fixing it is usually quicker.
      </p>

      <h2 id="checklist">Checklist before you resubmit</h2>
      <ArticleChecklist title="Is my app ready for review?" items={checklist} />
      <p>
        Planning a first release? Read the <Link href="/blog/publish-app-google-play-app-store">full publishing guide</Link>, or
        see how I handle <Link href="/services/app-development">app development and store submission</Link>.
      </p>

      <ArticleFAQ faqs={faqs} />

      <p>
        Sources:{" "}
        <a href="https://developer.apple.com/distribute/app-review/" target="_blank" rel="noopener noreferrer">Apple App Review</a>,{" "}
        <a href="https://developer.apple.com/app-store/review/guidelines/" target="_blank" rel="noopener noreferrer">App Review Guidelines</a>,{" "}
        <a href="https://support.google.com/googleplay/android-developer/answer/11926878" target="_blank" rel="noopener noreferrer">Google Play target API rules</a>{" "}
        and{" "}
        <a href="https://support.google.com/googleplay/android-developer/answer/13327111" target="_blank" rel="noopener noreferrer">account deletion rules</a>,
        checked on 25 December 2026.
      </p>
    </ArticleLayout>
  );
}
