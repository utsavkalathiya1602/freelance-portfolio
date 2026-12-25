import type { Metadata } from "next";
import Link from "next/link";
import { pageMetadata } from "@/lib/metadata";
import { getBlogPost } from "@/data/blog";
import { ArticleLayout } from "@/components/blog/ArticleLayout";
import { ArticleToC } from "@/components/blog/ArticleToC";
import { ArticleFAQ } from "@/components/blog/ArticleFAQ";
import { ArticleChecklist } from "@/components/blog/ArticleChecklist";
import { ComparisonTable } from "@/components/blog/ArticleWidgets";

const slug = "shopify-store-cost-india";
const post = getBlogPost(slug)!;

export const metadata: Metadata = pageMetadata({
  title: post.title,
  description: post.description,
  path: `/blog/${slug}`,
  article: post,
  keywords: [
    "Shopify store cost in India",
    "Shopify pricing India",
    "Shopify plans India",
    "Shopify website cost",
    "Shopify transaction fees India",
    "how much does a Shopify store cost",
  ],
});

const plans = [
  { label: "Basic", a: "₹1,994 (₹1,800 billed yearly)", b: "2%" },
  { label: "Grow", a: "₹7,447 (₹6,700 billed yearly)", b: "1%" },
  { label: "Advanced", a: "₹30,164 (₹27,100 billed yearly)", b: "0.6%" },
  { label: "Plus", a: "From ₹1,75,000", b: "0.2%" },
];

const checklist = [
  { id: "plan", label: "Plan, monthly or yearly billing, and tax" },
  { id: "fee", label: "Shopify’s third-party payment fee on expected sales" },
  { id: "gateway", label: "Payment gateway charges" },
  { id: "theme", label: "Theme: free, or a one-time paid theme" },
  { id: "apps", label: "Monthly price of every app, added together" },
  { id: "domain", label: "Domain and business email" },
  { id: "photos", label: "Product photos and descriptions" },
  { id: "setup", label: "Setup or design help, if you need it" },
  { id: "shipping", label: "Shipping, packaging, returns and cash-on-delivery losses" },
  { id: "ads", label: "A marketing budget for the first three months" },
];

const faqs = [
  {
    question: "How much does Shopify cost per month in India?",
    answer:
      "On 24 December 2026, Shopify's India pricing page listed Basic at ₹1,994 a month (₹1,800 billed yearly), Grow at ₹7,447 (₹6,700 billed yearly) and Advanced at ₹30,164 (₹27,100 billed yearly). Apps, gateway charges and taxes are extra.",
  },
  {
    question: "Does Shopify charge a commission on sales in India?",
    answer:
      "Shopify charges a fee on sales paid through a third-party payment provider: 2% on Basic, 1% on Grow and 0.6% on Advanced. That is on top of what your payment gateway charges.",
  },
  {
    question: "Can I build a Shopify store myself?",
    answer:
      "Yes. With a free theme and a small catalogue, many owners set up a store on their own. Paying for help makes sense for custom design, moving from another platform, a large catalogue or special features.",
  },
  {
    question: "Is Shopify cheaper than a custom online store?",
    answer:
      "It is usually cheaper to start. A custom store costs more upfront but has no platform plan or platform sales fee. Compare the total over two or three years at your expected sales, not only the first month.",
  },
];

export default function Article() {
  return (
    <ArticleLayout
      post={post}
      cta={{
        heading: "Shopify or a custom store?",
        text: "Tell me what you sell, how many products you have and your monthly orders. I build both, and I’ll recommend the one that suits your business.",
        whatsappMessage: "Hi Utsav, I'm planning an online store and I'd like help choosing between Shopify and a custom store.",
      }}
    >
      <h2>Quick answer</h2>
      <p>
        In India, Shopify’s <strong>Basic plan is ₹1,994 a month</strong>, or ₹1,800 a month billed yearly, plus a{" "}
        <strong>2% Shopify fee</strong> on orders paid through a third-party gateway. A do-it-yourself store with a free
        theme costs about <strong>₹21,600 in plan fees for the first year</strong>, before tax, sales fees and apps. Paid
        apps, custom design and marketing are what push the real cost up.
      </p>

      <ArticleToC
        items={[
          { id: "plans", label: "Shopify plans and prices in India" },
          { id: "fees", label: "The fee many people miss" },
          { id: "upgrade", label: "When does a higher plan pay off?" },
          { id: "other", label: "Themes, apps and other costs" },
          { id: "example", label: "Example: first-year budget" },
          { id: "save", label: "How to spend less" },
          { id: "checklist", label: "Budget checklist" },
          { id: "faq", label: "Frequently asked questions" },
        ]}
      />

      <h2 id="plans">Shopify plans and prices in India</h2>
      <ComparisonTable
        colA="Price per month"
        colB="Fee with a third-party gateway"
        rows={plans}
        note="From Shopify's India pricing page on 24 December 2026. Shopify was also advertising a 3-day free trial, then ₹20 a month for 3 months. Check the current offer before you sign up."
      />

      <h2 id="fees">The fee many people miss</h2>
      <p>
        When a customer pays through a gateway that isn’t Shopify’s own, such as Razorpay, you pay twice: the{" "}
        <strong>gateway’s charge</strong> and <strong>Shopify’s fee</strong>. On the Basic plan, ₹1,00,000 of such sales
        means <strong>₹2,000 to Shopify</strong> plus the gateway’s charge. Include both when you set prices, especially on
        low-margin products.
      </p>

      <h2 id="upgrade">When does a higher plan pay off?</h2>
      <p>
        Grow costs ₹4,900 a month more than Basic on yearly billing, and saves 1% in fees. So on fees alone, it pays off at
        about <strong>₹4.9 lakh a month</strong> in gateway sales (₹4,900 ÷ 1%). Below that, upgrade only if you need its
        other features, such as extra staff accounts.
      </p>

      <h2 id="other">Themes, apps and other costs</h2>
      <ul>
        <li>
          <strong>Theme:</strong> free themes are good enough for many stores. Paid themes are usually a one-time cost.
        </li>
        <li>
          <strong>Apps:</strong> the quiet budget-eater. Reviews, bundles, WhatsApp messages and cash-on-delivery checks may
          each add a monthly fee, and too many can slow the store down.
        </li>
        <li>
          <strong>Setup help:</strong> prices vary widely, from basic setup to a fully custom theme. Ask what is included:
          product upload, payment, shipping and training. See{" "}
          <Link href="/services/shopify-development">what I offer for Shopify stores</Link>.
        </li>
        <li>
          <strong>Domain and email:</strong> see{" "}
          <Link href="/blog/buy-domain-and-hosting-india">how to buy a domain in India</Link>. Hosting is included in the
          plan.
        </li>
        <li>
          <strong>Photos:</strong> clear, consistent photos often do more for sales than a paid theme.
        </li>
      </ul>

      <h2 id="example">Example: first-year budget</h2>
      <p>A small store on Basic, billed yearly, with ₹1,00,000 of online sales a month and a free theme:</p>
      <ul>
        <li>Plan: ₹1,800 × 12 = ₹21,600</li>
        <li>Shopify’s 2% fee: ₹2,000 × 12 = ₹24,000</li>
        <li>Two apps at an assumed ₹800 a month each: ₹19,200</li>
        <li>
          <strong>Total: about ₹64,800,</strong> before tax, gateway charges, domain, photos and ads
        </li>
      </ul>
      <p>In this example, fees and apps cost twice as much as the plan itself, so don’t budget for the plan price alone.</p>

      <h2 id="save">How to spend less</h2>
      <ul>
        <li>Launch with a free theme and your best 10–20 products.</li>
        <li>Review apps every three months and delete the ones you don’t use.</li>
        <li>Choose yearly billing only once you’re sure you’ll stay.</li>
        <li>Offer a small discount for prepaid orders to cut cash-on-delivery returns.</li>
      </ul>
      <p>
        Still deciding on a platform? Compare{" "}
        <Link href="/blog/shopify-vs-custom-ecommerce-website">Shopify vs a custom e-commerce website</Link>, and check your
        overall numbers in the <Link href="/blog/ecommerce-startup-cost-2026">e-commerce startup cost guide</Link>. Ready to begin?
        Follow the <Link href="/blog/how-to-set-up-shopify-store">10 steps to set up a Shopify store</Link>.
      </p>

      <h2 id="checklist">Budget checklist</h2>
      <ArticleChecklist title="Have I budgeted for everything?" items={checklist} />

      <ArticleFAQ faqs={faqs} />

      <p>
        Source:{" "}
        <a href="https://www.shopify.com/in/pricing" target="_blank" rel="noopener noreferrer">
          Shopify India pricing
        </a>
        . Already have a store? Read{" "}
        <Link href="/blog/shopify-mobile-app">how to turn your Shopify store into a mobile app</Link>.
      </p>
    </ArticleLayout>
  );
}
