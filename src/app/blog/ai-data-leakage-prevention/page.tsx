import type { Metadata } from "next";
import Link from "next/link";
import { pageMetadata } from "@/lib/metadata";
import { getBlogPost } from "@/data/blog";
import { ArticleLayout } from "@/components/blog/ArticleLayout";
import { ArticleToC } from "@/components/blog/ArticleToC";
import { ComparisonTable } from "@/components/blog/ArticleWidgets";
import { ArticleChecklist } from "@/components/blog/ArticleChecklist";

const slug = "ai-data-leakage-prevention";
const post = getBlogPost(slug)!;

export const metadata: Metadata = pageMetadata({
  title: post.title,
  description: post.description,
  path: `/blog/${slug}`,
  article: post,
  keywords: [
    "AI data leakage",
    "ChatGPT data privacy",
    "Copilot data leakage",
    "shadow AI",
    "enterprise AI security",
    "AI acceptable use policy",
    "protect business data AI",
    "DPDP Act AI compliance",
  ],
});

const toc = [
  { id: "quick-answer", label: "Quick answer" },
  { id: "three-pathways", label: "3 ways data enters AI systems" },
  { id: "shadow-ai", label: "The shadow AI problem" },
  { id: "consumer-vs-enterprise", label: "Consumer vs enterprise AI: what is actually different" },
  { id: "five-protection-steps", label: "5 practical protection steps" },
  { id: "data-protection-checklist", label: "Data protection checklist" },
  { id: "faqs", label: "Frequently asked questions" },
];

const tierComparisonRows = [
  {
    label: "Data retention for model training",
    a: "May be retained and used for training — check each tool's current policy for your subscription tier",
    b: "Explicitly excluded from training under a signed Data Processing Agreement",
  },
  {
    label: "Data isolation",
    a: "Shared infrastructure with other users",
    b: "Tenant-isolated — your data is not mixed with other organisations",
  },
  {
    label: "Access controls",
    a: "Personal login — no SSO or organisation-wide MFA enforcement",
    b: "Enforced SSO, MFA, and admin-controlled user management",
  },
  {
    label: "Compliance documentation",
    a: "Limited — standard privacy policy only",
    b: "SOC 2, ISO 27001, GDPR DPA, and other certifications available on request",
  },
  {
    label: "Data Processing Agreement",
    a: "No — standard Terms of Service only",
    b: "Yes — formal DPA specifying handling, retention, and subprocessor obligations",
  },
  {
    label: "Admin visibility",
    a: "None — the organisation cannot see what employees submit",
    b: "Admin dashboard, usage logs, and policy enforcement controls available",
  },
  {
    label: "Cost",
    a: "Free to low",
    b: "Per-user monthly subscription (typically $20–$30 per user)",
  },
];

const checklistItems = [
  {
    id: "enterprise-subscriptions",
    label: "Enterprise AI subscriptions provisioned for tools employees actually use",
    detail: "ChatGPT Team or Enterprise, Gemini for Workspace, Microsoft 365 Copilot with Enterprise Data Protection",
  },
  {
    id: "dpa-reviewed",
    label: "Data Processing Agreement reviewed for each approved AI tool",
    detail: "Confirm: data not used for training, data isolated to your tenant, DPA signed",
  },
  {
    id: "permissions-audited",
    label: "Internal file permissions audited before deploying any integrated AI",
    detail: "Remove overly broad sharing in SharePoint/Drive/OneDrive before enabling Copilot or similar tools that index internal data",
  },
  {
    id: "sensitivity-labels",
    label: "Document sensitivity labels applied to classified content",
    detail: "AI tools respect sensitivity labels and restrict access accordingly — but only if labels are applied consistently",
  },
  {
    id: "prohibited-data-list",
    label: "Written list of data types that must not be shared with any AI tool",
    detail: "Specific, actionable categories — not generic confidentiality statements that employees cannot act on",
  },
  {
    id: "aup-published",
    label: "AI Acceptable Use Policy published and communicated to all staff",
    detail: "Covers approved tools, prohibited data types, personal account restrictions, and reporting process for accidental sharing",
  },
  {
    id: "settings-checked",
    label: "Data retention and training settings verified in each approved tool",
    detail: "Check current settings — policies change, and default settings are not always the most privacy-protective option",
  },
];

export default function Article() {
  return (
    <ArticleLayout
      post={post}
      cta={{
        heading: "Need an AI security policy for your team?",
        text: "I help businesses implement AI tools with proper data governance — approved tools, acceptable use policies, and technical controls that work in practice. Let's talk about your situation.",
      }}
    >
      <ArticleToC items={toc} />

      <h2 id="quick-answer">Quick answer</h2>
      <p>
        AI data leakage happens when sensitive business information — customer records, source
        code, financial data, strategic plans — enters an AI system where it may be retained,
        processed under different terms than you intended, or potentially exposed. The most
        common cause is not a cyberattack. It is an employee pasting confidential content into
        a free-tier AI tool during their normal working day, using a personal account with no
        enterprise data protections.
      </p>
      <p>
        This article explains how AI data leakage actually happens, what the realistic risks
        are depending on which tool and tier you use, and what you can do about it — without
        banning AI tools entirely, which does not work and simply drives usage underground where
        you have no visibility.
      </p>

      <h2 id="three-pathways">3 ways data enters AI systems</h2>

      <h3>Pathway 1 — Direct user input (the most common)</h3>
      <p>
        An employee needs help writing a client proposal. They paste the client&apos;s financial
        data into ChatGPT. A developer pastes proprietary source code into an AI coding
        assistant to get help with a bug. A manager pastes salary information into an AI tool
        to draft a team communication.
      </p>
      <p>
        None of these feel like a security incident in the moment. Each is a natural, efficient
        use of an AI tool. But the data has left the organisation and entered a third-party
        system. Whether that matters — and how much — depends entirely on which tool, which
        subscription tier, and what that provider&apos;s current data handling policy says.
      </p>
      <p>
        On free and consumer-tier AI tools, inputs may be retained and reviewed to improve the
        model. On enterprise subscriptions with signed Data Processing Agreements, inputs are
        typically excluded from training and kept isolated to your tenant. The difference is
        significant — and many employees using free personal accounts do not know which category
        they are in.
      </p>

      <h3>Pathway 2 — Overpermissioned AI integrations</h3>
      <p>
        Unlike standalone chatbots where data flows out to a third party, integrated enterprise
        AI assistants like Microsoft 365 Copilot work by indexing internal data stores —
        SharePoint, OneDrive, Exchange, Teams. Copilot will surface documents, emails, and
        files from across the organisation to answer questions from any user who asks.
      </p>
      <p>
        If an organisation has poor permission management — a common state: shared folders
        accessible to all staff, sensitive files with no classification labels, old permissions
        never cleaned up after employees leave — Copilot will surface HR salary bands, board
        meeting minutes, or merger discussions to employees who have no business need to see
        them. The AI is not leaking data externally. It is surfacing it internally to the wrong
        people. The root cause is insufficient access control, amplified by an AI that surfaces
        information far more efficiently than a manual search would.
      </p>

      <h3>Pathway 3 — Indirect prompt injection</h3>
      <p>
        A technically sophisticated threat: malicious content embedded in documents or emails
        that an AI processes. When a user asks an AI assistant to summarise an email or
        analyse a document, the AI reads that content. If the content contains hidden
        instructions — invisible text, instructions embedded in metadata, or content designed
        to hijack the AI&apos;s behaviour — the AI may follow those instructions as if they
        came from the legitimate user.
      </p>
      <p>
        A vulnerability called EchoLeak, researched and disclosed in 2025, demonstrated this
        in Microsoft 365 Copilot: a malicious email or document could cause Copilot to
        exfiltrate data or query connected corporate systems without the user clicking any link
        or taking any additional action. This is an active area of security research and
        represents a real attack vector for organisations using AI tools with access to
        internal systems. For more on how this attack type works in AI agents specifically,
        see{" "}
        <Link href="/blog/how-to-secure-ai-agents">
          how to secure AI agents
        </Link>
        .
      </p>

      <h2 id="shadow-ai">The shadow AI problem</h2>
      <p>
        Research into enterprise AI usage consistently finds that a large majority of AI tool
        interactions happen on personal, unmanaged accounts — not on corporate-provisioned
        enterprise subscriptions. This is called shadow AI: AI tool usage that the organisation
        cannot see, control, or govern.
      </p>
      <p>
        Why it happens: enterprise AI tools require approval and procurement cycles. Free-tier
        tools are available instantly. Employees have genuine work to do and AI genuinely helps.
        When IT takes three months to approve an enterprise ChatGPT subscription, employees use
        their personal accounts in the meantime — and often continue doing so out of habit even
        after enterprise tools are available.
      </p>
      <p>
        Why shadow AI is a problem beyond the obvious privacy concerns: under India&apos;s
        Digital Personal Data Protection (DPDP) Act, an organisation remains responsible for
        how customer personal data is handled even if an employee shared it without
        authorisation. The employee&apos;s good-faith intent does not change the
        organisation&apos;s compliance position. If an employee pastes customer PII into a
        free-tier AI tool and that tool&apos;s data handling does not meet the DPDP
        Act&apos;s requirements, the organisation may face liability.
      </p>
      <p>
        The correct response is not a blanket ban. Banning AI tools does not reduce
        employees&apos; need to use them — it makes usage invisible. Organisations that try
        blanket bans consistently find usage continues through personal devices, home networks,
        and other workarounds. The correct approach is to provision enterprise AI subscriptions
        with proper data handling agreements, make them easy to access, and pair them with
        clear policies that employees can actually follow.
      </p>

      <h2 id="consumer-vs-enterprise">Consumer vs enterprise AI: what is actually different</h2>
      <p>
        The practical difference between a free AI tool and an enterprise subscription matters
        enormously for data handling. This comparison reflects general market practice as of
        late 2026 — always verify the current policy for any specific tool before allowing
        business data to be shared with it, as policies change.
      </p>
      <ComparisonTable
        colA="Consumer / Free Tier"
        colB="Enterprise Subscription"
        rows={tierComparisonRows}
        note="Policies change. Always read the current privacy policy and data processing agreement for the specific subscription tier you are using — not the tier your employees may be using on personal accounts."
      />

      <h2 id="five-protection-steps">5 practical protection steps</h2>

      <h3>Step 1 — Provision enterprise subscriptions for the tools employees actually use</h3>
      <p>
        The goal is to redirect shadow AI usage to controlled environments, not to eliminate
        AI use. Identify which AI tools your teams are using — including through personal
        accounts — and provision enterprise versions. ChatGPT Enterprise or Team, Gemini for
        Workspace, and Microsoft 365 Copilot with Enterprise Data Protection all provide
        materially stronger data protections than their free-tier equivalents and include the
        administrative controls needed to manage usage at an organisational level.
      </p>

      <h3>Step 2 — Fix internal permissions before enabling integrated AI</h3>
      <p>
        Before deploying any AI tool that indexes internal data — particularly Microsoft 365
        Copilot or similar — audit file and folder permissions. Remove overly broad
        &ldquo;everyone&rdquo; sharing from SharePoint and OneDrive. Apply sensitivity labels
        to documents classified as Internal, Confidential, or Restricted. Ensure people who
        have left the organisation no longer have access.
      </p>
      <p>
        AI surfaces whatever permissions allow. Fixing permissions before enabling AI is both
        a security improvement in its own right and a prerequisite for safe AI deployment.
        Organisations that skip this step often discover, through Copilot, that their internal
        permission hygiene was much worse than they realised.
      </p>

      <h3>Step 3 — Define what data types must never be shared with any AI tool</h3>
      <p>
        Create a specific, short list. Vague guidance like &ldquo;do not share confidential
        information&rdquo; does not give employees enough to act on. A useful list for most
        organisations:
      </p>
      <ul>
        <li>Customer PII — names, contact details, financial information, identity documents</li>
        <li>Credentials and API keys — never paste secrets into any AI tool</li>
        <li>Unreleased product information — features, roadmap, pricing not yet announced</li>
        <li>Legal matters and privileged communications</li>
        <li>HR data — salary, performance, disciplinary records</li>
        <li>Source code containing proprietary algorithms or business logic (review your IP policy)</li>
      </ul>
      <p>
        Pair the list with guidance on how to use AI tools safely for these topics: &ldquo;Instead
        of pasting the customer contract, describe the situation in general terms.&rdquo; Make it
        practical, not just prohibitive.
      </p>

      <h3>Step 4 — Implement technical controls for high-risk environments</h3>
      <p>
        For organisations in regulated sectors — financial services, healthcare, legal — browser
        security extensions and endpoint Data Loss Prevention (DLP) tools can detect when
        employees attempt to paste classified content into unapproved AI tools. These tools work
        at the clipboard or browser level, scanning content before it leaves the device. They are
        not necessary for every organisation, but are appropriate where the risk of a single
        data-sharing incident carries significant regulatory or reputational consequences.
      </p>

      <h3>Step 5 — Train employees with specific, realistic scenarios</h3>
      <p>
        Generic security awareness training does not change behaviour. Training that
        walks employees through realistic examples does. Run workshops that cover: &ldquo;Here
        is a task you do regularly — here is how to do it with AI without sharing protected
        data — and here is what to do if you accidentally share something you should not have.&rdquo;
        The reporting process for accidental sharing is particularly important: employees who
        fear punishment for mistakes will not report them, which prevents timely containment.
      </p>

      <h2 id="data-protection-checklist">Data protection checklist</h2>
      <ArticleChecklist
        title="AI Data Protection Checklist"
        items={checklistItems}
      />

      <h2 id="faqs">Frequently asked questions</h2>

      <h3>Does ChatGPT train on my conversations?</h3>
      <p>
        It depends on the subscription tier and your account settings. On free and Plus tiers
        with default settings, OpenAI may use conversations to improve their models, though
        users can opt out in settings. On ChatGPT Team and Enterprise subscriptions, inputs are
        explicitly excluded from training under the data processing agreement. Always check
        the current policy for your specific subscription — it has changed over time and
        varies by region.
      </p>

      <h3>What is shadow AI?</h3>
      <p>
        Shadow AI is AI tool usage within an organisation that IT and security teams cannot see
        or control — typically employees using personal free-tier accounts or unapproved tools
        to do work that involves business data. It is the AI equivalent of shadow IT (employees
        using personal Dropbox accounts for work files). The challenge is that banning it
        without providing an approved alternative simply makes the usage invisible rather than
        stopping it.
      </p>

      <h3>Is Microsoft Copilot safe for sensitive business data?</h3>
      <p>
        Microsoft 365 Copilot with Enterprise Data Protection (EDP) enabled provides strong
        data protections — data is not used for training, is isolated to your tenant, and is
        subject to your existing Microsoft 365 compliance controls. The primary risk is not
        the tool itself but insufficient internal permissions: Copilot will surface any file
        or email the querying user has permission to access. If permissions are poorly managed,
        Copilot surfaces that problem efficiently. Fix permissions before enabling Copilot.
      </p>

      <h3>What data should you never paste into an AI tool?</h3>
      <p>
        As a general rule: credentials and API keys (never under any circumstances), customer
        personal data, HR information, unreleased product details, legal correspondence, and
        source code containing proprietary algorithms. For anything where exposure would cause
        regulatory liability, reputational damage, or competitive harm — describe the situation
        in general terms rather than pasting the actual data.
      </p>

      <h3>Under the DPDP Act, is an organisation responsible if an employee shares customer data with an AI tool without authorisation?</h3>
      <p>
        This area of law is developing, and you should consult a qualified legal adviser for
        specific compliance guidance. The general principle under the DPDP Act is that the
        data fiduciary (the organisation) is responsible for ensuring personal data is processed
        in accordance with the Act, including by employees acting on its behalf. An
        employee&apos;s unauthorised sharing does not automatically eliminate the
        organisation&apos;s obligations — which is why having clear policies, approved tools,
        and technical controls in place before the incident matters significantly.
      </p>

      <h3>How is AI data leakage different from a traditional data breach?</h3>
      <p>
        A traditional data breach typically involves an external attacker gaining unauthorised
        access to systems. AI data leakage usually involves authorised users voluntarily sharing
        data with a third-party AI system under terms the organisation did not review or
        approve. There is no &ldquo;attack&rdquo; — the employee is using the tool exactly as
        designed. This makes it harder to detect, harder to prevent with purely technical
        controls, and harder to characterise under traditional breach notification frameworks.
        Some regulatory frameworks are beginning to address this explicitly, but the legal
        classification varies by jurisdiction.
      </p>
    </ArticleLayout>
  );
}
