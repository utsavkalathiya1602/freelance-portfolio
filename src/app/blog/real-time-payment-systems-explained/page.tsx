import type { Metadata } from "next";
import Link from "next/link";
import { pageMetadata } from "@/lib/metadata";
import { getBlogPost } from "@/data/blog";
import { ArticleLayout } from "@/components/blog/ArticleLayout";
import { ArticleToC } from "@/components/blog/ArticleToC";
import { ComparisonTable } from "@/components/blog/ArticleWidgets";
import { ArticleChecklist } from "@/components/blog/ArticleChecklist";

const slug = "real-time-payment-systems-explained";
const post = getBlogPost(slug)!;

export const metadata: Metadata = pageMetadata({
  title: post.title,
  description: post.description,
  path: `/blog/${slug}`,
  article: post,
  keywords: [
    "real time payment systems explained",
    "UPI vs IMPS vs NEFT",
    "how payment rails work",
    "NPCI payment switch",
    "deferred net settlement vs RTGS",
    "failed payment reconciliation",
    "FedNow vs UPI",
    "digital payment architecture",
  ],
});

const toc = [
  { id: "quick-answer", label: "Quick answer" },
  { id: "what-is-real-time", label: "What 'real-time' payment actually means" },
  { id: "the-three-indian-rails", label: "UPI vs IMPS vs NEFT: architecture breakdown" },
  { id: "settlement-mechanics", label: "How money actually settles: DNS vs RTGS" },
  { id: "why-payments-fail", label: "Why real-time transactions fail and how they reconcile" },
  { id: "global-parallels", label: "Global parallels: FedNow, Faster Payments, and Pix" },
  { id: "developer-checklist", label: "Payment integration reliability checklist" },
  { id: "faqs", label: "Frequently asked questions" },
];

const railsComparisonRows = [
  {
    label: "Governing / Operating Authority",
    a: "National Payments Corporation of India (NPCI)",
    b: "NPCI (Immediate Payment Service)",
    c: "Reserve Bank of India (RBI)",
  },
  {
    label: "Settlement Architecture",
    a: "Real-time payment messaging with multilateral Deferred Net Settlement (DNS)",
    b: "Real-time individual message processing with scheduled bank settlement batches",
    c: "Batch-wise Deferred Net Settlement in 30-minute intervals round-the-clock",
  },
  {
    label: "Transfer Speed to Beneficiary",
    a: "Instant (1–3 seconds)",
    b: "Instant (1–5 seconds)",
    c: "Processed within current 30-minute batch window",
  },
  {
    label: "Primary Identifier Used",
    a: "Virtual Payment Address (VPA / UPI ID), mobile number, or QR code",
    b: "Bank Account Number + IFSC, or Mobile Number + MMID",
    c: "Bank Account Number + IFSC Code",
  },
  {
    label: "Standard Transaction Limit",
    a: "₹1,00,000 per transaction (up to ₹5,00,000 for verified hospitals, education, IPOs)",
    b: "Up to ₹5,00,000 per transaction",
    c: "No centralized upper ceiling (subject to individual bank online limits)",
  },
  {
    label: "Primary Use Case",
    a: "Everyday retail P2P, in-app checkouts, and merchant QR scanning",
    b: "Urgent mid-tier account transfers without mobile UPI apps",
    c: "Structured corporate transfers, vendor invoices, loan disbursements, bulk payroll",
  },
];

const reliabilityChecklist = [
  {
    id: "idempotency-keys",
    label: "Implement unique idempotency keys on payment requests",
    detail: "Prevent duplicate charges when network timeouts occur by tagging every payment API call with a unique UUID.",
  },
  {
    id: "webhook-verification",
    label: "Validate cryptographic webhook signatures",
    detail: "Never mark an order as paid based solely on client-side browser redirects. Rely on cryptographically signed server-to-server webhooks.",
  },
  {
    id: "reconciliation-cron",
    label: "Automate automated batch reconciliation crons",
    detail: "Schedule automated background jobs that cross-reference payment gateway logs against internal database transaction statuses.",
  },
  {
    id: "auto-reversal-handling",
    label: "Graceful handling for 'Pending / In-Progress' states",
    detail: "Design user interfaces to clearly communicate pending status without prompting the customer to immediately re-attempt the charge.",
  },
  {
    id: "status-polling-fallback",
    label: "Server-side transaction status polling fallback",
    detail: "If webhooks are delayed by upstream bank outages, actively poll the payment aggregator status API before cancelling transactions.",
  },
];

export default function Article() {
  return (
    <ArticleLayout
      post={post}
      cta={{
        heading: "Planning a website or web application?",
        text: "I build websites and web applications with React.js, Node.js, Express.js and MongoDB or PostgreSQL. Tell me what you're planning and I'll suggest a practical scope.",
      }}
    >
      <ArticleToC items={toc} />

      <h2 id="quick-answer">Quick answer</h2>
      <p>
        A <strong>real-time payment system</strong> is an interbank infrastructure that executes
        payment validation, routing, and beneficiary account crediting within seconds, operating
        24/7/365 without cut-off windows.
      </p>
      <p>
        In India, three major rails handle electronic fund transfers with distinct technical architectures:
      </p>
      <ul>
        <li>
          <strong>UPI (Unified Payments Interface):</strong> Mobile-first, abstraction-layer payment rail
          operated by NPCI that settles retail transactions in seconds using Virtual Payment Addresses (VPAs)
          and QR codes.
        </li>
        <li>
          <strong>IMPS (Immediate Payment Service):</strong> Core account-to-account instant transfer rail
          managed by NPCI, designed for urgent transfers up to &#8377;5 Lakh using account numbers and IFSC
          codes.
        </li>
        <li>
          <strong>NEFT (National Electronic Funds Transfer):</strong> Central-bank system operated directly
          by the RBI that processes transfers in half-hourly batches, ideal for high-value corporate payroll
          and vendor invoices.
        </li>
      </ul>

      <h2 id="what-is-real-time">What &apos;real-time&apos; payment actually means</h2>
      <p>
        To consumers, &ldquo;real-time&rdquo; feels like digital cash hopping instantly from one phone
        to another. But beneath the surface, real-time payment systems decouple the{" "}
        <strong>payment instruction</strong> from the <strong>interbank financial settlement</strong>.
      </p>
      <p>
        When you scan a UPI QR code at a grocery store:
      </p>
      <ol>
        <li>Your payment app contacts your issuing bank to authenticate your UPI PIN.</li>
        <li>The NPCI central switch routes the authorization message to the merchant&apos;s bank.</li>
        <li>The merchant&apos;s bank confirms receipt and credits the merchant&apos;s ledger balance.</li>
        <li>Both phones buzz with a confirmation tone &mdash; all completed in under 2 seconds.</li>
      </ol>
      <p>
        However, the actual physical money has not yet moved between the two banks. That interbank
        clearing happens later during scheduled net settlement batches managed by the Reserve Bank of India.
      </p>

      <h2 id="the-three-indian-rails">UPI vs IMPS vs NEFT: architecture breakdown</h2>
      <p>
        Understanding how each rail operates clarifies which system to select for specific business
        and application use cases:
      </p>
      <div className="my-8 overflow-hidden rounded-2xl border border-line">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[580px] border-collapse text-sm">
            <thead>
              <tr className="bg-ink">
                <th className="px-5 py-3.5 text-left font-semibold text-white">Dimension</th>
                <th className="px-5 py-3.5 text-left font-semibold text-lime">UPI</th>
                <th className="px-5 py-3.5 text-left font-semibold text-lime">IMPS</th>
                <th className="px-5 py-3.5 text-left font-semibold text-lime">NEFT</th>
              </tr>
            </thead>
            <tbody>
              {railsComparisonRows.map((row, i) => (
                <tr key={i} className={i % 2 === 0 ? "bg-white" : "bg-stone/50"}>
                  <td className="px-5 py-3 font-medium text-ink">{row.label}</td>
                  <td className="px-5 py-3 text-muted">{row.a}</td>
                  <td className="px-5 py-3 text-muted">{row.b}</td>
                  <td className="px-5 py-3 text-muted">{row.c}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <h2 id="settlement-mechanics">How money actually settles: DNS vs RTGS</h2>
      <p>
        Electronic funds transfer systems generally rely on two core settlement models:
      </p>

      <h3>1. Deferred Net Settlement (DNS) &mdash; UPI &amp; NEFT</h3>
      <p>
        Instead of moving money across central bank accounts for every single &#8377;20 chai payment,
        the system tallies all debits and credits between Bank A and Bank B over a designated window.
        At the end of the settlement cycle, only the net difference is transferred through the
        Reserve Bank of India&apos;s settlement accounts.
      </p>
      <p>
        NEFT runs explicit 48 half-hourly batches across every 24-hour cycle. UPI uses high-frequency
        multilateral deferred net settlement throughout the day, enabling millions of micro-transactions
        without overwhelming interbank settlement ledgers.
      </p>

      <h3>2. Real-Time Gross Settlement (RTGS)</h3>
      <p>
        In contrast to net batching, RTGS settles each high-value transaction individually and
        immediately across central bank records with zero batching. In India, RTGS is utilized for
        transfers typically above &#8377;2,00,000 where settlement finality cannot tolerate counterparty
        credit risk.
      </p>

      <h2 id="why-payments-fail">Why real-time transactions fail and how they reconcile</h2>
      <p>
        Because real-time networks coordinate multiple independent servers across different banks,
        network latency or server timeouts can cause distributed state mismatches:
      </p>
      <ul>
        <li>
          <strong>The &ldquo;Debited but not credited&rdquo; state:</strong> If your bank debits your
          account but the beneficiary bank&apos;s server times out during confirmation, the transaction
          enters a &ldquo;Pending&rdquo; status.
        </li>
        <li>
          <strong>NPCI Auto-Reversal &amp; T+1 turnaround rules:</strong> RBI mandates strict auto-reversal
          timelines. If a transaction fails to clear, funds must be credited back to the customer&apos;s
          account within stipulated turnaround windows (failing which the bank incurs daily statutory
          compensation penalties).
        </li>
        <li>
          <strong>Idempotency in API design:</strong> For software developers building checkout systems,
          integrating payment aggregators requires sending unique <code>idempotency_key</code> headers
          with every API request. This guarantees that if a network glitch causes a payment retry, the
          customer is not charged twice.
        </li>
      </ul>
      <p>
        For business owners interested in commercial payment fees, read our breakdown of{" "}
        <Link href="/blog/upi-merchant-charges-explained">
          UPI merchant charges and MDR regulations
        </Link>
        .
      </p>

      <h2 id="global-parallels">Global parallels: FedNow, Faster Payments, and Pix</h2>
      <p>
        India&apos;s UPI is globally recognized, but similar national real-time payment rails operate
        worldwide:
      </p>
      <ul>
        <li>
          <strong>FedNow (United States):</strong> Launched by the Federal Reserve to provide 24/7/365
          gross settlement rails for US financial institutions, modernizing beyond traditional ACH delays.
        </li>
        <li>
          <strong>Faster Payments Service (United Kingdom):</strong> Pioneer real-time rail established
          in 2008, supporting instant 24/7 retail and corporate account transfers across the UK.
        </li>
        <li>
          <strong>Pix (Brazil):</strong> Governed directly by the Central Bank of Brazil, Pix revolutionized
          Latin American digital payments with mandatory bank participation, QR-code ubiquity, and massive
          consumer adoption mirroring UPI&apos;s trajectory.
        </li>
      </ul>

      <h2 id="developer-checklist">Payment integration reliability checklist</h2>
      <ArticleChecklist
        title="Payment Rail Integration Checklist"
        items={reliabilityChecklist}
      />

      <h2 id="faqs">Frequently asked questions</h2>

      <h3>Why is there a limit on UPI transactions?</h3>
      <p>
        NPCI caps standard UPI transactions at &#8377;1 Lakh per transaction (with higher caps up to
        &#8377;5 Lakh for verified categories like hospital bills, educational fees, and IPO investments)
        to manage fraud risks and limit the systemic liability of instant, phone-based authorization.
        For higher-value transfers, businesses use IMPS, NEFT, or RTGS.
      </p>

      <h3>Is IMPS safer than UPI?</h3>
      <p>
        Both systems utilize the same high-security NPCI core switching architecture and two-factor
        authentication. UPI provides greater privacy because you share a Virtual Payment Address (e.g.,
        <code>name@upi</code>) or scan a QR code rather than disclosing your raw bank account number and
        IFSC code.
      </p>

      <h3>How does UPI handle offline or slow internet transactions?</h3>
      <p>
        NPCI developed lightweight protocols like UPI 123Pay (for feature phones using IVR or sound-wave
        technology) and UPI Lite (an on-device localized wallet for small payments under &#8377;500 that
        does not ping core bank servers in real time), reducing server load during peak shopping hours.
      </p>

      <p>
        To learn how AI agents are beginning to transact over these modern payment rails, read{" "}
        <Link href="/blog/ai-agent-payment-security">
          AI agent payment security and autonomous purchases
        </Link>
        {" "}or explore our technical guide on{" "}
        <Link href="/blog/stablecoin-payments-vs-bank-transfers">
          stablecoin payments vs traditional bank transfers
        </Link>
        .
      </p>
    </ArticleLayout>
  );
}
