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

const slug = "how-to-choose-website-colors";
const post = getBlogPost(slug)!;

export const metadata: Metadata = pageMetadata({
  title: post.title,
  description: post.description,
  path: `/blog/${slug}`,
  article: post,
  keywords: [
    "how to choose website colors",
    "website colour scheme",
    "website colours for business",
    "60 30 10 rule web design",
    "website colour contrast",
    "best colors for business website",
  ],
});

const rows = [
  { label: "Salon or beauty", a: "Rose with soft pink and peach", b: "Black and white with one bright colour" },
  { label: "Clinic", a: "Blue with white", b: "Green with cream" },
  { label: "Restaurant or cafe", a: "Orange-brown with cream", b: "Green with warm yellow" },
  { label: "Jewellery", a: "Gold-brown with ivory", b: "Black with a little gold" },
  { label: "Gym", a: "Dark green with yellow", b: "Black with orange" },
  { label: "App or tech", a: "Violet on a dark page", b: "Blue with white" },
];

const checklist = [
  { id: "item-1", label: "I have one main colour, one light colour and one accent" },
  { id: "item-2", label: "Main buttons use the same colour on every page" },
  { id: "item-3", label: "Normal text has a contrast of at least 4.5:1" },
  { id: "item-4", label: "Links and errors don’t depend on colour alone" },
  { id: "item-5", label: "Colours match my logo, sign and social media" },
  { id: "item-6", label: "I checked the page on a phone in bright light" },
];

const faqs = [
  {
    question: "How many colours should a website have?",
    answer:
      "Three is enough for most small businesses: one main colour, one light background colour and one accent. Black or dark grey text and white are used along with them.",
  },
  {
    question: "Which colour is best for a website button?",
    answer:
      "No colour wins everywhere. Choose one that stands out from the rest of your page, is easy to read and is used only for important actions.",
  },
  {
    question: "What is a good text contrast ratio?",
    answer:
      "The WCAG accessibility guidelines ask for at least 4.5:1 for normal text and 3:1 for large text at level AA. Free online contrast checkers show the number.",
  },
  {
    question: "Should my website match my logo colours?",
    answer:
      "Yes, but you don't have to use the logo colour everywhere. If it is very bright, use it for buttons and small details, and keep the background calm.",
  },
];

export default function Article() {
  return (
    <ArticleLayout
      post={post}
      cta={{
        heading: "Need help with your website colours?",
        text: "Send me your logo and business type. I'll suggest a simple set of colours that is easy to read.",
        whatsappMessage: "Hi Utsav, I need help choosing colours for my website. My business is: ",
      }}
    >
      <h2>Quick answer</h2>
      <p>
        Pick <strong>one main colour</strong> from your logo, <strong>one light colour</strong> for backgrounds and{" "}
        <strong>one accent</strong> for small highlights. Use dark text on light backgrounds, and keep one button colour across the
        whole site. That is enough for most small business websites.
      </p>
      <p>
        To see colours on a real layout, open the <Link href="/website-preview">free website preview tool</Link>, type your name and tap through the
        seven colour sets.
      </p>

      <ArticleToC
        items={[
          { id: "steps", label: "Five steps to choose your colours" },
          { id: "rule", label: "The 60-30-10 rule" },
          { id: "business", label: "Colour ideas by business type" },
          { id: "contrast", label: "Make sure people can read it" },
          { id: "buttons", label: "Choosing a button colour" },
          { id: "mistakes", label: "Common colour mistakes" },
          { id: "checklist", label: "Colour checklist" },
          { id: "faq", label: "Frequently asked questions" },
        ]}
      />

      <h2 id="steps">Five steps to choose your colours</h2>
      <ol>
        <li><strong>Start from what you have.</strong> Use the main colour of your logo, shop sign or packaging.</li>
        <li><strong>Add a light partner.</strong> A very pale version of the same colour makes calm section backgrounds.</li>
        <li><strong>Add one accent.</strong> Use a contrasting colour for small details such as a badge or an icon.</li>
        <li><strong>Choose a dark text colour.</strong> A very dark version of your main colour feels softer than pure black.</li>
        <li><strong>Write down the codes.</strong> Save the HEX codes, for example #1f6f78, so every designer uses the same ones.</li>
      </ol>

      <h2 id="rule">The 60-30-10 rule</h2>
      <p>This old interior design rule works well on websites:</p>
      <ul>
        <li><strong>60%</strong> a quiet base, usually white or a pale tone.</li>
        <li><strong>30%</strong> your main colour, in bands, headings and pictures.</li>
        <li><strong>10%</strong> the accent, for the things you want people to notice.</li>
      </ul>
      <p>It is a guide, not a law. If everything is bright, nothing stands out.</p>
      <DesignExample
        design={{ name: "Glossroom", city: "", type: "salon", color: "rose", style: "modern" }}
        caption="Mostly white, with rose as the main colour and a little peach."
      />

      <h2 id="business">Colour ideas by business type</h2>
      <p>These are starting points from design practice, not rules. Your own brand comes first.</p>
      <ComparisonTable colA="Safe choice" colB="Different choice" rows={rows} />
      <p>
        Colours don’t mean the same thing everywhere. White suggests purity to some customers and mourning to others. If you sell in
        several countries, ask a few local people before you decide.
      </p>
      <DesignExample
        design={{ name: "Nivaara Homes", city: "", type: "property", color: "ocean", style: "bento" }}
        caption="Blue with a warm accent for a property business."
      />

      <h2 id="contrast">Make sure people can read it</h2>
      <p>
        Contrast is the difference in brightness between text and its background. The WCAG guidelines, at level AA, ask for at least{" "}
        <strong>4.5:1 for normal text</strong> and <strong>3:1 for large text</strong>. You can read{" "}
        <a href="https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html" target="_blank" rel="noopener noreferrer">
          the W3C explanation
        </a>{" "}
        or test two colours in any free contrast checker.
      </p>
      <p>
        Good contrast helps people with weak eyesight, and everyone who opens your site in the sun. Also, don’t use colour as the only
        signal. An error should have a message, not just a red border. The{" "}
        <Link href="/blog/website-accessibility-checklist-small-business">accessibility checklist</Link> has more.
      </p>

      <h2 id="buttons">Choosing a button colour</h2>
      <p>
        You may have read that red or green buttons get more clicks. No colour wins on every site. What helps is that the button{" "}
        <strong>looks different from everything around it</strong> and its words are clear. “Book a visit” beats “Submit” in any
        colour.
      </p>

      <h2 id="mistakes">Common colour mistakes</h2>
      <ul>
        <li>Using five or six strong colours because the owner likes them all.</li>
        <li>Putting text directly on a busy photo.</li>
        <li>Using pale yellow or light grey for text.</li>
        <li>Giving every button a different colour.</li>
        <li>Choosing on one bright computer screen and never checking a phone.</li>
      </ul>

      <h2 id="checklist">Colour checklist</h2>
      <ArticleChecklist title="Are your colours ready?" items={checklist} />
      <p>Colours chosen? Now pick a layout from these <Link href="/blog/website-design-styles">six website design styles</Link>.</p>

      <ArticleFAQ faqs={faqs} />
    </ArticleLayout>
  );
}
