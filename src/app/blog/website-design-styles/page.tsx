import type { Metadata } from "next";
import Link from "next/link";
import { pageMetadata } from "@/lib/metadata";
import { getBlogPost } from "@/data/blog";
import { ArticleLayout } from "@/components/blog/ArticleLayout";
import { ArticleToC } from "@/components/blog/ArticleToC";
import { ArticleFAQ } from "@/components/blog/ArticleFAQ";
import { ComparisonTable } from "@/components/blog/ArticleWidgets";
import { DesignExample } from "@/components/blog/DesignExample";

const slug = "website-design-styles";
const post = getBlogPost(slug)!;

export const metadata: Metadata = pageMetadata({
  title: post.title,
  description: post.description,
  path: `/blog/${slug}`,
  article: post,
  keywords: [
    "website design styles",
    "bento grid website",
    "types of website design",
    "modern website design",
    "dark website design",
    "elegant website design",
  ],
});

const rows = [
  { label: "Modern", a: "Clinics, hotels, local services", b: "Can look plain without good photos" },
  { label: "Bento", a: "Cafes, property, products with many features", b: "Too many tiles feel messy" },
  { label: "Glow", a: "Apps, tech, photography, events", b: "Dark pages need careful contrast" },
  { label: "Magazine", a: "Fashion, salons, creative brands", b: "Long business names don’t fit well" },
  { label: "Bold", a: "Gyms, sports, offers", b: "Can feel too loud for serious topics" },
  { label: "Elegant", a: "Jewellery, weddings, premium services", b: "Needs excellent photos" },
];

const faqs = [
  {
    question: "Which website style is best for a small business?",
    answer:
      "Modern is the safest choice because it is clear and works with most content. Choose another style when it fits how customers see your business, such as elegant for jewellery or bold for a gym.",
  },
  {
    question: "What is a bento grid website?",
    answer:
      "It is a layout made of rounded tiles in different sizes, like the sections of a Japanese bento box. Each tile holds one idea, which makes the page quick to scan.",
  },
  {
    question: "Does website style affect Google ranking?",
    answer:
      "Google doesn't rank a page higher for being bento or dark. Style matters indirectly, because heavy images, slow effects and hard-to-read text can hurt the experience.",
  },
  {
    question: "Can I mix two styles?",
    answer:
      "Yes, if one leads. For example, use a modern layout with magazine-size headings. Mixing three or more usually makes a page look unplanned.",
  },
];

export default function Article() {
  return (
    <ArticleLayout
      post={post}
      cta={{
        heading: "Found a style you like?",
        text: "Send me your preview and I'll suggest how to make it work with your photos, services and customers.",
        whatsappMessage: "Hi Utsav, I like this website style: ",
      }}
    >
      <h2>Quick answer</h2>
      <p>
        Choose <strong>modern</strong> if you want a safe, clear website. Choose <strong>bento</strong> when you have many small things
        to show, <strong>glow</strong> for tech and creative work, <strong>magazine</strong> for fashion and beauty,{" "}
        <strong>bold</strong> for energy, and <strong>elegant</strong> for premium products.
      </p>
      <p>
        You can try all six with your own business name in the <Link href="/website-preview">free website preview tool</Link>.
      </p>

      <ArticleToC
        items={[
          { id: "compare", label: "The six styles compared" },
          { id: "modern", label: "Modern" },
          { id: "bento", label: "Bento" },
          { id: "glow", label: "Glow" },
          { id: "magazine", label: "Magazine" },
          { id: "bold", label: "Bold" },
          { id: "elegant", label: "Elegant" },
          { id: "choose", label: "How to choose in 10 minutes" },
          { id: "mistakes", label: "Style mistakes to avoid" },
          { id: "faq", label: "Frequently asked questions" },
        ]}
      />

      <h2 id="compare">The six styles compared</h2>
      <ComparisonTable colA="Works well for" colB="Watch out for" rows={rows} />

      <h2 id="modern">1. Modern</h2>
      <p>
        White space, one main colour, rounded buttons and a clear picture beside the headline. People know how to use it straight
        away, which is why it suits clinics, hotels and local services.
      </p>
      <DesignExample
        design={{ name: "Casa Neem", city: "Goa", type: "hotel", color: "forest", style: "modern" }}
        caption="Modern: clear and friendly."
      />

      <h2 id="bento">2. Bento</h2>
      <p>
        Information sits in rounded tiles of different sizes. The largest tile holds your main message and smaller ones hold
        services, timings or offers. On a phone, the tiles stack neatly.
      </p>
      <p>Keep one idea in each tile. If a tile needs a paragraph, it belongs on its own page.</p>
      <DesignExample
        design={{ name: "Cafe Chulbuli", city: "Surat", type: "restaurant", color: "sunset", style: "bento" }}
        caption="Bento: easy to scan."
      />

      <h2 id="glow">3. Glow</h2>
      <p>
        A dark background with soft coloured light and glass-like panels. It makes screens, photos and films stand out, so it suits
        apps, photographers and event companies.
      </p>
      <p>Text must stay bright and large. Use real colour gradients in code, not huge background images, to keep the page fast.</p>
      <DesignExample
        design={{ name: "Taskberry", city: "", type: "startup", color: "violet", style: "glow" }}
        caption="Glow: made for a launch."
      />

      <h2 id="magazine">4. Magazine</h2>
      <p>
        The business name fills the page like a magazine cover, with one strong picture below. It is memorable and needs very little
        text. Short names work best. A long name becomes small and loses the effect.
      </p>
      <DesignExample
        design={{ name: "DROP NO.9", city: "", type: "fashion", color: "mono", style: "magazine" }}
        caption="Magazine: the name is the design."
      />

      <h2 id="bold">5. Bold</h2>
      <p>
        Strong colour, capital letters and direct words. It suits gyms, sports and time-limited offers. Keep sentences short, because
        long text in capitals is tiring to read.
      </p>
      <DesignExample
        design={{ name: "Pulse Yard", city: "", type: "gym", color: "forest", style: "bold" }}
        caption="Bold: loud and full of energy."
      />

      <h2 id="elegant">6. Elegant</h2>
      <p>
        Classic letters, thin lines and plenty of space. It tells people that quality matters here. The photos do most of the work, so
        plan a proper photo shoot before you choose it.
      </p>
      <DesignExample
        design={{ name: "Noorvi Jewels", city: "Jaipur", type: "jewellery", color: "gold", style: "elegant" }}
        caption="Elegant: calm and premium."
      />

      <h2 id="choose">How to choose in 10 minutes</h2>
      <ol>
        <li>Write three words customers should feel, such as “calm, clean, trusted”.</li>
        <li>Look at the photos you really have. Few photos? Choose modern or bento.</li>
        <li>Make two previews with your business name, in two different styles.</li>
        <li>Send both links to five customers and ask, “Which one would you contact?”</li>
        <li>Choose the answer you hear most, even if it isn’t your own favourite.</li>
      </ol>
      <p>Next, pick your colours with this <Link href="/blog/how-to-choose-website-colors">guide to website colours</Link>.</p>

      <h2 id="mistakes">Style mistakes to avoid</h2>
      <ul>
        <li><strong>Following a trend that doesn’t fit.</strong> A glowing dark page can make a family clinic feel cold.</li>
        <li><strong>Choosing only on a computer.</strong> Look at the phone version before you decide.</li>
        <li><strong>Hiding the contact button.</strong> No style is worth a lost enquiry.</li>
        <li><strong>Adding effects everywhere.</strong> One special detail is remembered. Ten slow the page down.</li>
      </ul>
      <p>
        Style is only one part of a good site. See <Link href="/blog/website-trends-2027">which 2027 website trends are worth your money</Link>.
      </p>

      <ArticleFAQ faqs={faqs} />
    </ArticleLayout>
  );
}
