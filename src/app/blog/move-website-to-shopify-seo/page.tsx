import type { Metadata } from "next";
import Link from "next/link";
import { pageMetadata } from "@/lib/metadata";
import { getBlogPost } from "@/data/blog";
import { ArticleLayout } from "@/components/blog/ArticleLayout";
import { ArticleToC } from "@/components/blog/ArticleToC";
import { ArticleFAQ } from "@/components/blog/ArticleFAQ";
import { ComparisonTable } from "@/components/blog/ArticleWidgets";
import { ArticleChecklist } from "@/components/blog/ArticleChecklist";

const slug = "move-website-to-shopify-seo";
const post = getBlogPost(slug)!;

export const metadata: Metadata = pageMetadata({
  title: post.title,
  description: post.description,
  path: `/blog/${slug}`,
  article: post,
  keywords: [
    "migrate to Shopify",
    "WooCommerce to Shopify migration",
    "move website to Shopify without losing SEO",
    "Shopify 301 redirects",
    "Shopify migration checklist",
    "Wix to Shopify",
  ],
});

const rows = [
  { label: "Products, photos, prices", a: "Yes, by CSV file or migration app", b: "Check variants, weights and image order" },
  { label: "Customers", a: "Yes", b: "Passwords don't transfer" },
  { label: "Past orders", a: "Only with a third-party app", b: "They can't be imported by CSV" },
  { label: "Blog posts and pages", a: "By copying or with an app", b: "Keep headings, links and images" },
  { label: "Design", a: "No", b: "Rebuild with a Shopify theme" },
  { label: "Page addresses", a: "They change", b: "Each old address needs a redirect" },
  { label: "Reviews", a: "Depends on the review app", b: "Export them before closing the old store" },
];

const checklist = [
  { id: "item-1", label: "Full backup of the old store saved" },
  { id: "item-2", label: "List of every old page address exported" },
  { id: "item-3", label: "Top pages by traffic and sales marked" },
  { id: "item-4", label: "Every important old address matched to a new one" },
  { id: "item-5", label: "Titles and descriptions copied for top pages" },
  { id: "item-6", label: "Products, stock and prices checked by hand" },
  { id: "item-7", label: "Redirect file imported and tested" },
  { id: "item-8", label: "Payments, shipping, tax and emails tested" },
  { id: "item-9", label: "New sitemap sent in Google Search Console" },
  { id: "item-10", label: "Broken pages checked daily for two weeks" },
  { id: "item-11", label: "Old store kept until everything is confirmed" },
];

const faqs = [
  {
    question: "Will I lose my Google rankings when I move to Shopify?",
    answer:
      "Some movement is normal while Google processes the change. Good redirects, the same useful content and a tested launch reduce the risk, but nobody can promise that rankings won't change.",
  },
  {
    question: "How long should I keep the redirects?",
    answer:
      "Google recommends keeping them as long as possible, generally at least one year. On Shopify there is usually no reason to remove useful ones.",
  },
  {
    question: "Can customer passwords be moved to Shopify?",
    answer:
      "No. Shopify says passwords can't be migrated. With its current customer accounts, imported customers sign in with their email address and a one-time code.",
  },
  {
    question: "How long does a move to Shopify take?",
    answer:
      "A small catalogue can take 2–3 weeks including design and testing. Large catalogues, many blog posts, subscriptions or special features take longer. Avoid launching just before your busiest season.",
  },
];

export default function Article() {
  return (
    <ArticleLayout
      post={post}
      cta={{
        heading: "Thinking of moving to Shopify?",
        text: "Send me your store's address. I'll look at the pages, products and redirects involved, and tell you if moving is worth it.",
        whatsappMessage: "Hi Utsav, I'm thinking of moving my online store to Shopify. My current website is: ",
      }}
    >
      <h2>Quick answer</h2>
      <p>
        Rankings are usually lost because <strong>old page addresses stop working</strong>, not because of Shopify itself. List
        every old address, send each one to its closest new page with a <strong>301 redirect</strong>, keep your best content, and
        watch Google Search Console after launch.
      </p>

      <ArticleToC
        items={[
          { id: "should", label: "Should you move at all?" },
          { id: "transfers", label: "What moves and what doesn’t" },
          { id: "urls", label: "Why page addresses change" },
          { id: "steps", label: "The safe way to move" },
          { id: "redirects", label: "How to do redirects on Shopify" },
          { id: "after", label: "What to expect after launch" },
          { id: "checklist", label: "Migration checklist" },
          { id: "faq", label: "Frequently asked questions" },
        ]}
      />

      <h2 id="should">Should you move at all?</h2>
      <p>Moving makes sense when your current store is hard to update, breaks often or costs too much to maintain. Wait if:</p>
      <ul>
        <li>your busiest season starts within the next two months,</li>
        <li>you depend on a feature Shopify can’t do without an expensive app, or</li>
        <li>the real problem is weak photos, prices or traffic, which a new platform won’t fix.</li>
      </ul>
      <p>
        Not sure? Compare <Link href="/blog/shopify-vs-custom-ecommerce-website">Shopify and a custom store</Link> first, and
        check the <Link href="/blog/shopify-store-cost-india">yearly cost</Link>.
      </p>

      <h2 id="transfers">What moves and what doesn’t</h2>
      <ComparisonTable colA="Can it move?" colB="Watch out for" rows={rows} note="Based on Shopify's help pages, checked on 25 December 2026. Details depend on your current platform." />
      <p>
        Shopify’s guide suggests importing <strong>products first, then customers, then past orders</strong>, so the records
        connect correctly.
      </p>

      <h2 id="urls">Why page addresses change</h2>
      <p>Shopify uses a fixed pattern for addresses. A WooCommerce product, for example, often changes like this:</p>
      <ul>
        <li>Old: <code>/product/blue-cotton-kurta/</code></li>
        <li>New: <code>/products/blue-cotton-kurta</code></li>
      </ul>
      <p>
        To Google, those are two different pages. Without a redirect, the old one becomes “Page not found”, and links from other
        websites, ads and old messages stop working too.
      </p>

      <h2 id="steps">The safe way to move</h2>
      <ol>
        <li><strong>Back up</strong> products, customers, orders, images and content.</li>
        <li>
          <strong>List old addresses</strong> from your sitemap, Search Console and analytics. Mark the pages that bring visitors
          and sales.
        </li>
        <li><strong>Build the Shopify store privately</strong> while the old store keeps selling.</li>
        <li><strong>Import and check</strong> products. Open at least 20 by hand, including ones with sizes and colours.</li>
        <li><strong>Copy titles, descriptions and text</strong> for your most-visited pages. Don’t rewrite everything at once.</li>
        <li><strong>Prepare the redirect file</strong> and test the full checkout.</li>
        <li><strong>Launch on a quiet day</strong>, import the last orders and stock changes, then switch the domain.</li>
        <li><strong>Test redirects</strong>, then send the new sitemap in Search Console.</li>
      </ol>

      <h2 id="redirects">How to do redirects on Shopify</h2>
      <p>
        Shopify has a URL redirects tool, and you can import many at once with a CSV file. It has two columns: the old address and
        the new one.
      </p>
      <ul>
        <li><strong>Match page to page.</strong> Send an old product to the same product, not to the home page.</li>
        <li>
          <strong>Discontinued product?</strong> Send it to a close replacement or its collection. If nothing is relevant, let it
          return “not found”.
        </li>
        <li><strong>Avoid chains.</strong> Go straight from old to final, not old to older to new.</li>
        <li><strong>The old address must be empty.</strong> A Shopify redirect won’t work while a page still loads there.</li>
        <li><strong>Know the limits.</strong> Shopify lists up to 100,000 redirects on standard plans, and a few addresses are reserved.</li>
      </ul>

      <h2 id="after">What to expect after launch</h2>
      <p>
        Google says a medium-sized website can take <strong>a few weeks or more</strong> to show its new addresses. During that
        time, check these twice a week:
      </p>
      <ul>
        <li>Page-not-found errors in Search Console, and add missing redirects</li>
        <li>Visits to your ten most important pages</li>
        <li>Orders and checkout completion, compared with before the move</li>
        <li>Ads, emails and social links that still use old addresses</li>
      </ul>
      <p>
        If new pages don’t appear at all, read{" "}
        <Link href="/blog/website-pages-not-indexed-google">why Google isn’t indexing your pages</Link>.
      </p>

      <h2 id="checklist">Migration checklist</h2>
      <ArticleChecklist title="Am I ready to switch?" items={checklist} />
      <p>
        Starting from zero instead? Follow <Link href="/blog/how-to-set-up-shopify-store">how to set up a Shopify store</Link>. I
        also help with moves as part of <Link href="/services/shopify-development">Shopify development</Link>.
      </p>

      <ArticleFAQ faqs={faqs} />

      <p>
        Sources:{" "}
        <a href="https://developers.google.com/search/docs/crawling-indexing/site-move-with-url-changes" target="_blank" rel="noopener noreferrer">Google’s site move guide</a>,{" "}
        <a href="https://help.shopify.com/en/manual/migrating-to-shopify/migrating-from-woocommerce" target="_blank" rel="noopener noreferrer">Shopify’s WooCommerce migration guide</a>{" "}
        and{" "}
        <a href="https://help.shopify.com/en/manual/online-store/menus-and-links/url-redirect" target="_blank" rel="noopener noreferrer">Shopify URL redirects</a>.
      </p>
    </ArticleLayout>
  );
}
