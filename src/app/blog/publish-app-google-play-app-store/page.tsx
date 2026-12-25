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

const slug = "publish-app-google-play-app-store";
const post = getBlogPost(slug)!;

export const metadata: Metadata = pageMetadata({
  title: post.title,
  description: post.description,
  path: `/blog/${slug}`,
  article: post,
  keywords: [
    "how to publish an app on Google Play",
    "how to publish an app on the App Store",
    "Google Play 12 testers 14 days",
    "Google Play developer account fee",
    "Apple developer account cost",
    "app store submission checklist",
    "app rejected by App Store reasons",
    "publish React Native app",
  ],
});

const storeRows = [
  { label: "Developer account", a: "US$25, one-time", b: "US$99 a year (Apple Developer Program)" },
  { label: "Testing before launch", a: "Internal, closed and open testing tracks", b: "TestFlight" },
  { label: "New personal accounts", a: "Closed test with at least 12 testers for 14 days before production", b: "No equivalent rule" },
  { label: "App file", a: "Android App Bundle (.aab)", b: "Build uploaded through Xcode or a cloud build service" },
  { label: "Privacy disclosure", a: "Data safety form + privacy policy", b: "App Privacy details + privacy policy" },
  { label: "Review", a: "Can take from hours to several days", b: "Often within a day or two; can take longer" },
];

const checklistItems = [
  { id: "account", label: "Developer accounts in your own (or your company's) name", detail: "Not the developer's. Organisations may need a D-U-N-S number." },
  { id: "privacy", label: "A privacy policy page on your website", detail: "Both stores require a public URL." },
  { id: "deletion", label: "In-app account deletion, if users can create accounts", detail: "Both stores require it; Google Play also asks for a web link." },
  { id: "screens", label: "Store screenshots for phone (and tablet, if supported)", detail: "Show real screens with short benefit-led captions." },
  { id: "icon", label: "App icon and, for Google Play, a feature graphic", detail: "Clear and readable at small sizes." },
  { id: "listing", label: "App name, short description and full description", detail: "Plain language; say what the app does in the first line." },
  { id: "demo", label: "A demo login for reviewers", detail: "Reviewers must be able to see every part of the app." },
  { id: "testing", label: "Testing done on real Android phones and iPhones", detail: "Crashes and broken links are common rejection reasons." },
  { id: "forms", label: "Content rating, data safety and app privacy forms completed", detail: "Answers must match what the app actually collects." },
];

const faqs = [
  {
    question: "How much does it cost to publish an app?",
    answer:
      "Google Play charges a one-time US$25 registration fee. Apple charges US$99 a year for the Apple Developer Program, which you need to keep apps on the App Store. Both fees are paid directly to Google and Apple and can change, so check their current pricing.",
  },
  {
    question: "What is the Google Play 12 testers rule?",
    answer:
      "Personal developer accounts created after November 2023 must run a closed test with at least 12 testers who stay opted in for at least 14 days in a row before they can apply to publish to production. Organisation accounts are not subject to this requirement.",
  },
  {
    question: "How long does App Store review take?",
    answer:
      "Many apps are reviewed within a day or two, but first submissions, rejections and busy periods can take longer. Leave at least a week between submitting and any launch date you have announced.",
  },
  {
    question: "Why do apps get rejected?",
    answer:
      "Common reasons are crashes or bugs, missing demo login details for reviewers, incomplete or misleading store information, a missing privacy policy, no way to delete an account, privacy answers that don't match what the app collects, and apps that are too basic or simply a website wrapped in an app.",
  },
  {
    question: "Do I need a Mac to publish an iPhone app?",
    answer:
      "Traditionally, yes, because iOS apps are built with Xcode. With React Native and Expo, the iOS build can be done on Expo's cloud build service and submitted from there, so you don't need a Mac for every build.",
  },
  {
    question: "Should the app be published under my account or the developer's?",
    answer:
      "Under yours. The store account controls the app listing, reviews, payments and updates. If it's in the developer's name, moving it later is extra work, and in some cases you depend on them to keep the app online.",
  },
];

export default function Article() {
  return (
    <ArticleLayout
      post={post}
      cta={{
        heading: "Want your app built and published?",
        text: "I build iOS and Android apps with React Native and take them through Google Play and App Store submission, under your own developer accounts.",
        whatsappMessage: whatsappMessages.appDevelopment,
      }}
    >
      <h2>Quick answer</h2>
      <p>
        To publish an app you need a <strong>Google Play developer account</strong> (US$25 once) and an{" "}
        <strong>Apple Developer Program</strong> membership (US$99 a year), a <strong>privacy policy</strong>, store
        screenshots and descriptions, and a tested build. On Google Play, <strong>new personal accounts</strong> must
        first run a closed test with <strong>at least 12 testers for 14 days</strong>. Then you submit for review. Plan
        on one to three weeks from a finished app to live in both stores, longer if a review is rejected.
      </p>

      <ArticleToC
        items={[
          { id: "compare", label: "Google Play vs App Store at a glance" },
          { id: "before", label: "Before you submit" },
          { id: "google-play", label: "Publishing on Google Play, step by step" },
          { id: "app-store", label: "Publishing on the App Store, step by step" },
          { id: "rejections", label: "Common rejection reasons" },
          { id: "checklist", label: "Submission checklist" },
          { id: "faq", label: "Frequently asked questions" },
        ]}
      />

      <p>
        I’ve taken apps through both Google Play and App Store submission, including{" "}
        <Link href="/work/clinicq-app">ClinicQ</Link> and <Link href="/work/prompt-trend-app">Prompt Trend</Link>,
        which are live on Google Play. Store rules change regularly, so treat this as a practical overview and check the
        current Google Play and Apple policies before you submit.
      </p>

      <h2 id="compare">Google Play vs App Store at a glance</h2>
      <ComparisonTable colA="Google Play" colB="Apple App Store" rows={storeRows} note="Fees and rules are set by Google and Apple and change over time. Check the official consoles before you plan a launch date." />

      <h2 id="before">Before you submit</h2>
      <h3>Open the accounts in your own name</h3>
      <p>
        The developer account owns the app listing, reviews, payments and future updates. Open it in your name or your
        company’s, then add your developer as a user. Company accounts on both stores may ask for a D-U-N-S number and
        identity checks, which can take days, so start early.
      </p>
      <h3>Publish a privacy policy</h3>
      <p>
        Both stores need a public privacy policy URL. Put it on your website and make sure it describes what the app
        really collects: account details, location, photos, health information, payments.
      </p>
      <h3>Let users delete their account</h3>
      <p>
        If people can create an account in your app, both Apple and Google require a way to delete it from inside the
        app. Google Play also asks for a web link where users can request deletion.
      </p>
      <h3>Prepare the store listing</h3>
      <p>
        You’ll need an app name, a short and a full description, an icon, phone screenshots and, on Google Play, a
        feature graphic. Screenshots with a one-line caption explaining the benefit of each screen convert far better
        than raw screen captures.
      </p>

      <h2 id="google-play">Publishing on Google Play, step by step</h2>
      <ol>
        <li>
          <strong>Create a Play Console account</strong>, pay the one-time fee and complete identity verification.
        </li>
        <li>
          <strong>Create the app</strong> and fill in the store listing, category and contact details.
        </li>
        <li>
          <strong>Complete the policy forms</strong>: content rating questionnaire, target audience, Data safety, ads
          declaration and any permissions declarations.
        </li>
        <li>
          <strong>Upload an Android App Bundle</strong> to a testing track. Google Play requires new apps to target a
          recent Android version, so your developer should build against the current requirement.
        </li>
        <li>
          <strong>Run testing.</strong> On a new personal account, run a closed test with at least 12 testers opted in
          for 14 consecutive days. Use it properly: fix what testers find.
        </li>
        <li>
          <strong>Apply for production access</strong> (personal accounts), then roll out to production. A staged
          rollout to a percentage of users first is a sensible safety net.
        </li>
      </ol>

      <h2 id="app-store">Publishing on the App Store, step by step</h2>
      <ol>
        <li>
          <strong>Enrol in the Apple Developer Program</strong> as an individual or an organisation.
        </li>
        <li>
          <strong>Create the app in App Store Connect</strong> with its name, bundle ID, category and pricing.
        </li>
        <li>
          <strong>Upload a build.</strong> Native apps are built with Xcode on a Mac; React Native apps built with Expo
          can be built and submitted from Expo’s cloud service.
        </li>
        <li>
          <strong>Test with TestFlight</strong>, internally first and then with external testers if you like.
        </li>
        <li>
          <strong>Complete App Privacy details</strong>, age rating, screenshots for the required iPhone sizes and the
          description.
        </li>
        <li>
          <strong>Add reviewer notes and a demo login</strong>, then submit for review. You can release automatically
          on approval or choose the release moment yourself.
        </li>
      </ol>

      <h2 id="rejections">Common rejection reasons</h2>
      <ul>
        <li>Crashes, broken buttons or placeholder content found during review</li>
        <li>No demo account, so the reviewer can’t get past the login screen</li>
        <li>Privacy answers that don’t match what the app actually collects</li>
        <li>Missing privacy policy, or no way to delete an account</li>
        <li>Screenshots or descriptions that promise features the app doesn’t have</li>
        <li>An app that is only a website inside a frame, with no app-specific value</li>
        <li>Digital goods sold inside an iPhone app without following Apple’s payment rules</li>
      </ul>
      <p>
        A rejection isn’t the end. Both stores tell you which rule was broken; fix it, reply in the review thread and
        resubmit. See the <Link href="/blog/app-rejected-app-store-google-play">common rejection reasons and how to fix them</Link>.
      </p>

      <h2 id="checklist">Submission checklist</h2>
      <ArticleChecklist title="Ready to submit?" items={checklistItems} />

      <ArticleFAQ faqs={faqs} />

      <p>
        Still planning? Read <Link href="/blog/app-development-cost-india-2026">what an app costs in India</Link>, or
        see the <Link href="/services/app-development">App Development service</Link>, where publishing to both stores
        is part of every project.
      </p>
    </ArticleLayout>
  );
}
