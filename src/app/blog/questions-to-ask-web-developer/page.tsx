import type { Metadata } from "next";
import Link from "next/link";
import { pageMetadata } from "@/lib/metadata";
import { getBlogPost } from "@/data/blog";
import { ArticleLayout } from "@/components/blog/ArticleLayout";
import { ArticleToC } from "@/components/blog/ArticleToC";
import { ArticleFAQ } from "@/components/blog/ArticleFAQ";
import { ArticleChecklist } from "@/components/blog/ArticleChecklist";

const slug = "questions-to-ask-web-developer";
const post = getBlogPost(slug)!;

export const metadata: Metadata = pageMetadata({
  title: post.title,
  description: post.description,
  path: `/blog/${slug}`,
  article: post,
  keywords: [
    "questions to ask a web developer",
    "questions to ask before hiring a web developer",
    "how to choose a web developer",
    "hiring a freelance web developer checklist",
    "web developer interview questions for business owners",
    "what to ask a website designer",
  ],
});

const checklistItems = [
  { id: "q1", label: "Can I see live websites you built, and what exactly was your part?" },
  { id: "q2", label: "Have you built something similar to what I need?" },
  { id: "q3", label: "Who will actually do the work?" },
  { id: "q4", label: "What technology will you use, and why for my project?" },
  { id: "q5", label: "What exactly is included in the price?" },
  { id: "q6", label: "What isn't included?" },
  { id: "q7", label: "How are payments split into milestones?" },
  { id: "q8", label: "What's the timeline, and what do you need from me?" },
  { id: "q9", label: "How and when will we communicate?" },
  { id: "q10", label: "Will I own the code, domain and hosting?" },
  { id: "q11", label: "Will I be able to update the content myself?" },
  { id: "q12", label: "How will the site be made fast, mobile-friendly and SEO-ready?" },
  { id: "q13", label: "How do you handle changes to the scope?" },
  { id: "q14", label: "What happens after launch: support, bugs, updates?" },
  { id: "q15", label: "Can we start with a small paid milestone?" },
];

const faqs = [
  {
    question: "What should I ask a web developer before hiring?",
    answer:
      "Ask to see live work and what they personally built, who will do the work, what's included and excluded in the price, how payments and timelines work, who owns the code and accounts, whether you can edit content yourself, and what support you get after launch.",
  },
  {
    question: "What are red flags when hiring a web developer?",
    answer:
      "No live work you can open, vague quotes without a list of deliverables, large upfront payments, refusal to put scope in writing, insisting the domain or hosting be in their name, and pressure to decide quickly.",
  },
  {
    question: "How many developers should I get quotes from?",
    answer:
      "Two or three is usually enough if you send each one the same written brief. More quotes make comparison harder, and the cheapest is rarely the best value.",
  },
];

export default function Article() {
  return (
    <ArticleLayout
      post={post}
      cta={{
        heading: "Ask me these questions.",
        text: "I’m happy to answer every question on this list before you decide. Tell me about your project and I’ll reply personally.",
      }}
    >
      <h2>Quick answer</h2>
      <p>
        Before hiring a web developer, ask to <strong>see live work and what they personally built</strong>, who will
        do the work, <strong>exactly what’s included in the price</strong>, how payments and milestones work,{" "}
        <strong>who owns the code, domain and hosting</strong>, whether you can update content yourself, and{" "}
        <strong>what happens after launch</strong>. A good developer answers all of these clearly and in writing.
      </p>

      <ArticleToC
        items={[
          { id: "experience", label: "Questions about experience" },
          { id: "price", label: "Questions about price and scope" },
          { id: "process", label: "Questions about process" },
          { id: "ownership", label: "Questions about ownership" },
          { id: "after", label: "Questions about after launch" },
          { id: "checklist", label: "The full checklist" },
          { id: "faq", label: "Frequently asked questions" },
        ]}
      />

      <p>
        These are the questions I’d want answered if I were hiring a developer, and the same ones I answer for my own
        clients in India and abroad.
      </p>

      <h2 id="experience">Questions about experience</h2>
      <h3>1. Can I see live websites you built, and what exactly was your part?</h3>
      <p>
        Open them on your phone. Do they load fast? Do forms work? Many projects are team efforts, so a good developer
        tells you honestly which parts they did.
      </p>
      <h3>2. Have you built something similar?</h3>
      <p>
        Not identical, but similar in type: a booking site, an online store, a dashboard. Relevant experience cuts risk
        and time.
      </p>
      <h3>3. Who will actually do the work?</h3>
      <p>Some freelancers subcontract. That isn’t always bad, but you should know.</p>
      <h3>4. What technology will you use, and why?</h3>
      <p>
        The answer should be about your needs (easy editing, speed, budget, future features), not the developer’s
        favourite tool. See <Link href="/blog/react-vs-wordpress-small-business">React vs WordPress</Link>.
      </p>

      <h2 id="price">Questions about price and scope</h2>
      <h3>5. What exactly is included?</h3>
      <p>A list of pages, features, revisions, testing and deployment, not just a total.</p>
      <h3>6. What isn’t included?</h3>
      <p>Hosting, domains, plugins, content writing, photos, app store fees and ongoing maintenance are common extras.</p>
      <h3>7. How are payments split?</h3>
      <p>
        Milestones tied to visible progress protect both sides. Be wary of paying most of the price upfront. See{" "}
        <Link href="/blog/fixed-price-vs-hourly-web-development">fixed price vs hourly</Link>.
      </p>

      <h2 id="process">Questions about process</h2>
      <h3>8. What’s the timeline, and what do you need from me?</h3>
      <p>Content and feedback delays are the most common reason projects run late.</p>
      <h3>9. How and when will we communicate?</h3>
      <p>
        Agree a channel and a rhythm, such as a weekly update and a preview link. For developers abroad, agree a daily
        time-zone overlap.
      </p>
      <h3>10. How do you handle changes to the scope?</h3>
      <p>New ideas are normal. A written change process stops them turning into disputes.</p>

      <h2 id="ownership">Questions about ownership</h2>
      <h3>11. Will I own the code, domain and hosting?</h3>
      <p>
        The domain and hosting should be in your name from day one, and the code should transfer to you once paid.
      </p>
      <h3>12. Will I be able to update content myself?</h3>
      <p>If you want to edit text, prices or photos, ask to see how before you sign.</p>

      <h2 id="after">Questions about after launch</h2>
      <h3>13. How will the site be fast, mobile-friendly and SEO-ready?</h3>
      <p>
        Look for specifics: image optimisation, page titles and descriptions, structured data, a sitemap. See the{" "}
        <Link href="/blog/website-launch-checklist">website launch checklist</Link>.
      </p>
      <h3>14. What happens after launch?</h3>
      <p>Ask how long bug fixes are included, and what ongoing updates cost.</p>
      <h3>15. Can we start with a small paid milestone?</h3>
      <p>A small first step, like a design or a single page, tests the working relationship with little risk.</p>

      <h2 id="checklist">The full checklist</h2>
      <ArticleChecklist title="15 questions to ask before hiring" items={checklistItems} />

      <p>
        Want to see a design before you decide? Read{" "}
        <Link href="/blog/website-mockup-before-you-pay">how a website mockup works</Link>.
      </p>

      <ArticleFAQ faqs={faqs} />

      <p>
        Hiring from abroad? Read <Link href="/blog/hire-web-developer-from-india">how to hire a web developer from India</Link>{" "}
        and <Link href="/blog/freelance-web-developer-rates-india">typical rates in USD</Link>, or see how I work with{" "}
        <Link href="/hire-web-developer-india">clients outside India</Link>.
      </p>
    </ArticleLayout>
  );
}
