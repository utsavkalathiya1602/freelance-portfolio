import type { Metadata } from "next";
import Link from "next/link";
import { pageMetadata } from "@/lib/metadata";
import { getBlogPost } from "@/data/blog";
import { ArticleLayout } from "@/components/blog/ArticleLayout";
import { ArticleToC } from "@/components/blog/ArticleToC";
import { ArticleFAQ } from "@/components/blog/ArticleFAQ";
import { whatsappMessages } from "@/lib/whatsapp";

const slug = "how-to-write-website-brief";
const post = getBlogPost(slug)!;

export const metadata: Metadata = pageMetadata({
  title: post.title,
  description: post.description,
  path: `/blog/${slug}`,
  article: post,
  keywords: [
    "website brief template",
    "how to write a website brief",
    "website design brief",
    "website project brief for developer",
    "website requirements document small business",
    "what to tell a web developer",
  ],
});

const faqs = [
  {
    question: "How long should a website brief be?",
    answer:
      "For a small business website, one to three pages is usually enough. It should be detailed enough for a developer to give an accurate quote, but short enough that you can write it in an hour.",
  },
  {
    question: "Should I include my budget in the brief?",
    answer:
      "Yes, even as a range. Without a budget, developers have to guess, and you get quotes that can’t be compared. A range lets them suggest what is realistic for that amount.",
  },
  {
    question: "What if I don’t know the technical details?",
    answer:
      "You don’t need to. Describe what visitors should be able to do, such as book an appointment, pay online or download a menu. A good developer will suggest how to build it.",
  },
  {
    question: "Is a website brief the same as a contract?",
    answer:
      "No. The brief describes what you want. The developer’s proposal responds to it, and the agreement you sign should then refer to the final, agreed scope.",
  },
  {
    question: "Should I send the same brief to several developers?",
    answer:
      "Yes. Sending the same brief to every developer you contact is the easiest way to compare their quotes fairly, because they’re all pricing the same project.",
  },
];

const template = `WEBSITE BRIEF

1. About the business
   Business name:
   What we do (2–3 sentences):
   Location(s) and areas we serve:
   Current website (if any):

2. Goals
   The main thing the website must do (for example: get enquiries, take bookings, sell products):
   Secondary goals:
   How we will judge success:

3. Audience
   Who our customers are:
   What they need to know before contacting us:
   Languages needed:

4. Pages
   (List each page, for example: Home, Services, About, Contact)

5. Features
   Must have:
   Nice to have:
   Integrations (payments, bookings, CRM, email, WhatsApp, maps):

6. Content
   Who writes the text:
   Who provides photos and videos:
   Do we have a logo and brand colours?

7. Design
   Websites we like, and why:
   Websites we don’t like, and why:
   Words that describe the feel we want:

8. Technical
   Domain name (do we already own it?):
   Hosting (existing or new?):
   Who will update the website after launch?

9. Budget and timeline
   Budget range:
   Ideal launch date (and is it fixed?):

10. Contacts
    Main contact and decision-maker:
    Anyone else who needs to approve the work:`;

export default function Article() {
  return (
    <ArticleLayout
      post={post}
      cta={{
        heading: "Have a brief ready?",
        text: "Send me your website brief, even a rough one. I’ll reply with questions or a written proposal with a clear scope, price and realistic timeline.",
        whatsappMessage: whatsappMessages.webDevelopment,
      }}
    >
      <h2>Quick answer</h2>
      <p>
        A website brief is a short document that tells a web developer what your business does, what the website
        needs to achieve, who it’s for, which pages and features you need, who provides the content, and your
        budget and timeline. A good brief gets you <strong>accurate, comparable quotes</strong> and prevents most
        misunderstandings later. You can write one in under an hour using the free template below.
      </p>

      <ArticleToC
        items={[
          { id: "why", label: "Why a brief matters" },
          { id: "sections", label: "What to include, section by section" },
          { id: "template", label: "Free website brief template" },
          { id: "mistakes", label: "Common mistakes" },
          { id: "after", label: "After you send the brief" },
          { id: "faq", label: "Frequently asked questions" },
        ]}
      />

      <h2 id="why">Why a brief matters</h2>
      <p>
        When a business owner messages a developer saying “I need a website, how much?”, the honest answer is “it
        depends”. A five-page site with a contact form and an online shop with payments are completely different
        projects. Without details, developers either guess, which gives you quotes you can’t compare, or ask a long
        list of questions first.
      </p>
      <p>
        As a freelance web developer, I can quote faster and more accurately when a client sends a brief, and
        projects with a clear brief are far less likely to run into disagreements about what was included. A
        brief also forces you to decide what you actually want, which is useful before spending any money.
      </p>

      <h2 id="sections">What to include, section by section</h2>

      <h3>1. About your business</h3>
      <p>
        Explain what you do in two or three plain sentences, where you operate and who you serve. Include your
        current website if you have one, and say what’s wrong with it.
      </p>

      <h3>2. Goals</h3>
      <p>
        This is the most important section. What should the website do for your business? Most small business
        websites have one main goal, such as getting phone calls and enquiries, taking bookings, or selling
        products. Say how you’ll judge success, for example “more enquiries from people searching locally”. If
        you’re not sure whether you need a full site, read{" "}
        <Link href="/blog/landing-page-vs-website">landing page vs website</Link>.
      </p>

      <h3>3. Audience</h3>
      <p>
        Describe your customers. Are they local homeowners, business buyers or international tourists? What do
        they need to know or see before they contact you? Do you need more than one language?
      </p>

      <h3>4. Pages</h3>
      <p>
        List the pages you think you need. A typical small business site has Home, Services, About, and Contact,
        with optional pages for case studies, a blog or individual services. The developer may suggest changes,
        and that’s fine. Our{" "}
        <Link href="/blog/business-website-homepage-checklist">homepage checklist</Link> covers what the most
        important page should include.
      </p>

      <h3>5. Features</h3>
      <p>
        Split features into <strong>must have</strong> and <strong>nice to have</strong>. This tells the developer
        where the budget should go first. Mention every integration you need, such as online payments, a booking
        system, a CRM, email marketing, WhatsApp or maps. Integrations are often where the cost of a project
        changes most.
      </p>

      <h3>6. Content</h3>
      <p>
        Say who will write the text and supply photos. Content is one of the most common reasons website projects
        are delayed: the site is ready, but the words and images aren’t. If you need help writing content, say so
        in the brief, so it’s included in the quote.
      </p>

      <h3>7. Design</h3>
      <p>
        Share two or three websites you like and say <em>why</em>: the layout, the colours or how easy they are to
        use. Websites you dislike are just as useful. Include your logo and brand colours if you have them.
      </p>

      <h3>8. Technical details</h3>
      <p>
        Say whether you already own a domain name and hosting, and who will update the site after launch. If you
        want to edit pages yourself, the developer needs to know that before choosing how to build it. Whatever
        you choose, keep the domain and hosting accounts in your own name.
      </p>

      <h3>9. Budget and timeline</h3>
      <p>
        Give a budget range and a target launch date, and say whether the date is fixed, for example because of a
        product launch or a trade show. Our{" "}
        <Link href="/blog/website-development-cost-india-2026">website development cost guide</Link> explains what
        affects the price. Its figures are in rupees, but the factors apply everywhere.
      </p>

      <h3>10. Contacts</h3>
      <p>
        Name the person who will answer questions and approve the work. Projects slow down when several people
        give feedback and nobody has the final say.
      </p>

      <h2 id="template">Free website brief template</h2>
      <p>
        Copy this template into a document or email, fill in what you can, and leave blank anything you’re unsure
        about. A partly filled-in brief is still far better than none.
      </p>
      <pre className="my-6 overflow-x-auto whitespace-pre-wrap rounded-2xl border border-line bg-stone p-5 font-mono text-sm leading-relaxed text-ink">
        {template}
      </pre>

      <h2 id="mistakes">Common mistakes</h2>
      <ul>
        <li>
          <strong>Describing the design but not the goal.</strong> “Modern and clean” doesn’t tell a developer what
          the site needs to achieve.
        </li>
        <li>
          <strong>Leaving out the budget.</strong> You’ll get quotes that range from very cheap to very expensive,
          with no way to compare them.
        </li>
        <li>
          <strong>Forgetting integrations.</strong> Mentioning a booking system or payments after the quote usually
          means a new quote.
        </li>
        <li>
          <strong>Assuming content will appear.</strong> Decide early who writes the text and supplies images.
        </li>
        <li>
          <strong>Listing every possible feature as essential.</strong> Separate must-haves from nice-to-haves, so
          you can launch sooner and add the rest later.
        </li>
      </ul>

      <h2 id="after">After you send the brief</h2>
      <p>A good developer will usually:</p>
      <ul>
        <li>ask a few questions about anything that’s unclear</li>
        <li>suggest changes if something in the brief won’t serve your goal well</li>
        <li>send a written proposal that lists the pages, features, price, timeline and payment stages</li>
      </ul>
      <p>
        Compare proposals against your brief, not just on price. A cheaper quote that leaves out half of your
        must-haves isn’t really cheaper. When you’re ready to choose, see{" "}
        <Link href="/blog/how-to-hire-freelance-web-developer-india">what to check before hiring a developer</Link>{" "}
        or, if you’re outside India,{" "}
        <Link href="/blog/hire-web-developer-from-india">how to hire a web developer from India</Link>. Before
        launch day, use our <Link href="/blog/website-launch-checklist">website launch checklist</Link>.
        For planning dates, see <Link href="/blog/how-long-to-build-website-or-app">how long a website or app takes to build</Link>.
        To agree on the look first, read <Link href="/blog/website-mockup-before-you-pay">how to see your website before you pay</Link>.
      </p>

      <ArticleFAQ faqs={faqs} />

      <p>
        You’re welcome to send me your brief through the <Link href="/contact">contact page</Link>, or read about
        my <Link href="/services/web-development">web development service</Link>.
      </p>
    </ArticleLayout>
  );
}
