import type { Metadata } from "next";
import Link from "next/link";
import { pageMetadata } from "@/lib/metadata";
import { getBlogPost } from "@/data/blog";
import { ArticleLayout } from "@/components/blog/ArticleLayout";
import { ArticleToC } from "@/components/blog/ArticleToC";
import { ArticleFAQ } from "@/components/blog/ArticleFAQ";
import { ArticleChecklist } from "@/components/blog/ArticleChecklist";
import { ComparisonTable } from "@/components/blog/ArticleWidgets";

const slug = "web-developer-roadmap-2027";
const post = getBlogPost(slug)!;

export const metadata: Metadata = pageMetadata({
  title: post.title,
  description: post.description,
  path: `/blog/${slug}`,
  article: post,
  keywords: [
    "web developer roadmap 2027",
    "web development roadmap",
    "frontend developer roadmap",
    "full stack developer roadmap",
    "how to become a web developer",
    "what to learn for web development",
    "web development for beginners",
  ],
});

const stages = [
  { label: "1. Foundations", a: "HTML, CSS, JavaScript, Git", b: "4–8 weeks" },
  { label: "2. Modern frontend", a: "TypeScript, React, Tailwind CSS", b: "6–10 weeks" },
  { label: "3. Full-stack framework", a: "Next.js, routing, data fetching", b: "4–6 weeks" },
  { label: "4. Backend and data", a: "Node.js, REST APIs, a database (PostgreSQL or MongoDB), auth", b: "6–10 weeks" },
  { label: "5. Shipping", a: "Deployment, performance, SEO, accessibility, security basics", b: "Ongoing" },
  { label: "6. Working with AI", a: "AI coding tools, reviewing and testing AI-written code", b: "Alongside everything" },
];

const checklist = [
  { id: "html", label: "Build a responsive page with semantic HTML and CSS (Flexbox and Grid)" },
  { id: "js", label: "Use JavaScript to fetch data and update the page" },
  { id: "git", label: "Push your projects to GitHub with clear commits" },
  { id: "ts", label: "Write a small app in TypeScript" },
  { id: "react", label: "Build a React app with components, state and forms" },
  { id: "next", label: "Ship a Next.js site with several pages and metadata" },
  { id: "api", label: "Write a Node.js API connected to a database" },
  { id: "auth", label: "Add login, and understand how sessions or tokens work" },
  { id: "deploy", label: "Deploy to Vercel or another host with your own domain" },
  { id: "perf", label: "Get a good Core Web Vitals score on a real page" },
  { id: "portfolio", label: "Publish 3 portfolio projects that solve real problems" },
];

const faqs = [
  {
    question: "What should I learn first for web development?",
    answer:
      "HTML, CSS and JavaScript, in that order, plus Git. Every framework builds on them, so time spent on the basics pays back later.",
  },
  {
    question: "How long does it take to become a web developer?",
    answer:
      "With steady practice of a few hours a day, many people can build and deploy real projects in 6 to 12 months. Becoming job-ready or client-ready depends more on the projects you ship than on the months you spend.",
  },
  {
    question: "Should I learn React or Next.js?",
    answer:
      "Learn React first, then Next.js. Next.js is built on React and adds routing, server rendering and other features that are easier to understand once React makes sense.",
  },
  {
    question: "Is web development still worth learning with AI?",
    answer:
      "Yes, but the job is changing. AI tools write a lot of routine code, so developers who understand fundamentals, can review AI output, and can talk to clients about business problems are the ones in demand.",
  },
  {
    question: "Do I need a degree to become a web developer?",
    answer:
      "No. Many web developers, especially freelancers, are self-taught. A portfolio of live projects matters more to clients than a degree.",
  },
];

export default function Article() {
  return (
    <ArticleLayout
      post={post}
      cta={{
        heading: "Need a website built rather than learning to build it?",
        text: "If you’re a business owner who landed here, I can build your website or app for you. Tell me what you need.",
      }}
    >
      <h2>Quick answer</h2>
      <p>
        The web developer roadmap for 2027, in order: <strong>HTML, CSS and JavaScript</strong> with Git, then{" "}
        <strong>TypeScript and React</strong>, then a full-stack framework like <strong>Next.js</strong>, then{" "}
        <strong>Node.js, APIs and a database</strong>, and finally <strong>deployment, performance and SEO</strong>.
        Learn to <strong>use AI coding tools</strong> along the way, but don’t skip the fundamentals. Build a real
        project at every stage.
      </p>

      <ArticleToC
        items={[
          { id: "overview", label: "The roadmap at a glance" },
          { id: "foundations", label: "Stage 1: Foundations" },
          { id: "frontend", label: "Stage 2: Modern frontend" },
          { id: "fullstack", label: "Stage 3: Full-stack framework" },
          { id: "backend", label: "Stage 4: Backend and databases" },
          { id: "shipping", label: "Stage 5: Shipping real sites" },
          { id: "ai", label: "Stage 6: Working with AI" },
          { id: "skip", label: "What you can skip" },
          { id: "checklist", label: "Progress checklist" },
          { id: "faq", label: "Frequently asked questions" },
        ]}
      />

      <p>
        This is the path I’d follow if I started again today. It’s the stack I use for client work: React, Next.js,
        Node.js and React Native.
      </p>

      <h2 id="overview">The roadmap at a glance</h2>
      <ComparisonTable
        colA="What to learn"
        colB="Rough time"
        rows={stages}
        note="Times assume a few hours of practice most days. Everyone moves at a different pace."
      />

      <h2 id="foundations">Stage 1: Foundations</h2>
      <ul>
        <li>
          <strong>HTML:</strong> semantic elements, forms, accessibility basics.
        </li>
        <li>
          <strong>CSS:</strong> the box model, Flexbox, Grid, responsive design.
        </li>
        <li>
          <strong>JavaScript:</strong> variables, functions, arrays and objects, the DOM, events, <code>fetch</code>,
          promises and <code>async</code>/<code>await</code>.
        </li>
        <li>
          <strong>Git and GitHub:</strong> commits, branches, pull requests.
        </li>
      </ul>
      <p>
        <strong>Project:</strong> a responsive landing page for a real or imaginary local business.
      </p>

      <h2 id="frontend">Stage 2: Modern frontend</h2>
      <ul>
        <li>
          <strong>TypeScript:</strong> most professional React code is now typed. See{" "}
          <Link href="/blog/typescript-best-practices-2026">TypeScript best practices</Link>.
        </li>
        <li>
          <strong>React:</strong> components, props, state, effects, forms, lists.
        </li>
        <li>
          <strong>Tailwind CSS:</strong> fast, consistent styling, widely used in new projects.
        </li>
      </ul>
      <p>
        <strong>Project:</strong> a to-do or budget app that saves data in the browser.
      </p>

      <h2 id="fullstack">Stage 3: Full-stack framework</h2>
      <p>
        Next.js is the most common choice for React sites that need SEO and speed. Learn routing, layouts, metadata,
        server and client components, and data fetching. Read{" "}
        <Link href="/blog/nextjs-vs-react-2026">Next.js vs React</Link> and the{" "}
        <Link href="/blog/react-server-components-guide">React Server Components guide</Link>.
      </p>
      <p>
        <strong>Project:</strong> a multi-page business website with a blog.
      </p>

      <h2 id="backend">Stage 4: Backend and databases</h2>
      <ul>
        <li>Node.js and a framework such as Express, or Next.js route handlers</li>
        <li>REST APIs and JSON; when to use webhooks (see <Link href="/blog/webhooks-vs-apis">webhooks vs APIs</Link>)</li>
        <li>A database: PostgreSQL or MongoDB, plus an ORM</li>
        <li>Authentication, password hashing and sessions or tokens</li>
        <li>
          Security basics: see <Link href="/blog/api-security-best-practices">API security best practices</Link>
        </li>
      </ul>
      <p>
        <strong>Project:</strong> a booking or order system with accounts and an admin page.
      </p>

      <h2 id="shipping">Stage 5: Shipping real sites</h2>
      <ul>
        <li>Deploying to Vercel or similar, with a custom domain and HTTPS</li>
        <li>
          Performance and <Link href="/blog/core-web-vitals-optimization-2026">Core Web Vitals</Link>
        </li>
        <li>SEO basics: titles, descriptions, structured data, sitemaps</li>
        <li>
          Accessibility: see the <Link href="/blog/website-accessibility-checklist-small-business">accessibility checklist</Link>
        </li>
      </ul>

      <h2 id="ai">Stage 6: Working with AI</h2>
      <p>
        AI coding assistants are part of everyday development now. Use them to explain errors, draft code and write
        tests, but read every line they produce. Start with{" "}
        <Link href="/blog/claude-code-vs-cursor-vs-copilot">Claude Code vs Cursor vs Copilot</Link> and{" "}
        <Link href="/blog/ai-code-review-testing-guide">reviewing and testing AI code</Link>.
      </p>

      <h2 id="skip">What you can skip (for now)</h2>
      <ul>
        <li>Learning several frameworks at once. Go deep on one.</li>
        <li>Advanced DevOps and Kubernetes before you’ve shipped a site.</li>
        <li>Endless tutorials without building your own projects.</li>
      </ul>

      <h2 id="checklist">Progress checklist</h2>
      <ArticleChecklist title="Web developer roadmap checklist" items={checklist} />

      <p>
        Want to earn from these skills? Read{" "}
        <Link href="/blog/how-to-become-freelance-web-developer">how to become a freelance web developer</Link>.
      </p>

      <ArticleFAQ faqs={faqs} />
    </ArticleLayout>
  );
}
