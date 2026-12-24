import type { Metadata } from "next";
import Link from "next/link";
import { pageMetadata } from "@/lib/metadata";
import { getBlogPost } from "@/data/blog";
import { ArticleLayout } from "@/components/blog/ArticleLayout";
import { ArticleToC } from "@/components/blog/ArticleToC";
import { ArticleFAQ } from "@/components/blog/ArticleFAQ";
import { ComparisonTable } from "@/components/blog/ArticleWidgets";

const slug = "zapier-vs-make-vs-n8n";
const post = getBlogPost(slug)!;

export const metadata: Metadata = pageMetadata({
  title: post.title,
  description: post.description,
  path: `/blog/${slug}`,
  article: post,
  keywords: [
    "Zapier vs Make vs n8n",
    "n8n vs Zapier",
    "Make vs Zapier",
    "best automation tool for small business",
    "Zapier alternatives",
    "workflow automation tools",
    "n8n self-hosted",
  ],
});

const zapierMake = [
  { label: "Free plan", a: "100 tasks a month, two-step Zaps", b: "1,000 credits a month, runs at least 15 minutes apart" },
  { label: "Paid from", a: "US$19.99 a month, billed yearly, for 750 tasks", b: "US$9 a month for 5,000 credits" },
  { label: "What is counted", a: "Tasks: almost every action", b: "Credits: used by the steps in a scenario" },
  { label: "Apps", a: "10,000+", b: "3,500+" },
  { label: "Editor", a: "Step-by-step list, easiest to learn", b: "Visual map, better for branches" },
  { label: "Self-hosting", a: "No", b: "No" },
];

const n8nRows = [
  { label: "Price", a: "From €20 a month, billed yearly", b: "Software is free; you pay for a server" },
  { label: "What is counted", a: "2,500 full workflow runs, any number of steps", b: "No limit on runs from n8n" },
  { label: "Who looks after it", a: "n8n", b: "You: updates, backups and security" },
  { label: "Best for", a: "Long workflows without server work", b: "High volume, or data that must stay on your server" },
];

const faqs = [
  {
    question: "Which is best for beginners: Zapier, Make or n8n?",
    answer:
      "Zapier is the easiest to start with because you build a simple list of steps and it supports the most apps. Make takes a little longer to learn but gives you more for the money. n8n suits people who are comfortable with technical settings.",
  },
  {
    question: "Is n8n really free?",
    answer:
      "The self-hosted Community Edition is free to use, but you pay for the server and you are responsible for updates, backups and security. n8n's own cloud service is paid, with a free trial.",
  },
  {
    question: "Which is cheapest?",
    answer:
      "It depends on how many steps your workflows have. Zapier counts almost every action and Make uses credits for steps, while n8n counts a whole run as one. For long or frequent workflows, n8n usually costs less. For a few short ones, a free plan may be enough.",
  },
  {
    question: "When should I use custom code instead?",
    answer:
      "When the automation is central to your business, runs at high volume, needs special rules, or the monthly tool bill has grown past the cost of building it. Many businesses use both: a tool for simple links and code for the important parts.",
  },
];

export default function Article() {
  return (
    <ArticleLayout
      post={post}
      cta={{
        heading: "Doing the same task by hand every day?",
        text: "Describe the steps and the tools you use. I’ll tell you whether an off-the-shelf tool can handle it or it needs a small custom integration.",
      }}
    >
      <h2>Quick answer</h2>
      <p>
        Choose <strong>Zapier</strong> if you want the easiest setup and the most app connections. Choose{" "}
        <strong>Make</strong> if you want more automation for less money and don’t mind a visual editor. Choose{" "}
        <strong>n8n</strong> if you have technical help, long workflows or data that must stay on your own server. The big
        pricing difference: <strong>Zapier and Make count steps, while n8n counts whole runs</strong>.
      </p>

      <ArticleToC
        items={[
          { id: "zapier-make", label: "Zapier vs Make" },
          { id: "n8n", label: "Where n8n fits" },
          { id: "example", label: "A worked cost example" },
          { id: "choose", label: "Which should you choose?" },
          { id: "first", label: "Good first automations" },
          { id: "mistakes", label: "Mistakes to avoid" },
          { id: "faq", label: "Frequently asked questions" },
        ]}
      />

      <h2 id="zapier-make">Zapier vs Make</h2>
      <ComparisonTable
        colA="Zapier"
        colB="Make"
        rows={zapierMake}
        note="From each company's pricing page on 24 December 2026. Plans change often, so check before you buy."
      />

      <h2 id="n8n">Where n8n fits</h2>
      <p>
        n8n comes in two forms: a paid cloud service, and a free Community Edition that you install on your own server.
      </p>
      <ComparisonTable colA="n8n Cloud" colB="n8n self-hosted" rows={n8nRows} />
      <p>
        Self-hosting is free like a free puppy: there is no price tag, but someone has to look after it. If nobody on your
        team can restore a server from backup, use the cloud version or one of the other tools.
      </p>

      <h2 id="example">A worked cost example</h2>
      <p>
        Say your website gets 300 enquiries a month. For each one you want to add a row to a sheet, email the customer,
        alert your team and create a CRM contact. That is one trigger and four actions.
      </p>
      <ul>
        <li>
          <strong>Zapier:</strong> 300 × 4 = about 1,200 tasks, which is above the 750-task starting tier.
        </li>
        <li>
          <strong>Make:</strong> about 300 × 5 = 1,500 credits if each step uses one, which fits the 5,000-credit plan.
        </li>
        <li>
          <strong>n8n Cloud:</strong> 300 runs, well inside the 2,500 in the Starter plan.
        </li>
      </ul>
      <p>
        AI steps can use more, so test with your real workflow and look at the usage page after a week.
      </p>

      <h2 id="choose">Which should you choose?</h2>
      <ul>
        <li>
          <strong>Shop, clinic or studio with no technical help:</strong> Zapier, or Make if the budget is tight.
        </li>
        <li>
          <strong>Marketing team or agency with many branching workflows:</strong> Make.
        </li>
        <li>
          <strong>Startup with a developer:</strong> n8n.
        </li>
        <li>
          <strong>Sensitive data:</strong> n8n on your own server, set up properly.
        </li>
        <li>
          <strong>You need an app that only one tool supports:</strong> check that first. It often decides for you.
        </li>
      </ul>

      <h2 id="first">Good first automations</h2>
      <ol>
        <li>Website form → sheet or CRM → alert on your phone.</li>
        <li>New ad lead → instant reply to the customer.</li>
        <li>Paid invoice → thank-you email and accounts entry.</li>
        <li>Finished job → review request after two days.</li>
        <li>Weekly summary of enquiries and sales to your inbox.</li>
      </ol>
      <p>
        For messages, read{" "}
        <Link href="/blog/whatsapp-automation-small-business">WhatsApp automation for small businesses</Link>. For AI
        ideas, see <Link href="/blog/ai-automations-for-small-business">10 AI automations</Link>.
      </p>

      <h2 id="mistakes">Mistakes to avoid</h2>
      <ul>
        <li>
          <strong>Automating a messy process.</strong> Fix the steps first, or you’ll make mistakes faster.
        </li>
        <li>
          <strong>No alert when it fails.</strong> A silent failure can lose enquiries for weeks.
        </li>
        <li>
          <strong>One person’s login.</strong> Connect apps with a company account, not an employee’s.
        </li>
        <li>
          <strong>Too much access.</strong> Give each connection only the permissions it needs.
        </li>
        <li>
          <strong>Letting AI act alone.</strong> Keep a person in the loop for money, refunds and promises. See{" "}
          <Link href="/blog/ai-agents-business-automation-limits">what AI agents can and can’t automate</Link>.
        </li>
      </ul>

      <ArticleFAQ faqs={faqs} />

      <p>
        Under the hood these tools use APIs and webhooks. If you’re curious how that works, read{" "}
        <Link href="/blog/webhooks-vs-apis">webhooks vs APIs</Link>. Current prices:{" "}
        <a href="https://zapier.com/pricing" target="_blank" rel="noopener noreferrer">
          Zapier
        </a>
        ,{" "}
        <a href="https://www.make.com/en/pricing" target="_blank" rel="noopener noreferrer">
          Make
        </a>{" "}
        and{" "}
        <a href="https://n8n.io/pricing/" target="_blank" rel="noopener noreferrer">
          n8n
        </a>
        .
      </p>
    </ArticleLayout>
  );
}
