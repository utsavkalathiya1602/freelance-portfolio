import type { Metadata } from "next";
import Link from "next/link";
import { pageMetadata } from "@/lib/metadata";
import { getBlogPost } from "@/data/blog";
import { ArticleLayout } from "@/components/blog/ArticleLayout";
import { ArticleToC } from "@/components/blog/ArticleToC";
import { ArticleFAQ } from "@/components/blog/ArticleFAQ";
import { ComparisonTable } from "@/components/blog/ArticleWidgets";
import { ArticleChecklist } from "@/components/blog/ArticleChecklist";
import { DesignExample } from "@/components/blog/DesignExample";

const slug = "jewellery-website-design-guide";
const post = getBlogPost(slug)!;

export const metadata: Metadata = pageMetadata({
  title: post.title,
  description: post.description,
  path: `/blog/${slug}`,
  article: post,
  keywords: [
    "jewellery website design",
    "jewelry website design",
    "jewellery website India",
    "online jewellery store",
    "jewellery catalogue website",
    "diamond jewellery website",
  ],
});

const rows = [
  { label: "Catalogue with enquiry", a: "Custom, bridal and high-value pieces", b: "Fast replies on WhatsApp or phone" },
  { label: "Full online store", a: "Light, ready-to-ship pieces", b: "Payments, insured delivery, returns" },
  { label: "Wholesale catalogue", a: "Retailers and overseas buyers", b: "Login, minimum order, hidden prices" },
];

const checklist = [
  { id: "item-1", label: "Metal, purity and weight are shown for each piece" },
  { id: "item-2", label: "Hallmark information is explained" },
  { id: "item-3", label: "Natural and laboratory-grown diamonds are named clearly" },
  { id: "item-4", label: "Making charges and GST are explained" },
  { id: "item-5", label: "Exchange, buy-back and return rules are easy to find" },
  { id: "item-6", label: "Photos show true colour and size" },
  { id: "item-7", label: "Store address and real phone number are visible" },
  { id: "item-8", label: "Payment and delivery have been tested" },
];

const faqs = [
  {
    question: "Should a jewellery website show prices?",
    answer:
      "For ready pieces, yes, with a breakup of metal, stones, making charges and tax. Gold rates change, so show the date of the rate or calculate the price live. For custom work, give a starting price.",
  },
  {
    question: "Is a catalogue website enough for a jeweller?",
    answer:
      "Often, yes. Many buyers want to see and try expensive pieces first. A catalogue with WhatsApp, video-call and store-visit buttons is simpler and cheaper to run than a full online store.",
  },
  {
    question: "How much does a jewellery website cost?",
    answer:
      "My small business websites start from ₹12,000 or US$250, and Shopify stores from ₹15,000 or US$300. Live gold-rate pricing, wholesale logins and many products increase the cost.",
  },
  {
    question: "How can buyers check a gold hallmark in India?",
    answer:
      "They can enter the six-digit HUID code from the piece in the 'Verify HUID' section of the free BIS Care app and compare the details with the jewellery.",
  },
];

export default function Article() {
  return (
    <ArticleLayout
      post={post}
      cta={{
        heading: "Planning a jewellery website?",
        text: "Tell me if you want a catalogue, enquiries or full online sales, and I'll suggest the right start.",
        whatsappMessage: "Hi Utsav, I'd like a website for my jewellery business. We sell: ",
      }}
    >
      <h2>Quick answer</h2>
      <p>
        People don’t buy jewellery from a website they don’t trust. Show <strong>purity, weight, hallmark details, a clear price breakup
        and your real store</strong>. If you sell high-value or custom pieces, start with a catalogue and video-call enquiries instead of
        a full online store.
      </p>
      <p>
        To see a first idea with your brand name, open the <Link href="/website-preview">free website preview tool</Link> and choose “Jewellery”.
      </p>

      <ArticleToC
        items={[
          { id: "trust", label: "What buyers need to trust" },
          { id: "product", label: "What each product page should show" },
          { id: "diamond", label: "Describing diamonds correctly" },
          { id: "model", label: "Catalogue or online store?" },
          { id: "photos", label: "Photos and video" },
          { id: "design", label: "Design ideas for jewellery" },
          { id: "search", label: "Getting found on Google" },
          { id: "checklist", label: "Jewellery website checklist" },
          { id: "faq", label: "Frequently asked questions" },
        ]}
      />

      <h2 id="trust">What buyers need to trust</h2>
      <ul>
        <li><strong>A real business:</strong> store photos, full address, phone number and the people behind it.</li>
        <li><strong>Hallmark information:</strong> in India, a gold hallmark has the BIS logo, the purity grade and a six-digit HUID code.</li>
        <li><strong>Clear rules:</strong> exchange, buy-back, repair and return, written in simple language.</li>
        <li><strong>Secure buying:</strong> known payment options and insured delivery.</li>
      </ul>
      <p>
        BIS has not allowed the sale of hallmarked gold jewellery without the six-digit HUID since 31 March 2023. Some items and sellers
        have exemptions, so check the{" "}
        <a href="https://www.bis.gov.in/hallmarking-overview/hallmarking-faqs/mandatory/?lang=en" target="_blank" rel="noopener noreferrer">
          BIS hallmarking questions
        </a>{" "}
        for your products. A short “How to check your hallmark” page is helpful and easy to write.
      </p>

      <h2 id="product">What each product page should show</h2>
      <ul>
        <li>Metal, colour and purity, such as 22K or 18K.</li>
        <li>Gross weight and net gold weight.</li>
        <li>Stone type, weight and certificate, if there is one.</li>
        <li>Price breakup: metal, stones, making charges and GST.</li>
        <li>Size guide and a photo on a hand or neck.</li>
        <li>Delivery time, especially for pieces made to order.</li>
      </ul>

      <h2 id="diamond">Describing diamonds correctly</h2>
      <p>
        The Indian standard IS 19469:2025 says the word “diamond” on its own means a natural diamond. For the other kind, use the full
        words <strong>“laboratory-grown diamond”</strong> or <strong>“laboratory-created diamond”</strong>. According to{" "}
        <a href="https://gjepc.org/solitaire/ndc-supports-new-indian-standard-aimed-at-improving-consumer-clarity-on-diamonds/" target="_blank" rel="noopener noreferrer">
          trade reports
        </a>
        , short forms such as “LGD”, “lab grown” and “lab diamond” shouldn’t be used. Check the standard, or ask your trade
        association, before you write product names.
      </p>
      <p>Other countries have their own rules, so check them too if you export.</p>

      <h2 id="model">Catalogue or online store?</h2>
      <ComparisonTable colA="Best for" colB="What you need" rows={rows} />
      <p>
        If you choose a store, compare <Link href="/blog/shopify-vs-custom-ecommerce-website">Shopify and a custom e-commerce website</Link>. Not sure you’re
        ready? Read <Link href="/blog/should-small-business-sell-online-india">should your small business sell online</Link>.
      </p>

      <h2 id="photos">Photos and video</h2>
      <ul>
        <li>Use the same light and background for every piece.</li>
        <li>Show front, side, back and the hallmark area.</li>
        <li>Add one photo on a person, so buyers understand the size.</li>
        <li>A 10-second video shows sparkle better than any photo.</li>
        <li>Don’t change the colour of gold or stones in editing.</li>
      </ul>

      <h2 id="design">Design ideas for jewellery</h2>
      <p><strong>Elegant</strong> is the natural choice: classic letters, quiet colours and lots of space around each piece.</p>
      <DesignExample
        design={{ name: "Noorvi Jewels", city: "Jaipur", type: "jewellery", color: "gold", style: "elegant" }}
        caption="A calm, premium jewellery homepage."
      />
      <p><strong>Glow</strong> suits a young brand that sells light, everyday pieces through social media.</p>
      <DesignExample
        design={{ name: "Noorvi Jewels", city: "", type: "jewellery", color: "gold", style: "glow" }}
        caption="The same brand on a dark page."
      />
      <p>Compare more looks in <Link href="/blog/website-design-styles">six website design styles</Link>.</p>

      <h2 id="search">Getting found on Google</h2>
      <ul>
        <li>Make one page for each collection, such as bridal sets, everyday rings or temple jewellery.</li>
        <li>Use the words buyers use, and write a unique description for important pieces.</li>
        <li>Keep your <Link href="/blog/google-business-profile-guide-india">Google Business Profile</Link> complete, because many buyers visit the store first.</li>
        <li>For online sales, follow this guide to <Link href="/blog/product-page-seo-ai-shopping">product pages for Google and AI shopping</Link>.</li>
      </ul>

      <h2 id="checklist">Jewellery website checklist</h2>
      <ArticleChecklist title="Is your jewellery website ready?" items={checklist} />

      <ArticleFAQ faqs={faqs} />
      <p>
        More detail: BIS on{" "}
        <a href="https://www.bis.gov.in/hallmarking-overview/consumer-protection/" target="_blank" rel="noopener noreferrer">
          hallmarking and consumer protection
        </a>
        . This article is general information, not legal advice.
      </p>
    </ArticleLayout>
  );
}
