import type { Metadata } from "next";
import Link from "next/link";
import { pageMetadata } from "@/lib/metadata";
import { getBlogPost } from "@/data/blog";
import { ArticleLayout } from "@/components/blog/ArticleLayout";
import { ArticleToC } from "@/components/blog/ArticleToC";
import { ArticleFAQ } from "@/components/blog/ArticleFAQ";
import { ComparisonTable } from "@/components/blog/ArticleWidgets";

const slug = "shopify-mobile-app";
const post = getBlogPost(slug)!;

export const metadata: Metadata = pageMetadata({
  title: post.title,
  description: post.description,
  path: `/blog/${slug}`,
  article: post,
  keywords: [
    "Shopify mobile app",
    "turn Shopify store into app",
    "Shopify mobile app builder",
    "Shopify app for iOS and Android",
    "Shopify React Native app",
    "Shopify Storefront API mobile app",
    "mobile app for online store",
  ],
});

const options = [
  { label: "Improve the mobile website", a: "Most stores; new visitors from ads and Google", b: "No push notifications like an app, no home screen icon by default" },
  { label: "App builder from the Shopify App Store", a: "Testing an app quickly without code", b: "Monthly fee, template design, tied to the provider" },
  { label: "Website in an app wrapper", a: "Rarely a good choice", b: "Feels slow; Apple can reject apps that are just a repackaged website" },
  { label: "Custom app (React Native)", a: "Loyal customers, special features, your own design", b: "Highest upfront cost, plus yearly maintenance" },
];

const faqs = [
  {
    question: "Can I turn my Shopify store into a mobile app?",
    answer:
      "Yes. You can use an app builder from the Shopify App Store, or have a custom iOS and Android app built that reads products from Shopify's Storefront API and uses Shopify's own checkout.",
  },
  {
    question: "Do I need a separate product list for the app?",
    answer:
      "No. Both the website and the app read from the same Shopify store, so products, prices, stock and orders stay in one admin.",
  },
  {
    question: "Does Apple take 30% of sales from a shopping app?",
    answer:
      "Not for physical goods. Apple's in-app purchase system is for digital content and features. Physical products are paid for with normal methods such as cards, UPI or Apple Pay, so Apple's in-app purchase commission doesn't apply to them.",
  },
  {
    question: "How much does a custom app for a Shopify store cost?",
    answer:
      "My own app projects start from ₹60,000 for a simple app. A full shopping app with search, cart, checkout, accounts and notifications costs more, depending on design and features. Also budget for store fees and yearly maintenance.",
  },
];

export default function Article() {
  return (
    <ArticleLayout
      post={post}
      cta={{
        heading: "Thinking about an app for your store?",
        text: "Send me your store link and how many repeat customers you have. I build Android and iOS apps with React Native, and I’ll tell you honestly if your mobile website should come first.",
        whatsappMessage: "Hi Utsav, I have an online store and I'd like to discuss a mobile app for it.",
      }}
    >
      <h2>Quick answer</h2>
      <p>
        You can turn a Shopify store into a mobile app with an <strong>app builder</strong> (quick, monthly fee) or a{" "}
        <strong>custom app</strong>, usually in React Native, that uses Shopify’s <strong>Storefront API</strong> for
        products and <strong>Checkout Kit</strong> for payment. Your products and orders stay in one Shopify admin. An app
        pays off mainly when you have <strong>repeat customers</strong>. If most buyers come once, improve your mobile
        website first.
      </p>

      <ArticleToC
        items={[
          { id: "need", label: "Does your store need an app?" },
          { id: "options", label: "Four options compared" },
          { id: "how", label: "How a custom Shopify app works" },
          { id: "features", label: "Features worth having" },
          { id: "cost", label: "What to budget for" },
          { id: "launch", label: "Getting customers to install it" },
          { id: "faq", label: "Frequently asked questions" },
        ]}
      />

      <h2 id="need">Does your store need an app?</h2>
      <p>An app is a loyalty tool, not a way to find new customers. It makes sense when:</p>
      <ul>
        <li>Many customers buy again, such as for beauty, grocery, fashion or supplements.</li>
        <li>You launch new products or offers often and want to notify people.</li>
        <li>Your mobile website already sells well.</li>
      </ul>
      <p>
        Wait if you are new, sell something people buy once, or your mobile site is slow. In that case, start with{" "}
        <Link href="/blog/online-store-traffic-no-sales">why your store gets traffic but no sales</Link>.
      </p>

      <h2 id="options">Four options compared</h2>
      <ComparisonTable colA="Good for" colB="Watch out for" rows={options} />

      <h2 id="how">How a custom Shopify app works</h2>
      <ol>
        <li>
          <strong>Shopify stays the back office.</strong> Products, stock, discounts and orders don’t move.
        </li>
        <li>
          <strong>The Storefront API</strong> gives the app your products, collections and cart.
        </li>
        <li>
          <strong>The app</strong> shows them in your own design, on Android and iOS.
        </li>
        <li>
          <strong>Checkout Kit</strong> opens Shopify’s checkout inside the app. Shopify offers it for Swift, Android and
          React Native.
        </li>
      </ol>
      <p>
        Using Shopify’s checkout means you don’t have to build or secure your own payment page. React Native keeps both
        platforms in one codebase; see{" "}
        <Link href="/blog/react-native-vs-native-app-development">React Native vs native</Link>.
      </p>
      <p>
        You may also hear about <strong>Hydrogen</strong>. That is Shopify’s toolkit for custom <em>websites</em>, not
        mobile apps.
      </p>

      <h2 id="features">Features worth having</h2>
      <ul>
        <li>
          <strong>First version:</strong> fast product search, filters, wishlist, cart, checkout and order tracking.
        </li>
        <li>
          <strong>Useful next:</strong> back-in-stock alerts, one-tap reorder and app-only offers.
        </li>
        <li>
          <strong>Later:</strong> loyalty points, live shopping and personalised picks.
        </li>
      </ul>
      <p>
        Be careful with notifications. Order updates are welcome; a daily sale alert gets the app deleted. For choosing what
        to build first, read <Link href="/blog/how-to-build-mvp-app">how to build an MVP app</Link>.
      </p>

      <h2 id="cost">What to budget for</h2>
      <ul>
        <li>App builder subscription, or the custom build</li>
        <li>Apple’s US$99 a year and Google Play’s one-time US$25</li>
        <li>Notifications, analytics and crash reporting, often free at low volume</li>
        <li>
          Yearly updates; see <Link href="/blog/app-maintenance-cost">app maintenance cost</Link>
        </li>
        <li>
          Your normal Shopify plan and fees; see{" "}
          <Link href="/blog/shopify-store-cost-india">Shopify store cost in India</Link>
        </li>
      </ul>

      <h2 id="launch">Getting customers to install it</h2>
      <ul>
        <li>Offer a real reason, such as early access or free shipping on the first app order.</li>
        <li>Ask after a good moment: the order confirmation page, the parcel insert or the delivery message.</li>
        <li>Put a small banner on the mobile site, not a pop-up that blocks shopping.</li>
        <li>Track repeat purchases by app users against website users. That is the number that justifies the app.</li>
      </ul>

      <ArticleFAQ faqs={faqs} />

      <p>
        Technical details:{" "}
        <a href="https://shopify.dev/docs/storefronts/mobile" target="_blank" rel="noopener noreferrer">
          Shopify’s mobile storefront documentation
        </a>
        . See a <Link href="/work/muhaave">Shopify store I built</Link>. Not on Shopify yet? Compare{" "}
        <Link href="/blog/shopify-vs-custom-ecommerce-website">Shopify vs a custom store</Link>.
      </p>
    </ArticleLayout>
  );
}
