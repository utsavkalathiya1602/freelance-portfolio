import type { Metadata } from "next";
import Link from "next/link";
import { pageMetadata } from "@/lib/metadata";
import { getBlogPost } from "@/data/blog";
import { ArticleLayout } from "@/components/blog/ArticleLayout";
import { ArticleToC } from "@/components/blog/ArticleToC";
import { ArticleFAQ } from "@/components/blog/ArticleFAQ";
import { ComparisonTable } from "@/components/blog/ArticleWidgets";
import { whatsappMessages } from "@/lib/whatsapp";

const slug = "accept-international-payments-website";
const post = getBlogPost(slug)!;

export const metadata: Metadata = pageMetadata({
  title: post.title,
  description: post.description,
  path: `/blog/${slug}`,
  article: post,
  keywords: [
    "accept international payments on website",
    "international payment gateway",
    "Stripe vs PayPal vs Razorpay",
    "Stripe India invite only",
    "accept international payments India",
    "multi currency payment gateway website",
  ],
});

const gatewayRows = [
  { label: "Stripe", a: "Cards, wallets and many local methods in 100+ currencies", b: "Invite-only for new Indian businesses" },
  { label: "PayPal", a: "Trusted by buyers worldwide; quick to add", b: "Higher fees on cross-border payments; checkout leaves your site" },
  { label: "Razorpay", a: "India-first, strong domestic methods (UPI, cards)", b: "International cards need separate activation" },
  { label: "Shopify Payments", a: "Built into Shopify stores", b: "Only for Shopify, in supported countries" },
];

const faqs = [
  {
    question: "What is the best payment gateway for international payments?",
    answer:
      "It depends on where your business is registered and where your customers are. Stripe is a strong default in many countries, PayPal is widely trusted by buyers, and region-specific gateways often support local payment methods better. Many businesses offer two options, such as cards plus PayPal.",
  },
  {
    question: "Can Indian businesses use Stripe?",
    answer:
      "Stripe's own help pages say its services in India are invite-only: new Indian businesses must request an invite rather than sign up directly. Existing active Indian accounts continue to be supported. Check Stripe's India FAQ for the current position.",
  },
  {
    question: "Should prices be shown in the customer's currency?",
    answer:
      "Usually, yes. Showing prices in the customer's own currency, and charging in it where possible, reduces confusion and abandoned checkouts. Make clear whether taxes and duties are included.",
  },
  {
    question: "Do I need to handle taxes on international sales?",
    answer:
      "Often, yes. Many countries charge VAT or GST on digital and physical sales to their residents, sometimes from the first sale. Rules differ by country and product, so get advice from an accountant for the markets you sell to.",
  },
];

export default function Article() {
  return (
    <ArticleLayout
      post={post}
      cta={{
        heading: "Need international payments on your website?",
        text: "I build websites and online stores with payment gateways set up for your customers’ countries and currencies. Tell me where you sell.",
        whatsappMessage: whatsappMessages.webDevelopment,
      }}
    >
      <h2>Quick answer</h2>
      <p>
        To accept international payments on your website, use a gateway that supports{" "}
        <strong>cards and local payment methods in your customers’ currencies</strong>, such as Stripe, PayPal or a
        regional provider. Show prices in the customer’s currency, keep checkout on your site where possible, and check
        tax rules for each country. <strong>Indian businesses</strong> should note that <strong>Stripe is invite-only
        in India</strong>, so PayPal or Razorpay’s international payments are the usual alternatives.
      </p>

      <ArticleToC
        items={[
          { id: "gateways", label: "The main gateway options" },
          { id: "india", label: "If your business is in India" },
          { id: "checkout", label: "What a good international checkout needs" },
          { id: "tax", label: "Taxes, duties and compliance" },
          { id: "setup", label: "Setup checklist" },
          { id: "faq", label: "Frequently asked questions" },
        ]}
      />

      <h2 id="gateways">The main gateway options</h2>
      <ComparisonTable colA="Strengths" colB="Watch out for" rows={gatewayRows} note="Availability, fees and supported methods change. Check each provider's current pricing and country list before you choose." />
      <p>
        Fees typically combine a percentage and sometimes a fixed amount per transaction, plus currency conversion and
        cross-border charges. Compare the total cost on a typical order, not the headline rate.
      </p>

      <h2 id="india">If your business is in India</h2>
      <ul>
        <li>
          <strong>Stripe:</strong> new Indian businesses must request an invite. Existing active accounts continue to
          work.
        </li>
        <li>
          <strong>PayPal:</strong> widely used by Indian freelancers and exporters to receive payments from abroad.
        </li>
        <li>
          <strong>Razorpay and similar Indian gateways:</strong> excellent for domestic payments; international card
          payments typically need separate approval and extra documents.
        </li>
        <li>
          <strong>Export paperwork:</strong> payments from abroad come with purpose codes and documentation
          requirements. Your gateway and bank will tell you what they need.
        </li>
      </ul>

      <h2 id="checkout">What a good international checkout needs</h2>
      <ul>
        <li>Prices in local currency, with taxes and shipping shown before the last step</li>
        <li>Local payment methods where they matter (for example iDEAL in the Netherlands, UPI in India)</li>
        <li>Address fields that work for every country, not just yours</li>
        <li>Strong customer authentication (3-D Secure) handled smoothly</li>
        <li>Clear refund and delivery policies</li>
      </ul>
      <p>
        The full detail is in the{" "}
        <Link href="/blog/international-ecommerce-checkout-guide">international checkout solutions guide</Link>.
      </p>

      <h2 id="tax">Taxes, duties and compliance</h2>
      <p>
        Selling abroad can mean collecting VAT or GST for other countries, deciding who pays import duties for physical
        goods (DDP or DDU), and meeting data protection rules. This varies by country and product; an accountant who
        knows cross-border sales is worth the fee.
      </p>

      <h2 id="setup">Setup checklist</h2>
      <ol>
        <li>List the countries and currencies you’ll sell in.</li>
        <li>Check which gateways accept businesses from your country and support those markets.</li>
        <li>Compare total fees on a typical order.</li>
        <li>Complete business verification early: it can take days.</li>
        <li>Test payments in sandbox mode, including failures and refunds.</li>
        <li>Publish refund, delivery and privacy policies.</li>
      </ol>

      <ArticleFAQ faqs={faqs} />

      <p>
        Building an online store? Compare <Link href="/blog/shopify-vs-custom-ecommerce-website">Shopify vs a custom
        store</Link>, or see the <Link href="/services/web-development">Website Development service</Link>.
      </p>
    </ArticleLayout>
  );
}
