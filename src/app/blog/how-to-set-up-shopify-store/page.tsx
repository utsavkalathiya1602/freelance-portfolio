import type { Metadata } from "next";
import Link from "next/link";
import { pageMetadata } from "@/lib/metadata";
import { getBlogPost } from "@/data/blog";
import { ArticleLayout } from "@/components/blog/ArticleLayout";
import { ArticleToC } from "@/components/blog/ArticleToC";
import { ArticleFAQ } from "@/components/blog/ArticleFAQ";
import { ArticleChecklist } from "@/components/blog/ArticleChecklist";

const slug = "how-to-set-up-shopify-store";
const post = getBlogPost(slug)!;

export const metadata: Metadata = pageMetadata({
  title: post.title,
  description: post.description,
  path: `/blog/${slug}`,
  article: post,
  keywords: [
    "how to set up a Shopify store",
    "Shopify store setup",
    "how to start a Shopify store in India",
    "Shopify setup checklist",
    "Shopify for beginners",
    "Shopify cash on delivery",
  ],
});

const checklist = [
  { id: "item-1", label: "Store name, logo and domain are connected" },
  { id: "item-2", label: "First 10–20 products have clear photos and prices" },
  { id: "item-3", label: "Collections make products easy to find" },
  { id: "item-4", label: "Payments are active, not in test mode" },
  { id: "item-5", label: "Cash on delivery rules are set, if you offer it" },
  { id: "item-6", label: "Shipping rates cover every area you sell to" },
  { id: "item-7", label: "Tax settings checked with an accountant" },
  { id: "item-8", label: "Refund, shipping, privacy and contact pages are live" },
  { id: "item-9", label: "Test orders placed on a phone and a computer" },
  { id: "item-10", label: "Order emails arrive and look right" },
  { id: "item-11", label: "Password page removed" },
  { id: "item-12", label: "Google Search Console and analytics connected" },
];

const faqs = [
  {
    question: "How long does it take to set up a Shopify store?",
    answer:
      "With products, photos and prices ready, a small store on a free theme can be set up in a few days. When I build one, I usually plan 2–3 weeks to include design changes, testing and training.",
  },
  {
    question: "Can I run a Shopify store without coding?",
    answer:
      "Yes. Adding products, changing colours, creating discounts and handling orders need no code. You may want a developer for custom sections, special product options or speed work.",
  },
  {
    question: "Can I offer cash on delivery on Shopify in India?",
    answer:
      "Yes. It can be added as a payment method, and apps can limit it to certain locations, products or order values. Test the final checkout to confirm which options customers see.",
  },
  {
    question: "How many products should I launch with?",
    answer:
      "Start with about 10–20 products you know well. It is easier to write good descriptions, take good photos and learn what sells than to launch with hundreds of thin listings.",
  },
];

export default function Article() {
  return (
    <ArticleLayout
      post={post}
      cta={{
        heading: "Want your store set up properly?",
        text: "Tell me what you sell and how many products you have. I'll set up the store, test it and show you how to manage it.",
        whatsappMessage: "Hi Utsav, I'd like help setting up a Shopify store. I sell: ",
      }}
    >
      <h2>Quick answer</h2>
      <p>
        Create an account, add your best 10–20 products, choose a free theme, then set up{" "}
        <strong>payments, shipping, tax and policies</strong>. Place test orders on your phone, remove the password page and
        launch. Don’t spend weeks on design before the first real customer.
      </p>

      <ArticleToC
        items={[
          { id: "before", label: "Before you start" },
          { id: "steps", label: "The 10 steps" },
          { id: "cod", label: "Cash on delivery in India" },
          { id: "mistakes", label: "Common mistakes" },
          { id: "after", label: "The first 30 days" },
          { id: "checklist", label: "Launch checklist" },
          { id: "faq", label: "Frequently asked questions" },
        ]}
      />

      <h2 id="before">Before you start</h2>
      <p>Collect these first. It saves more time than any app:</p>
      <ul>
        <li>Product names, prices, sizes, stock and weights in a spreadsheet</li>
        <li>At least three clear photos of each product</li>
        <li>Bank details and business documents for your payment provider</li>
        <li>Your delivery areas, courier rates and return rules</li>
        <li>A domain name you like</li>
      </ul>
      <p>
        Check the budget too. The <Link href="/blog/shopify-store-cost-india">Shopify store cost guide</Link> covers plans, fees
        and apps.
      </p>

      <h2 id="steps">The 10 steps</h2>
      <h3>1. Create your store</h3>
      <p>Start the trial, then set your store name, country, currency and time zone. Use a business email you’ll keep.</p>
      <h3>2. Add products</h3>
      <p>
        Write what a shopper wants to know: size, material, what’s included, care and delivery time. Don’t copy the supplier’s
        text, because many other stores use the same words.
      </p>
      <h3>3. Group them into collections</h3>
      <p>Use the words customers use, such as “Cotton kurtas” or “Gifts under ₹999”.</p>
      <h3>4. Choose a theme</h3>
      <p>Pick a free theme that suits your catalogue. Check the product page on a phone before you look at anything else.</p>
      <h3>5. Build the main pages</h3>
      <p>You need a home page, about, contact and FAQ. Put your best products and a clear message at the top of the home page.</p>
      <h3>6. Set up payments</h3>
      <p>
        In India, connect a payment gateway that supports UPI and cards. Approval may take a few days, so apply early. Selling to
        other countries? Read about{" "}
        <Link href="/blog/accept-international-payments-website">accepting international payments</Link>.
      </p>
      <h3>7. Set up shipping</h3>
      <p>
        Open Settings, then Shipping and delivery. Create zones for the areas you serve and add simple rates. Show the delivery
        time and any extra charge before checkout, because surprise costs make people leave.
      </p>
      <h3>8. Check tax and policies</h3>
      <p>
        Ask an accountant about GST or your local sales tax. Then publish refund, shipping, privacy and terms pages, and show
        your business name, address and contact details.
      </p>
      <h3>9. Connect domain and tracking</h3>
      <p>Add your domain, then connect Google Search Console and analytics so you can see where visitors come from.</p>
      <h3>10. Test and launch</h3>
      <p>
        Place test orders for each payment method, including a refund. Ask two people who haven’t seen the store to buy something
        while you watch. Fix what confuses them, remove the password page and announce the launch.
      </p>

      <h2 id="cod">Cash on delivery in India</h2>
      <p>
        Cash on delivery can bring orders from people who don’t trust a new store yet. It also brings refused parcels, and you may
        pay shipping both ways. To reduce the risk:
      </p>
      <ul>
        <li>Confirm each cash order on WhatsApp before you ship it.</li>
        <li>Set a maximum order value for cash on delivery.</li>
        <li>Switch it off for areas with many returns.</li>
        <li>Give a small benefit for paying online.</li>
      </ul>

      <h2 id="mistakes">Common mistakes</h2>
      <ul>
        <li><strong>Too many apps.</strong> Each one can add cost and slow the store. Start with two or three at most.</li>
        <li><strong>Unclear returns.</strong> If people can’t find the rules, they often don’t buy.</li>
        <li><strong>Huge photos.</strong> Resize images so pages load quickly on mobile data.</li>
        <li><strong>Copied fake reviews.</strong> They can mislead customers and damage trust. Wait for real ones.</li>
        <li><strong>Advertising before testing.</strong> Don’t pay for visitors until checkout works.</li>
      </ul>

      <h2 id="after">The first 30 days</h2>
      <ol>
        <li><strong>Week 1:</strong> share the store with existing customers and ask for honest feedback.</li>
        <li><strong>Week 2:</strong> improve the product pages people visit but don’t buy from.</li>
        <li><strong>Week 3:</strong> start one small ad campaign for one strong product.</li>
        <li><strong>Week 4:</strong> check profit per order after fees, shipping, returns and ads.</li>
      </ol>
      <p>
        Visitors but no orders? Go through{" "}
        <Link href="/blog/online-store-traffic-no-sales">12 reasons an online store gets traffic but no sales</Link>.
      </p>

      <h2 id="checklist">Launch checklist</h2>
      <ArticleChecklist title="Is my store ready to open?" items={checklist} />
      <p>
        You can see a finished example in the <Link href="/work/muhaave">Muhaave store case study</Link>, or read what I include
        in <Link href="/services/shopify-development">Shopify development</Link>.
      </p>

      <ArticleFAQ faqs={faqs} />
    </ArticleLayout>
  );
}
