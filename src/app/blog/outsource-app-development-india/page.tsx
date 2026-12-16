import type { Metadata } from "next";
import Link from "next/link";
import { pageMetadata } from "@/lib/metadata";
import { getBlogPost } from "@/data/blog";
import { ArticleLayout } from "@/components/blog/ArticleLayout";
import { ArticleToC } from "@/components/blog/ArticleToC";
import { ArticleFAQ } from "@/components/blog/ArticleFAQ";
import { ComparisonTable } from "@/components/blog/ArticleWidgets";
import { whatsappMessages } from "@/lib/whatsapp";

const slug = "outsource-app-development-india";
const post = getBlogPost(slug)!;

export const metadata: Metadata = pageMetadata({
  title: post.title,
  description: post.description,
  path: `/blog/${slug}`,
  article: post,
  keywords: [
    "outsource app development to India",
    "hire app developer India",
    "app development India cost USD",
    "hire React Native developer India",
    "offshore mobile app development",
    "outsourcing app development risks",
  ],
});

const optionRows = [
  { label: "Freelancer", a: "Lowest cost, direct contact", b: "One person: check capacity and backup" },
  { label: "Small studio", a: "Design + development + testing", b: "More overhead, account manager in between" },
  { label: "Large agency", a: "Big teams, formal process", b: "Highest cost; you may get junior staff" },
  { label: "Dedicated developer", a: "Works inside your team", b: "You manage the work and quality" },
];

const faqs = [
  {
    question: "How much does it cost to outsource app development to India?",
    answer:
      "As an illustrative range, a simple cross-platform app often costs about US$1,500 to US$5,000, a business app with accounts and a backend about US$5,000 to US$20,000, and larger platforms more. The scope, backend and number of user roles drive most of the cost.",
  },
  {
    question: "Is outsourcing app development to India risky?",
    answer:
      "It can be if you skip the basics. Reduce the risk by checking live apps the team built, starting with a small paid milestone, paying in stages, keeping code and store accounts in your name, and agreeing scope and ownership in writing.",
  },
  {
    question: "Should I choose React Native or native when outsourcing?",
    answer:
      "For most business apps, React Native lets one team build for iOS and Android from one codebase, which lowers cost and makes maintenance easier. Fully native development suits games, heavy graphics or deep hardware features.",
  },
  {
    question: "Who should own the App Store and Google Play accounts?",
    answer:
      "You should. Open the Apple Developer and Google Play Console accounts in your company's name and add the developer as a user, so you keep control of the app, its reviews and updates.",
  },
];

export default function Article() {
  return (
    <ArticleLayout
      post={post}
      cta={{
        heading: "Planning an app with a developer in India?",
        text: "I build iOS and Android apps with React Native for clients in India and abroad, published under your own store accounts. Tell me about your app.",
        whatsappMessage: whatsappMessages.appDevelopment,
      }}
    >
      <h2>Quick answer</h2>
      <p>
        Outsourcing app development to India can cut costs substantially, but only with the right safeguards.{" "}
        <strong>Check live apps</strong> the developer worked on, choose <strong>cross-platform (React Native)</strong>{" "}
        unless you need native, <strong>start with a small paid milestone</strong>, pay in stages, and keep the{" "}
        <strong>code repository and app store accounts in your name</strong>. Agree a daily time-zone overlap for
        communication.
      </p>

      <ArticleToC
        items={[
          { id: "why", label: "Why companies outsource apps to India" },
          { id: "options", label: "Freelancer, studio or agency?" },
          { id: "cost", label: "What it costs" },
          { id: "risks", label: "The real risks and how to avoid them" },
          { id: "process", label: "A safe outsourcing process" },
          { id: "faq", label: "Frequently asked questions" },
        ]}
      />

      <h2 id="why">Why companies outsource apps to India</h2>
      <ul>
        <li>
          <strong>Cost:</strong> the same budget usually buys more development time than in the US, UK or Australia.
        </li>
        <li>
          <strong>Talent:</strong> India has a very large pool of mobile and JavaScript developers.
        </li>
        <li>
          <strong>Time zones:</strong> work can continue overnight for clients in the US and Europe.
        </li>
        <li>
          <strong>English:</strong> widely used in business and technical work.
        </li>
      </ul>

      <h2 id="options">Freelancer, studio or agency?</h2>
      <ComparisonTable colA="Strengths" colB="Watch out for" rows={optionRows} />

      <h2 id="cost">What it costs</h2>
      <p>
        Illustrative ranges for a cross-platform app built in India: a <strong>simple app</strong> about{" "}
        <strong>US$1,500–5,000</strong>, a <strong>business app with accounts and a backend</strong> about{" "}
        <strong>US$5,000–20,000</strong>, and <strong>marketplaces or multi-role platforms</strong> more. Add store fees
        (US$25 once for Google Play, US$99 a year for Apple), hosting and yearly maintenance. The rupee breakdown is in{" "}
        <Link href="/blog/app-development-cost-india-2026">app development cost in India</Link>.
      </p>

      <h2 id="risks">The real risks and how to avoid them</h2>
      <h3>Unclear scope</h3>
      <p>Write down the screens, user roles and features. Vague scope is the top cause of overruns everywhere.</p>
      <h3>Quality you can’t see</h3>
      <p>
        Install the developer’s live apps. Ask what they personally built. Request test builds every week or two, not
        just at the end.
      </p>
      <h3>Losing control of the app</h3>
      <p>
        Keep the code repository, Apple and Google accounts, backend hosting and domain in your name from day one.
      </p>
      <h3>Communication gaps</h3>
      <p>Agree a daily overlap window, a weekly demo and one place for written decisions.</p>
      <h3>Store rejections</h3>
      <p>
        Choose someone who has published apps before. See{" "}
        <Link href="/blog/publish-app-google-play-app-store">how to publish on Google Play and the App Store</Link>.
      </p>

      <h2 id="process">A safe outsourcing process</h2>
      <ol>
        <li>Write a short brief: who the app is for, the core flow, must-have features.</li>
        <li>Shortlist two or three developers with live apps similar to yours.</li>
        <li>Agree a fixed quote for the first version, split into milestones.</li>
        <li>Start with a paid design or prototype milestone.</li>
        <li>Review test builds on your own phone throughout.</li>
        <li>Launch under your store accounts, with code and documentation handed over.</li>
      </ol>
      <p>
        Before choosing, read <Link href="/blog/react-native-vs-native-app-development">React Native vs native</Link>{" "}
        and <Link href="/blog/questions-to-ask-web-developer">questions to ask a developer</Link>.
      </p>

      <ArticleFAQ faqs={faqs} />

      <p>
        See the apps I’ve worked on in the <Link href="/services/app-development">App Development service</Link>, or
        how I work with <Link href="/hire-web-developer-india">clients outside India</Link>.
      </p>
    </ArticleLayout>
  );
}
