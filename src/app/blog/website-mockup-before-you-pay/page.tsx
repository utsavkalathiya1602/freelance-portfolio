import type { Metadata } from "next";
import Link from "next/link";
import { pageMetadata } from "@/lib/metadata";
import { getBlogPost } from "@/data/blog";
import { ArticleLayout } from "@/components/blog/ArticleLayout";
import { ArticleToC } from "@/components/blog/ArticleToC";
import { ArticleFAQ } from "@/components/blog/ArticleFAQ";
import { ComparisonTable } from "@/components/blog/ArticleWidgets";
import { ArticleChecklist } from "@/components/blog/ArticleChecklist";
import { DesignExample } from "@/components/blog/DesignExample";

const slug = "website-mockup-before-you-pay";
const post = getBlogPost(slug)!;

export const metadata: Metadata = pageMetadata({
  title: post.title,
  description: post.description,
  path: `/blog/${slug}`,
  article: post,
  keywords: [
    "website mockup",
    "free website mockup",
    "website design preview",
    "website demo before payment",
    "website wireframe vs mockup",
    "website prototype",
  ],
});

const rows = [
  { label: "Wireframe", a: "Simple boxes that show what goes where", b: "Agreeing on the order of content" },
  { label: "Mockup", a: "A picture of the page with colours, type and images", b: "Agreeing on the look" },
  { label: "Prototype", a: "Linked screens you can click through", b: "Testing a booking, checkout or app flow" },
];

const checklist = [
  { id: "item-1", label: "My business name, services and city are correct" },
  { id: "item-2", label: "The first screen says what I do and where" },
  { id: "item-3", label: "The main button matches how customers contact me" },
  { id: "item-4", label: "I have seen the phone version" },
  { id: "item-5", label: "I know which photos and text I must provide" },
  { id: "item-6", label: "The number of pages is written down" },
  { id: "item-7", label: "The number of design changes is written down" },
  { id: "item-8", label: "The price, payment steps and dates are written down" },
];

const faqs = [
  {
    question: "Can I see my website before paying?",
    answer:
      "You can see a design idea first. A quick preview or mockup is often free or low cost, while a finished design for every page is real work and is normally paid for. Ask what you will receive before the first payment.",
  },
  {
    question: "Is the website preview tool free?",
    answer:
      "Yes. You can make and share as many previews as you like without signing up. It gives you a homepage idea with sample text and stock photos, not a finished website.",
  },
  {
    question: "Is a mockup the same as a website?",
    answer:
      "No. A mockup is a picture of the design. A website also needs code, real content, working forms, speed, security, a domain and hosting.",
  },
  {
    question: "How many design changes should I get?",
    answer:
      "There is no fixed rule. Two or three rounds are common in small projects. What matters is that the number, and the cost of extra rounds, is written in your quote.",
  },
];

export default function Article() {
  return (
    <ArticleLayout
      post={post}
      cta={{
        heading: "Want to see your website first?",
        text: "Make a free preview, send it to me, and I'll tell you what it would take to build.",
        whatsappMessage: "Hi Utsav, I made a website preview and want to talk about building it. My business is: ",
      }}
    >
      <h2>Quick answer</h2>
      <p>
        A <strong>website mockup</strong> is a picture of your future website. It shows the layout, colours and text before anyone
        writes code. Ask to see one on a <strong>computer and a phone</strong>, check that it explains your business, and agree on
        pages, changes and price in writing before you pay for the full build.
      </p>
      <p>
        You can make a first version yourself in seconds with my <Link href="/website-preview">free website preview tool</Link>. Type your business
        name and pick a style.
      </p>

      <ArticleToC
        items={[
          { id: "what", label: "What a website mockup is" },
          { id: "types", label: "Wireframe, mockup and prototype" },
          { id: "get", label: "Three ways to get a mockup" },
          { id: "check", label: "What to check in a mockup" },
          { id: "agree", label: "What to agree before you pay" },
          { id: "limits", label: "What a mockup can’t show" },
          { id: "checklist", label: "Checklist before you approve" },
          { id: "faq", label: "Frequently asked questions" },
        ]}
      />

      <h2 id="what">What a website mockup is</h2>
      <p>
        Words like “modern” and “clean” mean different things to different people. A mockup removes the guessing. You and your
        developer look at the same picture and talk about the same thing.
      </p>
      <p>It also saves money. Moving a section in a design takes minutes. Moving it after the page is built takes much longer.</p>
      <DesignExample
        design={{ name: "Casa Neem", city: "Goa", type: "hotel", color: "forest", style: "modern" }}
        caption="A homepage idea for a small hotel."
      />

      <h2 id="types">Wireframe, mockup and prototype</h2>
      <p>People mix these three words up. Here is the difference.</p>
      <ComparisonTable colA="What it is" colB="Best for" rows={rows} />
      <p>
        A small business website usually needs a simple wireframe and one mockup. A prototype is worth it when people must complete
        several steps, as in a booking or a checkout.
      </p>

      <h2 id="get">Three ways to get a mockup</h2>
      <h3>1. Use a preview tool</h3>
      <p>
        This is the fastest way to find a direction. My <Link href="/website-preview">preview tool</Link> has 13 business types, 7 colours and 6
        styles. You can copy a link and ask your family or team which one they like.
      </p>
      <h3>2. Collect examples you like</h3>
      <p>
        Save three websites and write one line about each: “I like the large photos” or “the menu is easy”. Use them for direction
        and don’t ask anyone to copy them. Add them to your <Link href="/blog/how-to-write-website-brief">website brief</Link>.
      </p>
      <h3>3. Ask your developer or designer</h3>
      <p>
        This gives you a design made for your content. Ask if it is included in the price, how many pages it covers and whether you
        will see the phone version.
      </p>

      <h2 id="check">What to check in a mockup</h2>
      <ul>
        <li><strong>The five-second test:</strong> show it to someone who doesn’t know your business. Can they say what you do?</li>
        <li><strong>One clear action:</strong> call, WhatsApp, book or buy. Too many equal buttons make people hesitate.</li>
        <li><strong>The phone view:</strong> many customers will only ever see this one, so check it first.</li>
        <li><strong>Real content:</strong> long service names and your own photos can change how a design feels.</li>
        <li><strong>Easy reading:</strong> light grey text on white looks stylish in a picture but is hard to read outdoors.</li>
      </ul>
      <p>The <Link href="/blog/business-website-homepage-checklist">homepage checklist</Link> covers what each part of the page should say.</p>

      <h2 id="agree">What to agree before you pay</h2>
      <ul>
        <li>Which pages and features are included.</li>
        <li>How many rounds of changes you get, and what extra changes cost.</li>
        <li>Who provides the text, photos and logo.</li>
        <li>When each payment is due and what you receive for it.</li>
        <li>Who owns the design, code, domain and hosting account after the final payment.</li>
      </ul>
      <p>
        Paying in steps is fair to both sides. A developer who asks for an advance isn’t doing anything wrong, but you should know
        what that payment buys. These <Link href="/blog/questions-to-ask-web-developer">15 questions to ask a web developer</Link> will help.
      </p>

      <h2 id="limits">What a mockup can’t show</h2>
      <p>
        A picture can’t show how fast the site loads, whether the form reaches your inbox, or how Google will read the page. Judge
        those with the developer’s live work. Open their past websites on your own phone and try the buttons.
      </p>

      <h2 id="checklist">Checklist before you approve</h2>
      <ArticleChecklist title="Ready to approve the design?" items={checklist} />
      <p>Not sure which look to choose? Compare <Link href="/blog/website-design-styles">six website design styles</Link> side by side.</p>

      <ArticleFAQ faqs={faqs} />
    </ArticleLayout>
  );
}
