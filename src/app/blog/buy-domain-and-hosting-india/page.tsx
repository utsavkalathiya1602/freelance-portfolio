import type { Metadata } from "next";
import Link from "next/link";
import { pageMetadata } from "@/lib/metadata";
import { getBlogPost } from "@/data/blog";
import { ArticleLayout } from "@/components/blog/ArticleLayout";
import { ArticleToC } from "@/components/blog/ArticleToC";
import { ArticleFAQ } from "@/components/blog/ArticleFAQ";
import { ComparisonTable } from "@/components/blog/ArticleWidgets";

const slug = "buy-domain-and-hosting-india";
const post = getBlogPost(slug)!;

export const metadata: Metadata = pageMetadata({
  title: post.title,
  description: post.description,
  path: `/blog/${slug}`,
  article: post,
  keywords: [
    "how to buy a domain name",
    "how to buy domain and hosting in India",
    "domain name price India",
    ".in vs .com domain",
    "best hosting for small business website",
    "what is web hosting",
    "domain renewal price",
  ],
});

const hostingRows = [
  { label: "Shared hosting", a: "WordPress and simple sites on a budget", b: "Can slow down when other sites on the server are busy" },
  { label: "Managed WordPress", a: "WordPress with updates and backups handled", b: "Costs more than shared hosting" },
  { label: "Modern platforms (e.g. Vercel, Netlify)", a: "Fast React and Next.js sites; small sites often fit free or low tiers", b: "Built for developers; check plan limits for business use" },
  { label: "Cloud / VPS", a: "Web apps and custom backends", b: "Needs technical setup and maintenance" },
];

const faqs = [
  {
    question: "How much does a domain name cost in India?",
    answer:
      "It varies by extension and registrar. A .in or .com usually costs from a few hundred to around a thousand rupees for the first year, and renewal is often higher than the first-year offer. Always check the renewal price before you buy.",
  },
  {
    question: "Should I choose .in or .com?",
    answer:
      "Choose .in if your customers are mainly in India, and .com if you sell internationally or the .com is available and short. If you can, register both and point one to the other.",
  },
  {
    question: "Do I need hosting if I have a domain?",
    answer:
      "Yes. The domain is your address; hosting is where the website files live. Some website builders include hosting in their plan, and modern platforms such as Vercel host sites built by developers.",
  },
  {
    question: "Who should own the domain, me or my developer?",
    answer:
      "You. Register the domain in your name and with your email, then give your developer access. If a developer registers it in their name, moving it later can be difficult.",
  },
];

export default function Article() {
  return (
    <ArticleLayout
      post={post}
      cta={{
        heading: "Want it set up for you?",
        text: "I set up domains, hosting, business email and the website itself, all in your name. Tell me what you need.",
      }}
    >
      <h2>Quick answer</h2>
      <p>
        To get a website online you need a <strong>domain name</strong> (your address, like yourbusiness.in) and{" "}
        <strong>hosting</strong> (where the site lives). Buy the domain from an accredited registrar{" "}
        <strong>in your own name</strong>, pick <strong>.in</strong> for an India-focused business or{" "}
        <strong>.com</strong> for international customers, and <strong>check the renewal price</strong>, not just the
        first-year offer. Choose hosting based on how the site is built.
      </p>

      <ArticleToC
        items={[
          { id: "difference", label: "Domain vs hosting: the difference" },
          { id: "choose", label: "How to choose a domain name" },
          { id: "buy", label: "How to buy a domain, step by step" },
          { id: "hosting", label: "Which hosting do you need?" },
          { id: "email", label: "Business email" },
          { id: "mistakes", label: "Common mistakes" },
          { id: "faq", label: "Frequently asked questions" },
        ]}
      />

      <h2 id="difference">Domain vs hosting: the difference</h2>
      <p>
        Think of the <strong>domain</strong> as your shop’s address and <strong>hosting</strong> as the shop itself.
        DNS settings connect the two. You can buy them from the same company or different ones.
      </p>

      <h2 id="choose">How to choose a domain name</h2>
      <ul>
        <li>Short, easy to say and spell; avoid hyphens and numbers.</li>
        <li>Use your business name, or name plus city if it’s taken (e.g. brandsurat.in).</li>
        <li>
          <strong>.in</strong> signals an Indian business; <strong>.com</strong> works everywhere;{" "}
          <strong>.co.in</strong> is a common alternative.
        </li>
        <li>Check the name isn’t a trademark of another business.</li>
      </ul>

      <h2 id="buy">How to buy a domain, step by step</h2>
      <ol>
        <li>Search the name at an accredited registrar.</li>
        <li>Compare the first-year price and the renewal price.</li>
        <li>Register it with your own name, phone and email, not your developer’s.</li>
        <li>Turn on auto-renew and domain privacy if offered.</li>
        <li>Save your registrar login somewhere safe.</li>
        <li>Give your developer access, or set the DNS records they send you.</li>
      </ol>

      <h2 id="hosting">Which hosting do you need?</h2>
      <ComparisonTable colA="Best for" colB="Watch out for" rows={hostingRows} />
      <p>
        If someone is building your site, let them recommend hosting that fits how it’s built, but keep the account in
        your name. For a fast site, read <Link href="/blog/website-speed-small-business-india">website speed for small
        businesses</Link>.
      </p>

      <h2 id="email">Business email</h2>
      <p>
        An address like hello@yourbusiness.in looks more professional than a free email. You can add it through an
        email service such as Google Workspace or Microsoft 365, or through some hosting plans.
      </p>

      <h2 id="mistakes">Common mistakes</h2>
      <ul>
        <li>Letting the developer own the domain.</li>
        <li>Buying a cheap first year and missing the renewal.</li>
        <li>Choosing a long or confusing name.</li>
        <li>Paying for extras you don’t need at checkout.</li>
        <li>Forgetting renewal reminders, so the site and email go down.</li>
      </ul>
      <p>
        Next: <Link href="/blog/how-to-create-website-for-business">how to create a website for your business</Link>,
        or estimate a budget with the <Link href="/website-cost-calculator">website cost calculator</Link>.
      </p>

      <ArticleFAQ faqs={faqs} />
    </ArticleLayout>
  );
}
