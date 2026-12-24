import type { Metadata } from "next";
import Link from "next/link";
import { pageMetadata } from "@/lib/metadata";
import { getBlogPost } from "@/data/blog";
import { ArticleLayout } from "@/components/blog/ArticleLayout";
import { ArticleToC } from "@/components/blog/ArticleToC";
import { ArticleFAQ } from "@/components/blog/ArticleFAQ";
import { ComparisonTable } from "@/components/blog/ArticleWidgets";
import { whatsappMessages } from "@/lib/whatsapp";

const slug = "website-vs-web-app";
const post = getBlogPost(slug)!;

export const metadata: Metadata = pageMetadata({
  title: post.title,
  description: post.description,
  path: `/blog/${slug}`,
  article: post,
  keywords: [
    "website vs web app",
    "difference between website and web application",
    "web application examples",
    "web app development cost",
    "do I need a web app",
    "progressive web app",
  ],
});

const rows = [
  { label: "Main job", a: "Inform visitors and bring enquiries", b: "Let users do a task and save their data" },
  { label: "Login", a: "Usually not needed", b: "Usually needed" },
  { label: "Content", a: "Mostly the same for everyone", b: "Different for each user" },
  { label: "Found through Google", a: "Yes, this is a main goal", b: "Public pages only; screens behind a login aren’t indexed" },
  { label: "Typical build time", a: "1–4 weeks", b: "6 weeks to several months" },
  { label: "My starting price", a: "₹12,000 for a small business site", b: "About ₹60,000, depending on features" },
  { label: "Examples", a: "Clinic site, portfolio, restaurant site", b: "Booking system, customer portal, billing tool" },
];

const faqs = [
  {
    question: "What is the main difference between a website and a web app?",
    answer:
      "A website mainly gives information, while a web app lets people do something and saves the result, such as booking a slot, tracking an order or managing invoices. Many products combine both: a public website with a web app behind the login.",
  },
  {
    question: "Is an online store a website or a web app?",
    answer:
      "It is a bit of both. The product pages work like a website and need to rank on Google, while the cart, checkout, customer accounts and admin panel work like a web app.",
  },
  {
    question: "Is a web app cheaper than a mobile app?",
    answer:
      "Often, yes, because one web app runs in every browser and there are no app store submissions. A mobile app makes sense when you need push notifications, offline use, device features or a place on the customer's home screen.",
  },
  {
    question: "Can I start with a website and add a web app later?",
    answer:
      "Yes, and it is often the sensible order. Tell your developer about the later plan so the website is built on technology that can grow, instead of being replaced.",
  },
];

export default function Article() {
  return (
    <ArticleLayout
      post={post}
      cta={{
        heading: "Not sure which one you need?",
        text: "Describe what your customers or staff need to do, and I’ll tell you honestly whether a website is enough or a web app is worth it.",
        whatsappMessage: whatsappMessages.webDevelopment,
      }}
    >
      <h2>Quick answer</h2>
      <p>
        A <strong>website</strong> gives people information and gets them to contact you. A <strong>web app</strong>{" "}
        lets people <strong>do a task and saves their data</strong>, such as booking, ordering or managing records,
        usually after logging in. If you want to be found and get enquiries, start with a website. If people need
        accounts, dashboards or a process they repeat, you need a web app.
      </p>

      <ArticleToC
        items={[
          { id: "compare", label: "Website vs web app at a glance" },
          { id: "website", label: "When a website is enough" },
          { id: "webapp", label: "When you need a web app" },
          { id: "both", label: "When you need both" },
          { id: "mobile", label: "Web app or mobile app?" },
          { id: "decide", label: "Five questions to decide" },
          { id: "faq", label: "Frequently asked questions" },
        ]}
      />

      <h2 id="compare">Website vs web app at a glance</h2>
      <ComparisonTable
        colA="Website"
        colB="Web app"
        rows={rows}
        note="Times are typical ranges. The prices are my own starting points, not market averages."
      />

      <h2 id="website">When a website is enough</h2>
      <ul>
        <li>You want people to find you on Google and call, message or visit.</li>
        <li>Your services can be explained on a handful of pages.</li>
        <li>Enquiries can be handled by a form, a phone call or WhatsApp.</li>
      </ul>
      <p>
        Most local businesses are in this group. Paying for logins and dashboards that nobody uses is a common way to
        waste a budget. See{" "}
        <Link href="/blog/how-to-create-website-for-business">how to create a website for your business</Link>.
      </p>

      <h2 id="webapp">When you need a web app</h2>
      <ul>
        <li>Customers need an account to see their own bookings, orders or documents.</li>
        <li>Your team runs a process in spreadsheets that has become slow or error-prone.</li>
        <li>Different people need different access, such as admin, staff and customer.</li>
        <li>The software itself is what you plan to sell.</li>
      </ul>
      <p>
        A web app needs more than screens: a database, permissions, backups, error monitoring and security. That is why
        it costs more, and why the first version should stay small. The{" "}
        <Link href="/blog/api-security-best-practices">API security guide</Link> covers the basics to ask about.
      </p>

      <h2 id="both">When you need both</h2>
      <p>
        Many businesses end up with a public website that brings visitors from Google, and a web app behind a “Log in”
        button. A coaching class, for example, might have public course pages and a student portal. Building both on one
        framework, such as Next.js, keeps the design and code shared. Read{" "}
        <Link href="/blog/nextjs-vs-react-2026">Next.js vs React</Link> for how that works.
      </p>

      <h2 id="mobile">Web app or mobile app?</h2>
      <p>
        A web app opens from a link with nothing to install, so it suits occasional use and work on a computer. A mobile
        app suits daily use, push notifications, offline work and features such as the camera or location. A{" "}
        <strong>progressive web app (PWA)</strong> sits in between: it is a web app that people can add to their home
        screen. More in <Link href="/blog/app-vs-website-for-small-business">app vs website</Link>.
      </p>

      <h2 id="decide">Five questions to decide</h2>
      <ol>
        <li>Does each user need to see different information?</li>
        <li>Do users need to come back and continue where they left off?</li>
        <li>Is there a process that takes your team hours every week?</li>
        <li>Would an existing tool do this for a small monthly fee?</li>
        <li>What is the smallest version that would already be useful?</li>
      </ol>
      <p>
        If the first three are “no”, a website is enough. If they are “yes” but question 4 is also “yes”, try the
        existing tool first. Otherwise, a custom web app is worth pricing. The{" "}
        <Link href="/website-cost-calculator">cost calculator</Link> gives a rough range for both.
      </p>

      <ArticleFAQ faqs={faqs} />
    </ArticleLayout>
  );
}
