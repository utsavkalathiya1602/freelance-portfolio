import type { Metadata } from "next";
import Link from "next/link";
import { pageMetadata } from "@/lib/metadata";
import { getBlogPost } from "@/data/blog";
import { ArticleLayout } from "@/components/blog/ArticleLayout";
import { ArticleToC } from "@/components/blog/ArticleToC";
import { ArticleFAQ } from "@/components/blog/ArticleFAQ";
import { ComparisonTable } from "@/components/blog/ArticleWidgets";
import { whatsappMessages } from "@/lib/whatsapp";

const slug = "react-native-vs-native-app-development";
const post = getBlogPost(slug)!;

export const metadata: Metadata = pageMetadata({
  title: post.title,
  description: post.description,
  path: `/blog/${slug}`,
  article: post,
  keywords: [
    "React Native vs native",
    "React Native vs Swift and Kotlin",
    "cross-platform vs native app development",
    "React Native vs Flutter 2026",
    "is React Native good for business apps",
    "best framework for mobile app development",
    "Expo React Native",
  ],
});

const compareRows = [
  { label: "Codebases", a: "One, for Android and iOS", b: "Two: Kotlin for Android, Swift for iOS" },
  { label: "Build cost", a: "Lower: mostly built once", b: "Higher: most features built twice" },
  { label: "Time to launch", a: "Faster", b: "Slower, unless two teams work in parallel" },
  { label: "Look and feel", a: "Native UI components; feels native when done well", b: "Fully native by default" },
  { label: "Performance", a: "Excellent for typical business apps", b: "Best for heavy graphics, games, intensive processing" },
  { label: "Newest OS features", a: "Usually available soon, sometimes needs native code", b: "Available on day one" },
  { label: "Maintenance", a: "One codebase to update", b: "Two codebases to keep in step" },
  { label: "Shares code with a React website", a: "Yes, logic and skills", b: "No" },
];

const faqs = [
  {
    question: "Is React Native good for business apps?",
    answer:
      "Yes. For typical business apps such as bookings, orders, accounts, catalogues, dashboards and notifications, React Native produces real native apps for Android and iOS from one codebase. Meta uses it in its own apps, and companies such as Shopify have said publicly that they build their mobile apps with it.",
  },
  {
    question: "Is a React Native app slower than a native app?",
    answer:
      "For most business apps users won't notice a difference. React Native renders real native components, and its newer architecture has reduced the overhead further. Fully native code still wins for games, heavy animation, 3D, and intensive on-device processing.",
  },
  {
    question: "React Native or Flutter: which should I choose?",
    answer:
      "Both are mature cross-platform options. React Native uses JavaScript or TypeScript and fits naturally if you have, or plan, a React website or a JavaScript backend. Flutter uses Dart and draws its own interface. For most business apps, the experience of the developer matters more than the framework.",
  },
  {
    question: "Can a React Native app use the camera, GPS and notifications?",
    answer:
      "Yes. Camera, location, push notifications, biometrics, file access and payments are all available through well-supported libraries, many of them maintained by Expo. If something isn't covered, a small piece of native code can be added to a React Native app.",
  },
  {
    question: "Can I switch from React Native to native later?",
    answer:
      "You can, but it means rebuilding the app. In practice, apps that outgrow React Native usually rewrite only the demanding screens in native code and keep the rest, because React Native and native code can live in the same app.",
  },
];

export default function Article() {
  return (
    <ArticleLayout
      post={post}
      cta={{
        heading: "Not sure which approach your app needs?",
        text: "Send me what the app should do. I’ll tell you honestly whether React Native fits, or whether your app really needs native development.",
        whatsappMessage: whatsappMessages.appDevelopment,
      }}
    >
      <h2>Quick answer</h2>
      <p>
        For most business apps (bookings, orders, user accounts, catalogues, dashboards, notifications){" "}
        <strong>React Native is the practical choice</strong>: one codebase runs as a native app on both Android and
        iPhone, so it’s quicker to build and cheaper to maintain. Choose <strong>fully native</strong> (Swift for
        iOS, Kotlin for Android) for games, heavy graphics or animation, or features that depend closely on the
        phone’s hardware.
      </p>

      <ArticleToC
        items={[
          { id: "what-is", label: "What “native” and “cross-platform” mean" },
          { id: "comparison", label: "Side-by-side comparison" },
          { id: "when-react-native", label: "When React Native is the right choice" },
          { id: "when-native", label: "When to go fully native" },
          { id: "flutter", label: "What about Flutter?" },
          { id: "expo", label: "Why I use Expo with React Native" },
          { id: "faq", label: "Frequently asked questions" },
        ]}
      />

      <p>
        I build apps with React Native and Expo, so I’m not neutral. I’ve tried to be fair anyway, including the
        cases where I’d tell you to hire a native developer instead.
      </p>

      <h2 id="what-is">What “native” and “cross-platform” mean</h2>
      <p>
        A <strong>native app</strong> is written in each platform’s own language: Swift for iPhone and Kotlin for
        Android. You build the app twice, once per platform.
      </p>
      <p>
        A <strong>cross-platform app</strong> is written once and runs on both. React Native, created by Meta, lets
        developers write the app in JavaScript or TypeScript using React, and it displays real native interface
        components on each phone. It is not a website inside an app: users download it from Google Play and the App
        Store like any other app.
      </p>

      <h2 id="comparison">Side-by-side comparison</h2>
      <ComparisonTable colA="React Native" colB="Fully native (Swift + Kotlin)" rows={compareRows} />

      <h2 id="when-react-native">When React Native is the right choice</h2>
      <ul>
        <li>
          <strong>You need Android and iPhone</strong> and want one budget, one timeline and one codebase.
        </li>
        <li>
          <strong>It’s a typical business app:</strong> forms, lists, bookings, payments, maps, chat, notifications,
          profiles.
        </li>
        <li>
          <strong>You’re testing an idea.</strong> An MVP built once can reach both stores quickly, and you learn
          from real users sooner.
        </li>
        <li>
          <strong>You have a React website or a JavaScript backend.</strong> The same skills, and some of the same
          code, carry across.
        </li>
        <li>
          <strong>You want quick fixes.</strong> Expo’s update service can ship many JavaScript-only fixes without a
          full store release, within the stores’ rules.
        </li>
      </ul>
      <p>
        <Link href="/work/clinicq-app">ClinicQ</Link>, a clinic booking and live token app I worked on, is a good
        example of the kind of app where cross-platform development makes sense: accounts, bookings, a live queue
        and prescriptions.
      </p>

      <h2 id="when-native">When to go fully native</h2>
      <ul>
        <li>
          <strong>Games and heavy graphics</strong>: 3D, complex animation, real-time effects.
        </li>
        <li>
          <strong>Intensive on-device processing</strong>: advanced camera or video editing, audio processing,
          on-device machine learning at high frame rates.
        </li>
        <li>
          <strong>Deep hardware or OS integration</strong>: custom Bluetooth devices, widgets and watch apps as a core
          feature, or features that rely on the newest OS APIs on launch day.
        </li>
        <li>
          <strong>One platform only, with a native team already in place.</strong> If you only need iOS and you
          already have Swift developers, there’s little reason to add another framework.
        </li>
      </ul>
      <p>
        Even then, it doesn’t have to be all or nothing. React Native apps can include native modules for the
        demanding parts.
      </p>

      <h2 id="flutter">What about Flutter?</h2>
      <p>
        Flutter, from Google, is the other major cross-platform option. It uses the Dart language and draws its own
        interface instead of using native components. Both are mature and both power apps with very large user
        bases. React Native has the edge when you already use JavaScript or React; Flutter suits teams that already
        know Dart. For a business app, who builds it matters more than which of the two they use.
      </p>

      <h2 id="expo">Why I use Expo with React Native</h2>
      <p>
        Expo is a set of tools and services around React Native. It provides well-maintained libraries for the
        camera, notifications, location and more, and cloud builds that produce Android and iOS app files without
        needing a local Mac for every build. It also handles over-the-air updates for small fixes. For clients this
        means faster delivery and simpler maintenance.
      </p>

      <ArticleFAQ faqs={faqs} />

      <p>
        Next, see <Link href="/blog/app-development-cost-india-2026">how much an app costs in India</Link>, or the{" "}
        <Link href="/services/app-development">App Development service</Link> for how I plan and build apps.
      </p>
    </ArticleLayout>
  );
}
