import type { Metadata } from "next";
import Link from "next/link";
import { pageMetadata } from "@/lib/metadata";
import { getBlogPost } from "@/data/blog";
import { ArticleLayout } from "@/components/blog/ArticleLayout";
import { ArticleToC } from "@/components/blog/ArticleToC";
import { ComparisonTable } from "@/components/blog/ArticleWidgets";

const slug = "embedded-finance-explained";
const post = getBlogPost(slug)!;

export const metadata: Metadata = pageMetadata({
  title: post.title,
  description: post.description,
  path: `/blog/${slug}`,
  article: post,
  keywords: [
    "embedded finance",
    "Banking as a Service",
    "embedded payments",
    "fintech APIs",
    "Stripe Treasury",
    "embedded lending",
    "BaaS platform",
    "embedded finance India",
  ],
});

const toc = [
  { id: "quick-answer", label: "Quick answer" },
  { id: "three-types", label: "The 3 types of embedded finance" },
  { id: "why-apps-become-platforms", label: "Why apps are becoming financial platforms" },
  { id: "how-it-is-built", label: "How it is built without a bank licence" },
  { id: "real-examples", label: "Real business examples" },
  { id: "risks-and-limits", label: "Risks, limits, and what to watch out for" },
  { id: "decision-framework", label: "Is embedded finance right for your platform?" },
  { id: "faqs", label: "Frequently asked questions" },
];

const embeddedVsTraditionalRows = [
  {
    label: "Where payment processing lives",
    a: "Separate payment gateway (redirect or iframe)",
    b: "Native checkout experience, never leaving the app",
  },
  {
    label: "Where working capital comes from",
    a: "External bank — separate application, separate interface",
    b: "In-app lending offer, pre-approved based on platform data",
  },
  {
    label: "Where insurance is purchased",
    a: "Separate insurer — separate journey",
    b: "Offered at point of need within the product workflow",
  },
  {
    label: "Revenue model",
    a: "Software subscription only",
    b: "Software + interchange fees + lending yield + insurance referral fees",
  },
  {
    label: "User experience",
    a: "Multiple accounts, logins, and dashboards",
    b: "Single platform handles all financial needs",
  },
  {
    label: "Data advantage",
    a: "Limited — platform sees only platform activity",
    b: "Full operational + financial picture — better underwriting and product decisions",
  },
  {
    label: "Time to implement",
    a: "N/A — no financial features",
    b: "Days to weeks via API — no bank charter required",
  },
];

export default function Article() {
  return (
    <ArticleLayout
      post={post}
      cta={{
        heading: "Adding payments or financial features to your platform?",
        text: "I build financial integrations for SaaS platforms and marketplaces — payment processing, payout flows, and embedded financial features using Stripe and similar infrastructure. Let's discuss what you need.",
      }}
    >
      <ArticleToC items={toc} />

      <h2 id="quick-answer">Quick answer</h2>
      <p>
        Embedded finance is the integration of financial services — payments, lending, insurance,
        banking — directly into non-financial applications. When a freelance invoicing platform
        offers instant payouts, when a field-service SaaS gives contractors access to working
        capital, or when an e-commerce platform lets sellers open a business account without
        leaving the dashboard, that is embedded finance.
      </p>
      <p>
        It has become mainstream because financial infrastructure providers like Stripe, Razorpay,
        and others have made it possible to add banking-grade financial features to any
        application via API — without obtaining a banking licence. What previously required an
        18-month regulatory process and significant capital can now be deployed in weeks.
      </p>

      <h2 id="three-types">The 3 types of embedded finance</h2>

      <h3>1. Embedded payments</h3>
      <p>
        The most common and most mature form. Instead of redirecting users to a payment gateway,
        the checkout experience is native to the application. The user never leaves the platform
        to pay. Examples: in-app purchases, one-click checkout, stored payment methods, automatic
        recurring billing.
      </p>
      <p>
        In India, this includes UPI integration directly within apps — when you pay for an order
        inside Swiggy or book a ticket inside MakeMyTrip without being redirected to a separate
        payment page, that is embedded payments built on UPI rails.
      </p>

      <h3>2. Embedded lending</h3>
      <p>
        Working capital and credit offered inside the platform the borrower already uses to run
        their business. The platform already has rich data on the business — transaction history,
        revenue patterns, inventory, customer behaviour — which makes underwriting faster and
        more accurate than a traditional bank that sees only bank statements.
      </p>
      <p>
        A field-service software company that processes millions of invoices for plumbers and
        electricians can offer those contractors a cash advance against outstanding invoices,
        pre-approved instantly, with repayment automatically deducted from future payments
        processed through the platform. No separate bank application, no weeks of review.
      </p>

      <h3>3. Embedded banking and accounts</h3>
      <p>
        Business accounts, cards, and treasury services built directly into a platform.
        Stripe Treasury, for example, allows SaaS platforms to offer their business customers
        an FDIC-insured business account that sits inside the platform dashboard. The customer
        can hold funds, pay vendors, and issue team spending cards — all within the software
        they use to run their business. The platform is the interface; the actual banking is
        provided by a licensed partner bank behind the scenes.
      </p>

      <h2 id="why-apps-become-platforms">Why apps are becoming financial platforms</h2>

      <h3>The revenue ceiling on subscriptions</h3>
      <p>
        Software subscription revenue has natural limits. Once you have captured the addressable
        market willing to pay your subscription price, growth slows. Financial services change
        this arithmetic significantly. A SaaS company earning ₹500 per month per business in
        subscription revenue might earn ₹2,000–5,000 per month per business in interchange
        fees, lending yield, and insurance referrals once it embeds financial services.
        In many mature embedded finance deployments, financial product revenue has overtaken
        subscription revenue as the primary income source.
      </p>

      <h3>The data advantage</h3>
      <p>
        A software platform that processes a business&apos;s daily operations — invoices,
        inventory, bookings, payments — has an informational advantage over any external
        bank. It can see revenue in real time, spot seasonal patterns, identify growing
        businesses before they appear in credit bureau data, and detect financial stress early.
        This data advantage allows platforms to underwrite lending risk more accurately and
        to make pre-approved offers that feel useful rather than intrusive.
      </p>

      <h3>The &ldquo;never leave the app&rdquo; principle</h3>
      <p>
        Every time a user leaves your application to complete a financial task — paying an invoice,
        applying for a loan, buying insurance — there is a risk they do not come back. Embedding
        financial services eliminates these exit points. The user stays in the platform, the
        platform retains the relationship, and the data generated by the financial transaction
        flows back into the platform&apos;s data model.
      </p>

      <h2 id="how-it-is-built">How it is built without a bank licence</h2>
      <p>
        Embedded finance is possible for most software platforms because of a category of
        companies called Banking-as-a-Service (BaaS) providers. These companies hold the
        banking licences, manage the regulatory compliance, and handle the financial
        infrastructure — exposing the capabilities to developers via API.
      </p>

      <h3>The layered structure</h3>
      <p>
        The typical embedded finance stack has three layers:
      </p>
      <ol>
        <li>
          <strong>Licensed financial institution</strong> — a regulated bank or NBFC that
          actually holds customer funds, issues cards, and is accountable to regulators. The
          customer may never know this entity&apos;s name.
        </li>
        <li>
          <strong>BaaS infrastructure provider</strong> — companies like Stripe (globally),
          Razorpay (India), or Setu (India, acquired by Pine Labs) that sit between the licensed
          institution and the software platform, providing APIs that abstract away the regulatory
          and technical complexity.
        </li>
        <li>
          <strong>The software platform</strong> — your application. You call the BaaS
          provider&apos;s APIs to offer financial features to your users. You are responsible
          for the user experience and for ensuring the features are used appropriately.
        </li>
      </ol>

      <h3>Key API capabilities</h3>
      <p>
        Stripe&apos;s embedded finance stack illustrates the range of what is available:
      </p>
      <ul>
        <li>
          <strong>Stripe Connect</strong> — enables marketplaces and platforms to manage
          multi-party payments and payouts. When a freelance marketplace collects payment from
          a client and distributes it to multiple freelancers, that is Connect.
        </li>
        <li>
          <strong>Stripe Treasury</strong> — allows platforms to offer business accounts
          (backed by partner banks) with funds held on the platform, ACH transfers, and
          spending cards.
        </li>
        <li>
          <strong>Stripe Capital</strong> — data-driven lending for platform users. The
          platform shares transaction data; Stripe Capital makes lending offers and handles
          repayment automatically through the payment flow.
        </li>
        <li>
          <strong>Stripe Issuing</strong> — allows platforms to create and manage physical
          or virtual payment cards branded to the platform.
        </li>
      </ul>
      <p>
        In India, Razorpay Route, Setu&apos;s Account Aggregator APIs, and RBI-regulated
        payment aggregator frameworks provide similar building blocks, though the specific
        regulatory requirements differ from US or EU implementations.
      </p>

      <h2 id="real-examples">Real business examples</h2>

      <h3>Field service software (global example)</h3>
      <p>
        A platform used by plumbers and electricians to manage jobs, invoices, and customer
        records. By adding embedded payments, customers can pay invoices directly in the
        platform. By adding embedded lending via Stripe Capital or similar, contractors can
        access working capital based on their invoicing history — without applying to a bank
        separately. The platform earns a fee on each lending product without becoming a lender
        itself.
      </p>

      <h3>Freelance invoicing platform (India-relevant)</h3>
      <p>
        A platform used by Indian freelancers to send invoices and track payments. By
        integrating UPI and instant payout APIs, freelancers can receive payments from clients
        immediately rather than waiting for bank transfers. By integrating Account Aggregator
        APIs, the platform can offer income verification for GST filings or lending applications
        without the freelancer manually downloading bank statements.
      </p>

      <h3>E-commerce marketplace</h3>
      <p>
        A marketplace that processes seller payments can offer sellers a business account
        within the marketplace dashboard, instant payouts from sales rather than weekly
        settlement, a co-branded debit card for business expenses, and working capital advances
        based on sales history. Each of these is a financial product, each generates revenue,
        and none requires the marketplace to become a licensed financial institution.
      </p>

      <h2 id="risks-and-limits">Risks, limits, and what to watch out for</h2>

      <ComparisonTable
        colA="Opportunity"
        colB="Risk / Limitation"
        rows={[
          {
            label: "New revenue streams",
            a: "Interchange, lending yield, insurance referrals can exceed subscription revenue",
            b: "Revenue is variable and depends on user adoption of financial products",
          },
          {
            label: "Regulatory scope",
            a: "BaaS providers handle most compliance — no bank licence needed",
            b: "Platforms still have compliance obligations: KYC, AML, data protection, consumer protection",
          },
          {
            label: "Geographic expansion",
            a: "Financial APIs available across many markets",
            b: "Regulatory fragmentation is severe — what is permitted in India may differ significantly from US or EU",
          },
          {
            label: "Data advantage for underwriting",
            a: "Platform data enables better lending decisions",
            b: "Using customer data for financial underwriting requires explicit consent and compliance with DPDP Act, GDPR, etc.",
          },
          {
            label: "Partner bank dependency",
            a: "No licence needed — use a partner bank",
            b: "If the partner bank or BaaS provider exits the market or faces regulatory action, your financial features may be disrupted",
          },
        ]}
        note="Consult a qualified legal and compliance adviser before launching financial products on your platform. Regulatory requirements vary significantly by geography and product type."
      />

      <h3>Important compliance considerations for Indian platforms</h3>
      <p>
        In India, adding financial features to a platform triggers regulatory obligations that
        vary by product type. Collecting payments requires registration as a Payment Aggregator
        under RBI guidelines. Offering lending products (even via a partner NBFC) may require
        a Digital Lending registration and compliance with RBI&apos;s Digital Lending Guidelines.
        Handling customer financial data under the Account Aggregator framework requires
        registration as a Financial Information User (FIU). None of these are prohibitive, but
        they require planning, legal review, and ongoing compliance — they are not achieved by
        calling an API.
      </p>

      <h2 id="decision-framework">Is embedded finance right for your platform?</h2>
      <p>
        Embedded finance is not right for every platform. Consider these questions before
        committing to the investment:
      </p>
      <ul>
        <li>
          <strong>Do your users already have financial needs connected to the platform&apos;s
          core function?</strong> If the answer is yes — they receive payments through your
          platform, they need working capital to deliver services on your platform, they have
          insurance needs related to activities on your platform — embedded finance adds
          genuine value. If the financial need is unrelated to the platform, the proposition
          is weaker.
        </li>
        <li>
          <strong>Do you have sufficient transaction data to underwrite risk or personalise
          offers?</strong> Embedded lending and financial products work best when the platform
          has data that makes the offer better than what a bank could make independently.
        </li>
        <li>
          <strong>Do you have the compliance and operations capacity to run financial
          products?</strong> Financial products require customer support for financial
          queries, dispute resolution, and regulatory reporting. This is different from
          supporting software features.
        </li>
        <li>
          <strong>Have you validated that your users want these features?</strong> Embedded
          finance adds technical and operational complexity. Confirm user demand before
          building — talking to 20 users who explicitly say they would use a financial feature
          is worth more than a market research report.
        </li>
      </ul>

      <h2 id="faqs">Frequently asked questions</h2>

      <h3>What is embedded finance?</h3>
      <p>
        Embedded finance is the integration of financial services — payments, lending, insurance,
        banking accounts — directly into non-financial software applications, so users never
        need to leave the application to access those services. It is made possible by
        Banking-as-a-Service providers that expose financial infrastructure via API.
      </p>

      <h3>How do apps offer banking without being a bank?</h3>
      <p>
        Through a structure called Banking-as-a-Service. A licensed bank or NBFC holds the
        regulatory permissions and customer funds. A BaaS infrastructure provider (like Stripe
        or Razorpay) wraps those capabilities in developer APIs. The software platform calls
        those APIs to offer banking features to its users. The platform never holds customer
        funds directly or takes on the regulatory obligations of a licensed bank — though it
        does take on some compliance responsibilities related to KYC and data handling.
      </p>

      <h3>What is Stripe Treasury?</h3>
      <p>
        Stripe Treasury is an API product that allows software platforms to offer their business
        customers a financial account — the ability to hold funds, send and receive payments,
        and earn yield on balances — built into the platform&apos;s own dashboard. The underlying
        banking is provided by Stripe&apos;s partner banks; Stripe handles the infrastructure;
        the platform provides the user interface and experience.
      </p>

      <h3>Can an Indian SaaS platform offer embedded lending?</h3>
      <p>
        Yes, but with regulatory requirements. Embedded lending in India typically involves
        partnering with a registered Non-Banking Financial Company (NBFC) or bank, with the
        platform acting as a Lending Service Provider (LSP) under RBI&apos;s Digital Lending
        Guidelines. The platform facilitates the loan offer and application; the NBFC or bank
        underwrites and disburses. This requires registration, a digital lending agreement,
        and compliance with RBI&apos;s fair practice code. Consult a qualified fintech legal
        adviser before launching.
      </p>

      <h3>Is embedded finance the same as fintech?</h3>
      <p>
        Not exactly. Fintech (financial technology) is a broad category that includes companies
        whose primary business is financial services, delivered through technology — such as
        digital banks, payments companies, or investment platforms. Embedded finance refers
        specifically to financial services offered as a secondary feature within a non-financial
        application — when a healthcare platform offers health insurance, or a logistics platform
        offers invoice financing. The financial service is embedded into a non-financial
        product.
      </p>

      <p>
        For context on how AI is intersecting with payments specifically, see{" "}
        <Link href="/blog/ai-agent-payment-security">
          AI agent payment security
        </Link>
        {" "}and{" "}
        <Link href="/blog/upi-merchant-charges-explained">
          UPI merchant charges explained
        </Link>
        .
      </p>
    </ArticleLayout>
  );
}
