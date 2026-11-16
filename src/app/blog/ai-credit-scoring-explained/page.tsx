import type { Metadata } from "next";
import Link from "next/link";
import { pageMetadata } from "@/lib/metadata";
import { getBlogPost } from "@/data/blog";
import { ArticleLayout } from "@/components/blog/ArticleLayout";
import { ArticleToC } from "@/components/blog/ArticleToC";
import { ComparisonTable } from "@/components/blog/ArticleWidgets";
import { ArticleChecklist } from "@/components/blog/ArticleChecklist";

const slug = "ai-credit-scoring-explained";
const post = getBlogPost(slug)!;

export const metadata: Metadata = pageMetadata({
  title: post.title,
  description: post.description,
  path: `/blog/${slug}`,
  article: post,
  keywords: [
    "AI credit scoring",
    "machine learning credit scoring",
    "alternative credit data India",
    "CIBIL vs AI credit score",
    "Account Aggregator credit scoring",
    "algorithmic bias fintech",
    "RBI digital lending guidelines",
    "credit risk AI models",
  ],
});

const toc = [
  { id: "quick-answer", label: "Quick answer" },
  { id: "traditional-vs-ml", label: "Traditional scoring vs machine learning models" },
  { id: "alternative-data", label: "What alternative data feeds into AI credit models" },
  { id: "algorithmic-bias", label: "The danger of proxy discrimination and algorithmic bias" },
  { id: "explainability-problem", label: "The 'black box' problem and Explainable AI (XAI)" },
  { id: "rbi-and-dpdp", label: "The Indian regulatory landscape: RBI and DPDP Act" },
  { id: "evaluation-checklist", label: "Responsible AI credit scoring checklist" },
  { id: "faqs", label: "Frequently asked questions" },
];

const scoringComparisonRows = [
  {
    label: "Underlying Data Source",
    a: "Past formal debt repayments, credit card history, credit bureau records (e.g. CIBIL, Experian)",
    b: "Multi-dimensional alternative data: UPI velocity, cash flow, utility bills, GST filings, Account Aggregator",
  },
  {
    label: "Statistical Methodology",
    a: "Linear logistic regression with human-curated credit scorecards",
    b: "Non-linear machine learning ensembles (XGBoost, Random Forests, Neural Networks)",
  },
  {
    label: "Handling 'Thin-File' Applicants",
    a: "Rejects or penalizes New-To-Credit (NTC) individuals with zero prior debt history",
    b: "Predicts creditworthiness based on digital cash flows and financial habits",
  },
  {
    label: "Model Transparency",
    a: "High explainability; exact score deductions tied directly to specific missed payments",
    b: "Lower native explainability; complex feature interactions require specialized tools (e.g. SHAP values)",
  },
  {
    label: "Update Frequency",
    a: "Monthly bureau batch reporting from financial institutions",
    b: "Real-time or event-driven evaluation as financial transactions occur",
  },
];

const complianceChecklist = [
  {
    id: "dpdp-consent",
    label: "Unambiguous, purpose-limited user consent",
    detail: "Under the DPDP Act, borrowers must provide explicit consent for each specific data category accessed during credit appraisal.",
  },
  {
    id: "explainable-decisions",
    label: "Explainable AI (XAI) outputs for rejected applicants",
    detail: "Lenders must be able to explain the specific, actionable reasons behind an adverse credit decision rather than citing an opaque algorithm.",
  },
  {
    id: "bias-audits",
    label: "Regular demographic bias and disparity testing",
    detail: "Continuously audit credit models across gender, geographic pin codes, and socio-economic demographics to identify proxy discrimination.",
  },
  {
    id: "rbi-compliance",
    label: "Compliance with RBI Digital Lending Guidelines",
    detail: "Ensure all loan underwriting and disbursement remain under the direct governance of a regulated bank or NBFC, not an unlicensed technology partner.",
  },
  {
    id: "human-grievance",
    label: "Human-in-the-loop dispute and grievance redressal",
    detail: "Provide borrowers with a clear, accessible human appeals process if automated credit decisions contain erroneous or misattributed data.",
  },
];

export default function Article() {
  return (
    <ArticleLayout
      post={post}
      cta={{
        heading: "Developing fintech software or data-driven applications?",
        text: "I help companies build secure, compliant web applications with clean API integrations and robust data architecture. Let's talk about your technical requirements.",
      }}
    >
      <ArticleToC items={toc} />

      <h2 id="quick-answer">Quick answer</h2>
      <p>
        <strong>AI credit scoring</strong> uses machine learning algorithms (such as gradient-boosted
        trees and neural networks) to evaluate a borrower&apos;s creditworthiness. While traditional
        credit bureaus (like CIBIL or FICO) rely exclusively on past debt and credit card repayment
        history, AI credit models analyze <strong>alternative data</strong> &mdash; including digital
        cash-flow patterns via UPI, utility payment regularity, GST tax filings, and Account Aggregator
        financial records.
      </p>
      <p>
        This allows lenders to extend credit to millions of &ldquo;New-to-Credit&rdquo; (NTC) individuals
        and small businesses who lack a formal credit history. However, AI scoring introduces critical
        challenges: algorithmic bias (where algorithms unintentionally discriminate based on proxies
        like location or device type) and the &ldquo;black box&rdquo; problem, where neither the lender
        nor the borrower can easily explain why a loan was rejected.
      </p>

      <h2 id="traditional-vs-ml">Traditional scoring vs machine learning models</h2>
      <p>
        For decades, consumer lending relied on traditional bureau scoring models. If a young
        entrepreneur in Surat or a gig-economy delivery driver applied for a business loan, they were
        frequently rejected simply because they had never previously taken a bank loan. This circular
        dilemma &mdash; needing a credit history to get credit &mdash; locked millions out of the
        formal banking system.
      </p>
      <p>
        Machine learning models approach the problem differently:
      </p>
      <ComparisonTable
        colA="Traditional Bureau Scoring (CIBIL / Experian)"
        colB="Modern AI / Machine Learning Credit Models"
        rows={scoringComparisonRows}
        note="Modern underwriting increasingly relies on a hybrid model: checking bureau scores where they exist, augmented by alternative data to evaluate actual forward-looking cash-flow capacity."
      />

      <h2 id="alternative-data">What alternative data feeds into AI credit models</h2>
      <p>
        Instead of asking &ldquo;did this person repay a bank loan three years ago?&rdquo;, AI credit
        systems ask: &ldquo;does this person demonstrate consistent, responsible financial behaviour
        right now?&rdquo;
      </p>
      <p>
        In modern fintech ecosystems &mdash; particularly in India &mdash; key alternative data signals
        include:
      </p>
      <ul>
        <li>
          <strong>Cash flow &amp; transaction velocity via Account Aggregator (AA):</strong> The
          RBI-regulated Account Aggregator framework allows users to securely share digitally signed
          bank statements. Algorithms inspect daily closing balances, cash inflow stability, and
          overdraft occurrences without human loan officers having to manually read PDFs.
        </li>
        <li>
          <strong>Merchant UPI transaction patterns:</strong> For small business owners (MSMEs),
          daily QR-code payment volumes, customer ticket sizes, and refund frequencies serve as a real-time
          proxy for business health.
        </li>
        <li>
          <strong>GST &amp; invoicing history:</strong> In B2B lending, verifying automated Goods and
          Services Tax filings confirms genuine commercial revenue, seasonal demand patterns, and
          client retention.
        </li>
        <li>
          <strong>Utility &amp; recurring bill commitments:</strong> Consistent, on-time payments for
          electricity, broadband, and telecom services indicate discipline in managing recurring
          financial obligations.
        </li>
      </ul>

      <h2 id="algorithmic-bias">The danger of proxy discrimination and algorithmic bias</h2>
      <p>
        While machine learning models can expand financial inclusion, they carry an insidious risk:
        <strong>proxy discrimination</strong>.
      </p>
      <p>
        Machine learning models are mathematical pattern detectors. Even if a lender explicitly excludes
        protected characteristics (such as gender, religion, caste, or age) from the training data, the
        model can easily discover secondary variables that correlate heavily with those attributes:
      </p>
      <ul>
        <li>
          <strong>Geographic pin codes:</strong> An algorithm might correlate specific neighbourhoods or
          Tier-4 town postal codes with higher default rates due to historical lack of banking infrastructure,
          effectively redlining entire communities.
        </li>
        <li>
          <strong>Device metadata:</strong> Some predatory digital lending models historically parsed
          smartphones for battery charging habits, phone models, or typing speeds. Such proxies often
          reflect socio-economic background rather than true willingness to repay debt.
        </li>
        <li>
          <strong>Network effects:</strong> Evaluating the credit score of an applicant&apos;s contacts
          or social connections penalizes borrowers born into economically disadvantaged circles.
        </li>
      </ul>

      <h2 id="explainability-problem">The &apos;black box&apos; problem and Explainable AI (XAI)</h2>
      <p>
        Deep learning neural networks and complex gradient-boosted ensembles operate across hundreds of
        interconnected mathematical weights. When an algorithm rejects a loan applicant, traditional
        software cannot easily pinpoint a single human-readable reason.
      </p>
      <p>
        This creates serious legal and ethical hurdles:
      </p>
      <ul>
        <li>
          <strong>Right to explanation:</strong> Regulators globally require lenders to give borrowers
          an adverse action notice detailing specifically why their application was declined (e.g.,
          &ldquo;debt-to-income ratio too high&rdquo; vs. &ldquo;model output was 0.42&rdquo;).
        </li>
        <li>
          <strong>Explainable AI frameworks (XAI):</strong> To solve this, financial institutions deploy
          interpretability tools like <strong>SHAP (SHapley Additive exPlanations)</strong> and
          <strong>LIME</strong>. These mathematical tools dissect ensemble models to reveal exactly how
          much each specific data feature (e.g., utility payment consistency vs. recent balance drops)
          contributed to the final approval or rejection.
        </li>
      </ul>

      <h2 id="rbi-and-dpdp">The Indian regulatory landscape: RBI and DPDP Act</h2>
      <p>
        In India, digital credit scoring operates under strict regulatory oversight from the Reserve
        Bank of India (RBI):
      </p>
      <ul>
        <li>
          <strong>RBI Digital Lending Guidelines:</strong> The central bank strictly prohibits
          invasive data harvesting. Mobile lending apps cannot access a borrower&apos;s contact list,
          call logs, or location data. All data access must be minimal, relevant, and with explicit
          one-time consent.
        </li>
        <li>
          <strong>Lending Service Providers (LSPs):</strong> Technology platforms providing credit
          scores are classified as LSPs and must partner with regulated banks or NBFCs. The ultimate
          legal responsibility for credit appraisal and fair treatment remains strictly with the
          licensed financial institution.
        </li>
        <li>
          <strong>The Digital Personal Data Protection (DPDP) Act:</strong> Imposes strict
          &ldquo;purpose limitation&rdquo; &mdash; data collected to assess a loan cannot be secretly
          re-purposed to train unrelated marketing models or shared with unapproved third-party data brokers.
        </li>
      </ul>

      <h2 id="evaluation-checklist">Responsible AI credit scoring checklist</h2>
      <ArticleChecklist
        title="Responsible AI Credit Underwriting Checklist"
        items={complianceChecklist}
      />

      <h2 id="faqs">Frequently asked questions</h2>

      <h3>Does every bank use AI to decide loans?</h3>
      <p>
        No. Most major traditional banks continue to rely primarily on standard credit bureau scores
        (like CIBIL in India) paired with formal salary slips and audited tax returns. AI and alternative
        data models are predominantly used by digital fintechs, neo-banks, and Non-Banking Financial
        Companies (NBFCs) specifically targeting underserved, gig-economy, or MSME customer segments.
      </p>

      <h3>Can a machine learning credit model be biased even if programmed not to be?</h3>
      <p>
        Yes. In fact, that is the most common form of algorithmic bias. The algorithm does not know
        demographic labels, but it identifies indirect proxies (such as geographic location, mobile app
        usage patterns, or regional shopping habits) that strongly correlate with socio-economic or
        demographic categories, leading to unintentional discrimination.
      </p>

      <h3>How can I improve my alternative credit profile?</h3>
      <p>
        Maintain steady digital cash inflows through a single primary bank account, ensure regular
        reconciliation of your business transactions via UPI, settle utility and telecom bills promptly,
        and utilize RBI-regulated Account Aggregator platforms to provide verified data directly to
        prospective lenders.
      </p>

      <p>
        To understand how digital identity ties into financial onboarding, read our explainer on{" "}
        <Link href="/blog/digital-identity-verification-explained">
          digital identity verification, KYC, and passkeys
        </Link>
        {" "}or learn about{" "}
        <Link href="/blog/embedded-finance-explained">
          embedded finance and digital lending platforms
        </Link>
        .
      </p>
    </ArticleLayout>
  );
}
