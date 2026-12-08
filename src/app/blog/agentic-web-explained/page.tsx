import type { Metadata } from "next";
import Link from "next/link";
import { pageMetadata } from "@/lib/metadata";
import { getBlogPost } from "@/data/blog";
import { ArticleLayout } from "@/components/blog/ArticleLayout";
import { ArticleToC } from "@/components/blog/ArticleToC";
import { ComparisonTable } from "@/components/blog/ArticleWidgets";
import { ArticleChecklist } from "@/components/blog/ArticleChecklist";

const slug = "agentic-web-explained";
const post = getBlogPost(slug)!;

export const metadata: Metadata = pageMetadata({
  title: post.title,
  description: post.description,
  path: `/blog/${slug}`,
  article: post,
  keywords: [
    "agentic web",
    "agentic web explained",
    "AI agents browsing web",
    "AI agent website visitors",
    "prepare website for AI agents",
    "WebMCP protocol",
    "AI crawler control",
    "future of websites AI",
  ],
});

const toc = [
  { id: "quick-answer", label: "Quick answer" },
  { id: "what-is-agentic-web", label: "What the agentic web actually means" },
  { id: "how-agents-browse", label: "How AI agents discover and use websites" },
  { id: "human-vs-agent", label: "Human visitors vs automated agent visitors" },
  { id: "identity-and-auth", label: "Authentication, identity, and accountability" },
  { id: "practical-examples", label: "Practical examples of agent-accessible services" },
  { id: "preparation-checklist", label: "How to prepare your website" },
  { id: "faqs", label: "Frequently asked questions" },
];

const visitorComparisonRows = [
  {
    label: "Browsing behaviour",
    a: "Visual navigation, clicks on menus, scans headings and imagery",
    b: "DOM tree parsing, API calls, structured data ingestion, headless rendering",
  },
  {
    label: "Time spent per page",
    a: "30 seconds to several minutes reading and considering",
    b: "Milliseconds to parse text, extract parameters, and execute next action",
  },
  {
    label: "Commercial intent",
    a: "Browsing, comparing, building brand trust before buying",
    b: "Task-driven execution (e.g. 'find lowest price under ₹2,000 and book')",
  },
  {
    label: "Ad and tracking interaction",
    a: "Views banners, triggers analytics cookies, views promotional popups",
    b: "Bypasses display ads, rejects tracking scripts, consumes origin compute",
  },
  {
    label: "Decision authority",
    a: "Decides subjectively based on emotions, design, and reviews",
    b: "Evaluates structured criteria (price, availability, API spec, refund policy)",
  },
  {
    label: "Authentication method",
    a: "Usernames, passwords, social login, SMS/Email OTP",
    b: "Scoped OAuth tokens, agentic tokens, WebAuthn passkeys, cryptographic signatures",
  },
];

const prepChecklist = [
  {
    id: "clean-dom",
    label: "Clean semantic HTML and minimal layout clutter",
    detail: "Use proper semantic tags (<article>, <main>, <nav>, <table>). Avoid burying critical data in obscure JavaScript-rendered divs.",
  },
  {
    id: "structured-data",
    label: "Comprehensive Schema.org structured data",
    detail: "Implement Product, Organization, FAQPage, and Service schema with exact prices, availability, and specs for machine readability.",
  },
  {
    id: "robots-policy",
    label: "Intentional robots.txt and crawler policies",
    detail: "Differentiate between AI search crawlers that refer traffic, AI training bots that scrape content, and operational AI agents.",
  },
  {
    id: "open-apis",
    label: "Machine-readable endpoints or OpenAPI specifications",
    detail: "Provide lightweight JSON endpoints or documented API specs for common actions like inventory checks, bookings, or product searches.",
  },
  {
    id: "transparent-policies",
    label: "Explicit pricing, refund, and service terms",
    detail: "AI agents make decisions based on clear parameters. Hidden fees and vague return policies cause agents to rank or choose competitors.",
  },
  {
    id: "rate-limiting",
    label: "WAF rate-limiting and origin shielding",
    detail: "Protect your server infrastructure against multi-threaded automated agents making hundreds of requests per second.",
  },
];

export default function Article() {
  return (
    <ArticleLayout
      post={post}
      cta={{
        heading: "Want to make your website ready for the modern web?",
        text: "I help businesses build clean, fast, machine-readable websites with structured data and modern APIs that attract both human customers and AI systems. Let's discuss your project.",
      }}
    >
      <ArticleToC items={toc} />

      <h2 id="quick-answer">Quick answer</h2>
      <p>
        The <strong>agentic web</strong> refers to an evolving internet where autonomous AI agents
        &mdash; not just human beings using web browsers &mdash; are primary consumers, visitors,
        and actors across websites and online services. Instead of a person searching Google, clicking
        links, and filling out checkout forms, an AI agent visits websites on the user&apos;s behalf,
        extracts data, negotiates pricing, compares features, and executes actions like booking tickets
        or buying products.
      </p>
      <p>
        This shift changes how websites must be designed: visual aesthetics and persuasion psychology
        matter for human visitors, while machine readability, structured data, clean DOMs, and
        lightweight APIs matter for AI agents. Websites that cannot be parsed by agents risk becoming
        invisible to a growing segment of digital transactions.
      </p>

      <h2 id="what-is-agentic-web">What the agentic web actually means</h2>
      <p>
        For thirty years, the World Wide Web was built around a single assumption: a human being sits
        in front of a glass screen, looks at visual elements, reads text, and clicks buttons with a
        mouse or taps with a finger. Search engines indexed text to present links back to human readers.
      </p>
      <p>
        In the agentic web, this dynamic splits. Cloudflare, Anthropic, and other infrastructure
        providers have documented that automated agents are increasingly acting as independent digital
        assistants. A user gives a high-level goal: &ldquo;Find a reputable commercial lease lawyer in
        Ahmedabad who can review a contract under &#8377;15,000 before Friday and book a 30-minute
        consultation.&rdquo;
      </p>
      <p>
        The agent does not simply run a Google search and hand back blue links. It navigates to legal
        firm websites, checks practitioner credentials, reads published fee schedules, inspects
        calendar booking widgets, verifies availability, and presents the user with a finalised
        recommendation &mdash; or executes the booking directly if authorised.
      </p>
      <p>
        The agentic web is not a replacement for human web browsing; it is an additional layer of
        autonomous interaction running on top of existing internet infrastructure.
      </p>

      <h2 id="how-agents-browse">How AI agents discover and use websites</h2>
      <p>
        AI agents interact with the web through three primary mechanisms:
      </p>
      <ol>
        <li>
          <strong>Headless browser automation:</strong> Agents spin up lightweight virtual browser
          sessions (using tools like Playwright or Puppeteer inside sandboxed isolates) to load the
          DOM, execute client-side JavaScript, and interact with form fields just like a human.
        </li>
        <li>
          <strong>Structured semantic parsing:</strong> Rather than viewing pixels, agents strip
          away CSS stylesheets and advertisement wrappers, reading the underlying semantic HTML,
          Schema.org JSON-LD microdata, and OpenGraph metadata to understand entities, prices, and
          actions.
        </li>
        <li>
          <strong>Direct API and protocol interactions:</strong> Increasingly, platforms expose
          machine-readable protocols like OpenAPI definitions or emerging standards such as
          Model Context Protocol (MCP) and WebMCP, allowing agents to query databases and trigger
          actions directly without scraping HTML pages.
        </li>
      </ol>
      <p>
        If your website relies heavily on obfuscated client-side JavaScript that fails to render
        unless a user scrolls, or if key information is trapped inside un-indexed images or PDF
        files, an AI agent will simply fail to extract the data and move on to a competitor.
      </p>

      <h2 id="human-vs-agent">Human visitors vs automated agent visitors</h2>
      <p>
        Designing for human psychology is fundamentally different from designing for machine
        reasoning. The table below outlines how these two types of visitors experience and evaluate
        your online presence.
      </p>
      <ComparisonTable
        colA="Human Visitor"
        colB="AI Agent Visitor"
        rows={visitorComparisonRows}
        note="Modern web development increasingly requires a dual-track strategy: compelling UX and brand identity for human buyers, paired with structured data and high-speed API accessibility for AI agents."
      />

      <h2 id="identity-and-auth">Authentication, identity, and accountability</h2>
      <p>
        One of the biggest architectural challenges of the agentic web is identity verification:
        how does a website know whether an incoming agent genuinely represents a verified human
        customer, and who is accountable if an action causes harm?
      </p>
      <p>
        Several protocols and frameworks are addressing this:
      </p>
      <ul>
        <li>
          <strong>Non-Human Identity (NHI) management:</strong> Treating autonomous agents as
          first-class digital identities with cryptographically verifiable credentials, distinct
          from shared passwords.
        </li>
        <li>
          <strong>Web Bot Auth and Agent Registries:</strong> Infrastructure providers like Cloudflare
          and payment networks like Mastercard are developing agent verification protocols that allow
          sites to distinguish verified commercial shopping agents from malicious scrapers.
        </li>
        <li>
          <strong>Delegated scoped authorisation:</strong> Using OAuth 2.0 grant types and cryptographic
          tokens that grant the agent temporary permission to perform specific actions (like booking an
          appointment) without granting access to the user&apos;s full account or personal credentials.
        </li>
      </ul>
      <p>
        For a detailed look at how payment systems handle agent authorization securely, read our guide
        on{" "}
        <Link href="/blog/ai-agent-payment-security">
          AI agent payment security and unauthorized purchases
        </Link>
        .
      </p>

      <h2 id="practical-examples">Practical examples of agent-accessible services</h2>

      <h3>1. E-Commerce and inventory queries</h3>
      <p>
        Instead of browsing through catalog categories, an agent queries an e-commerce platform
        to verify whether a specific product variant is in stock, whether discounts apply for bulk
        orders, and what the guaranteed delivery date to Surat or Mumbai is. Platforms supporting
        open product schemas or ONDC (Open Network for Digital Commerce) in India can respond
        instantly with machine-readable payloads.
      </p>

      <h3>2. Local service appointment booking</h3>
      <p>
        A customer instructs their voice assistant to schedule an AC servicing visit. The agent
        identifies three local service providers with verified Google Business ratings, checks
        their live calendar availability via appointment APIs, verifies whether emergency call-out
        fees apply, and holds a slot subject to final human confirmation.
      </p>

      <h3>3. B2B vendor qualification</h3>
      <p>
        Procurement agents evaluate potential software suppliers by reading technical documentation,
        checking compliance certifications (ISO 27001, SOC 2, DPDP Act adherence), verifying public
        API rate limits, and compiling a comparative brief for human decision-makers.
      </p>

      <h2 id="preparation-checklist">How to prepare your website</h2>
      <p>
        You do not need to rebuild your website from scratch, but implementing foundational
        machine-readability improvements will ensure your business remains visible as agentic
        browsing expands.
      </p>
      <ArticleChecklist
        title="Agentic Web Readiness Checklist"
        items={prepChecklist}
      />

      <h2 id="faqs">Frequently asked questions</h2>

      <h3>Do I need to rebuild my website immediately for AI agents?</h3>
      <p>
        No. The agentic web is an evolutionary shift, not an overnight shutdown of existing web
        standards. If your site already follows standard SEO best practices &mdash; fast loading
        times, clean semantic HTML, structured Schema markup, and clear pricing &mdash; it is
        already largely accessible to modern AI agents. The key is to avoid anti-patterns like
        trapping essential text inside images or requiring complex mouse-hover interactions to
        reveal product details.
      </p>

      <h3>How is the agentic web different from Answer Engine Optimization (AEO)?</h3>
      <p>
        AEO focuses on getting your content cited in AI answer engines like Perplexity, ChatGPT
        Search, and Google AI Overviews when humans ask questions. The agentic web goes beyond
        answering questions to <strong>performing actions</strong> &mdash; booking, purchasing,
        comparing data sets, and interacting with transactional workflows. AEO is about visibility;
        the agentic web is about utility and execution.
      </p>

      <h3>Will AI agents replace human visitors entirely?</h3>
      <p>
        No. Human beings will always browse for inspiration, entertainment, personal exploration,
        and high-consideration purchases where emotional connection and visual aesthetics matter
        deeply. However, repetitive, data-heavy, or administrative tasks (comparing flight prices,
        booking appointments, re-ordering office supplies) will increasingly be delegated to
        autonomous agents.
      </p>

      <h3>How do I prevent AI agents from overloading my web server?</h3>
      <p>
        Use modern Web Application Firewalls (such as Cloudflare WAF or AWS Shield) with bot
        management and rate-limiting rules enabled. Configure your <code>robots.txt</code> file to
        specify crawl-delays where supported, and ensure your origin server utilizes edge caching
        so repeated requests do not exhaust your database connections.
      </p>

      <p>
        For further reading on protecting your systems against automated traffic and AI data risks,
        explore{" "}
        <Link href="/blog/how-to-secure-ai-agents">
          how to secure AI agents that access business tools
        </Link>
        {" "}and our guide on{" "}
        <Link href="/blog/software-supply-chain-security">
          software supply chain security
        </Link>
        .
      </p>

      <p>
        To make your website easier for AI search tools to find and cite, read{" "}
        <Link href="/blog/website-ai-search-engine-visibility">
          how to make your website easier for AI search engines to understand
        </Link>
        , or see my <Link href="/services/web-development">website development service</Link>.
      </p>
    </ArticleLayout>
  );
}
