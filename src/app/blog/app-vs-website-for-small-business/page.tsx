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

const slug = "app-vs-website-for-small-business";
const post = getBlogPost(slug)!;

export const metadata: Metadata = pageMetadata({
  title: post.title,
  description: post.description,
  path: `/blog/${slug}`,
  article: post,
  keywords: [
    "does my business need an app",
    "app vs website for small business",
    "mobile app or website which is better",
    "do I need a mobile app for my business",
    "when should a business build an app",
    "PWA vs native app small business",
  ],
});

const compareRows = [
  { label: "Found on Google", a: "Yes: pages rank in search and Maps", b: "No: app pages don't rank like websites" },
  { label: "First visit", a: "One tap from search, an ad or WhatsApp", b: "Find in store, download, open, often sign up" },
  { label: "Repeat use", a: "Bookmark or search again", b: "Icon on the home screen, one tap" },
  { label: "Notifications", a: "Limited", b: "Push notifications, reminders, status updates" },
  { label: "Phone features", a: "Basic location and camera", b: "Full camera, GPS, biometrics, offline use" },
  { label: "Cost to build", a: "Lower", b: "Higher, plus store fees" },
  { label: "Updates", a: "Instant, for everyone", b: "Store releases, users update" },
];

const checklistItems = [
  { id: "repeat", label: "Customers will use it every week or more", detail: "Ordering, booking, tracking, managing an account or loyalty." },
  { id: "login", label: "Customers have an account with you", detail: "History, saved details, bookings, balances or subscriptions." },
  { id: "notify", label: "Notifications would genuinely help them", detail: "Order status, appointment reminders, your turn in a queue." },
  { id: "phone", label: "The app needs phone features", detail: "Camera, GPS tracking, scanning, offline use, biometrics." },
  { id: "website", label: "You already have a website that brings in customers", detail: "An app should build on it, not replace it." },
  { id: "budget", label: "You can budget for maintenance after launch", detail: "OS updates, store rules and bug fixes every year." },
];

const faqs = [
  {
    question: "Does a small business need a mobile app?",
    answer:
      "Most small businesses need a good mobile-friendly website first, because that is how new customers find and check them on Google. An app becomes worth it when existing customers use your service regularly, for example to book, order, track or manage an account.",
  },
  {
    question: "Is an app better than a website for getting customers?",
    answer:
      "No. Websites are better for getting new customers, because they appear in Google Search and Maps and open instantly from ads or links. Apps are better for keeping customers: repeat bookings, orders, reminders and loyalty.",
  },
  {
    question: "What is a PWA, and is it a good middle ground?",
    answer:
      "A progressive web app (PWA) is a website that can be added to the home screen and work a bit like an app. It costs less than a store app and keeps the SEO benefits of a website, but has more limits, especially on iPhone, with notifications, store presence and phone features.",
  },
  {
    question: "Can my app and website share the same system?",
    answer:
      "Yes, and they should. A single backend can serve both the website and the app, so bookings, orders, customers and products stay in sync and you only maintain one set of business logic.",
  },
];

export default function Article() {
  return (
    <ArticleLayout
      post={post}
      cta={{
        heading: "Not sure whether you need an app?",
        text: "Tell me about your business and your customers. I build both websites and apps, so I’ll recommend whichever actually fits, including when the honest answer is “not yet”.",
        whatsappMessage: whatsappMessages.appDevelopment,
      }}
    >
      <h2>Quick answer</h2>
      <p>
        Most small businesses should <strong>start with a fast, mobile-friendly website</strong>, because that’s how
        new customers find you on Google and decide to contact you. Build an <strong>app</strong> when existing
        customers will use your service <strong>regularly</strong>, for example to book, order, track something or
        manage an account, and when notifications or phone features would genuinely help them.
      </p>

      <ArticleToC
        items={[
          { id: "difference", label: "What each one is good at" },
          { id: "comparison", label: "Website vs app, side by side" },
          { id: "website-first", label: "When a website is enough" },
          { id: "app-worth-it", label: "When an app is worth it" },
          { id: "pwa", label: "The middle ground: a PWA" },
          { id: "checklist", label: "Do you need an app? Checklist" },
          { id: "faq", label: "Frequently asked questions" },
        ]}
      />

      <p>
        I build both websites and mobile apps, so I don’t gain anything by pushing you towards one. This is the same
        advice I give clients before they spend money on either.
      </p>

      <h2 id="difference">What each one is good at</h2>
      <p>
        A <strong>website</strong> is for being found and trusted. Someone searches “dentist near me” or clicks your
        ad, lands on your site in a second, and decides whether to call or WhatsApp you. Nobody downloads an app from
        a business they haven’t heard of.
      </p>
      <p>
        An <strong>app</strong> is for customers who already use you. It sits on their home screen, remembers who they
        are, and can remind them with a notification. It saves them time on the tenth visit, not the first.
      </p>

      <h2 id="comparison">Website vs app, side by side</h2>
      <ComparisonTable colA="Website" colB="Mobile app" rows={compareRows} />

      <h2 id="website-first">When a website is enough</h2>
      <ul>
        <li>Customers contact you once or occasionally: a renovation, a wedding, a legal case, a property.</li>
        <li>Your main goal is enquiries from Google, Maps, ads or social media.</li>
        <li>You’re a new business still finding out what customers want.</li>
        <li>What customers do is simple: read, compare, call, message or fill in a form.</li>
      </ul>
      <p>
        In these cases an app adds cost without adding customers. Spend the money on a better website and on being
        found. See <Link href="/blog/website-development-cost-india-2026">what a website costs in India</Link>.
      </p>

      <h2 id="app-worth-it">When an app is worth it</h2>
      <ul>
        <li>
          <strong>Repeat bookings:</strong> clinics, salons, gyms, tutors and coaching classes.
        </li>
        <li>
          <strong>Repeat orders:</strong> restaurants, groceries, pharmacies, B2B reordering.
        </li>
        <li>
          <strong>Live status:</strong> deliveries, service visits, or a queue where customers want to know when it’s
          their turn.
        </li>
        <li>
          <strong>Accounts and history:</strong> memberships, wallets, loyalty points, documents and reports.
        </li>
        <li>
          <strong>Field teams:</strong> staff who need a tool on their phone for jobs, attendance or orders.
        </li>
      </ul>
      <p>
        <Link href="/work/clinicq-app">ClinicQ</Link> is a good example: patients book a clinic visit, follow their live
        token from home and open their prescription afterwards. Those are repeat, time-sensitive tasks that a phone app
        does better than a website.
      </p>

      <h2 id="pwa">The middle ground: a PWA</h2>
      <p>
        A <strong>progressive web app</strong> is a website that can be installed to the home screen and behave a
        little like an app. It keeps the SEO benefits of a website and costs less than a store app. The trade-offs are
        weaker notifications and phone feature support, especially on iPhone, and no presence in the app stores. It’s a
        sensible step for some businesses before committing to a full app.
      </p>

      <h2 id="checklist">Do you need an app? Checklist</h2>
      <ArticleChecklist title="An app is worth considering if you tick four or more" items={checklistItems} />
      <p>
        If you ticked fewer, start with your website and revisit the idea once you have regular customers asking for
        it. If you ticked most of them, the next questions are{" "}
        <Link href="/blog/app-development-cost-india-2026">what an app costs</Link> and{" "}
        <Link href="/blog/react-native-vs-native-app-development">how to build it</Link>.
      </p>

      <ArticleFAQ faqs={faqs} />

      <p>
        Compare the <Link href="/services/web-development">Website Development</Link> and{" "}
        <Link href="/services/app-development">App Development</Link> services to see what each project includes.
      </p>
    </ArticleLayout>
  );
}
