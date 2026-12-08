import type { Metadata } from "next";
import Link from "next/link";
import { pageMetadata } from "@/lib/metadata";
import { getBlogPost } from "@/data/blog";
import { ArticleLayout } from "@/components/blog/ArticleLayout";
import { ArticleToC } from "@/components/blog/ArticleToC";
import { ArticleFAQ } from "@/components/blog/ArticleFAQ";
import { ArticleChecklist } from "@/components/blog/ArticleChecklist";
import { whatsappMessages } from "@/lib/whatsapp";

const slug = "website-launch-checklist";
const post = getBlogPost(slug)!;

export const metadata: Metadata = pageMetadata({
  title: post.title,
  description: post.description,
  path: `/blog/${slug}`,
  article: post,
  keywords: [
    "website launch checklist",
    "website pre-launch checklist",
    "things to check before launching a website",
    "new website launch SEO checklist",
    "website go live checklist",
    "small business website launch",
  ],
});

const faqs = [
  {
    question: "What is the most common mistake when launching a website?",
    answer:
      "Leaving search engines blocked. Many sites are built with a noindex rule or a robots.txt block so the unfinished version stays out of Google. If nobody removes it at launch, the new site can’t appear in search results.",
  },
  {
    question: "Do I need to submit my new website to Google?",
    answer:
      "Google can find a site without it, but Google’s own documentation says submitting a sitemap in Search Console might speed up discovery. It takes a few minutes and also lets you see indexing problems early.",
  },
  {
    question: "How long after launch will my website appear on Google?",
    answer:
      "It varies from a few days to several weeks. Submitting a sitemap and requesting indexing for your homepage in Search Console helps, but Google decides when and what to index.",
  },
  {
    question: "Should I launch on a Friday?",
    answer:
      "It’s safer to launch early in the week, when you and your developer are available to fix anything that breaks. Avoid launching just before a holiday or a busy sales period.",
  },
  {
    question: "Do I need a privacy policy on a small business website?",
    answer:
      "If your site collects personal data, for example through a contact form or analytics, privacy laws in many countries expect you to explain what you collect and why. The rules differ between countries, so check what applies where you and your customers are.",
  },
];

export default function Article() {
  return (
    <ArticleLayout
      post={post}
      cta={{
        heading: "Launching a new website soon?",
        text: "I can check your site against this list before it goes live, or build your website with all of it included from the start.",
        whatsappMessage: whatsappMessages.webDevelopment,
      }}
    >
      <h2>Quick answer</h2>
      <p>
        Before a website goes live, check five areas: <strong>content</strong> (no placeholder text, correct contact
        details), <strong>forms and calls to action</strong> (every form delivers a real message),{" "}
        <strong>mobile and speed</strong> (it works and loads fast on a phone), <strong>search engines</strong> (no
        leftover noindex or robots.txt block, a sitemap, and unique titles), and <strong>tracking and
        security</strong> (HTTPS, analytics, backups). The single most damaging mistake is forgetting to remove the
        rule that kept the unfinished site out of Google.
      </p>

      <ArticleToC
        items={[
          { id: "content", label: "Content (8 checks)" },
          { id: "forms", label: "Forms and calls to action (6 checks)" },
          { id: "mobile", label: "Mobile, design and accessibility (6 checks)" },
          { id: "seo", label: "Search engines (8 checks)" },
          { id: "speed", label: "Speed (4 checks)" },
          { id: "security", label: "Security, privacy and legal (5 checks)" },
          { id: "after-launch", label: "Tracking and after launch (3 checks)" },
          { id: "faq", label: "Frequently asked questions" },
        ]}
      />

      <p>
        This is the list I work through before any website I build goes live. It’s written for small business
        websites anywhere in the world, but it works for most sites. Tick items off as you go. The ticks only stay
        while this page is open.
      </p>

      <h2 id="content">Content</h2>
      <p>
        Read every page as if you were a customer seeing it for the first time. Placeholder text and wrong phone
        numbers are surprisingly common on launch day, and they’re the first thing visitors notice.
      </p>
      <ArticleChecklist
        title="Content"
        items={[
          { id: "c1", label: "No placeholder text (“Lorem ipsum”) or sample images left anywhere" },
          { id: "c2", label: "Phone number, email, address and opening hours are correct on every page" },
          { id: "c3", label: "Every page has been proofread for spelling and grammar" },
          { id: "c4", label: "Prices, services and offers are current" },
          { id: "c5", label: "Images are your own or properly licensed" },
          { id: "c6", label: "Every image has meaningful alt text", detail: "This helps visitors using screen readers, and helps search engines understand the image." },
          { id: "c7", label: "Links to social profiles go to the right accounts" },
          { id: "c8", label: "A custom 404 page helps lost visitors find their way back" },
        ]}
      />

      <h2 id="forms">Forms and calls to action</h2>
      <p>
        A form that looks fine but never delivers its messages is one of the most expensive launch mistakes,
        because you can lose enquiries for weeks without noticing.
      </p>
      <ArticleChecklist
        title="Forms and calls to action"
        items={[
          { id: "f1", label: "Every form submits, and the message arrives in the right inbox", detail: "Send a real test from each form, on both mobile and desktop. Check the spam folder too." },
          { id: "f2", label: "Visitors see a clear confirmation after submitting" },
          { id: "f3", label: "Form validation shows helpful error messages" },
          { id: "f4", label: "Phone numbers are tap-to-call on mobile" },
          { id: "f5", label: "Chat or WhatsApp buttons open the right number or account" },
          { id: "f6", label: "Every page has a clear next step, such as Call, Get a quote or Book" },
        ]}
      />

      <h2 id="mobile">Mobile, design and accessibility</h2>
      <p>
        Most visitors will see your site on a phone. Test on a real phone, not only by resizing your browser
        window.
      </p>
      <ArticleChecklist
        title="Mobile, design and accessibility"
        items={[
          { id: "m1", label: "Every page has been checked on a real phone" },
          { id: "m2", label: "Nothing scrolls sideways, and text is readable without zooming" },
          { id: "m3", label: "Buttons and links are big enough to tap easily" },
          { id: "m4", label: "The site works in Chrome, Safari, Firefox and Edge" },
          { id: "m5", label: "Text has enough contrast against its background" },
          { id: "m6", label: "You can move through the site using only the keyboard" },
        ]}
      />
      <p>
        For a deeper accessibility check, see our{" "}
        <Link href="/blog/website-accessibility-checklist-small-business">
          website accessibility checklist (WCAG 2.2)
        </Link>
        .
      </p>

      <h2 id="seo">Search engines</h2>
      <p>
        During development, many sites are deliberately hidden from search engines. Google’s{" "}
        <a
          href="https://developers.google.com/search/docs/crawling-indexing/site-move-with-url-changes"
          rel="noopener noreferrer"
        >
          site move guidance
        </a>{" "}
        reminds site owners to remove those noindex rules and robots.txt blocks when the site goes live. It’s the
        most important item on this list.
      </p>
      <ArticleChecklist
        title="Search engines"
        items={[
          { id: "s1", label: "No noindex tag or header is left on pages that should appear in Google" },
          { id: "s2", label: "robots.txt doesn’t block the whole site" },
          { id: "s3", label: "Every page has a unique title and meta description" },
          { id: "s4", label: "Each page has one clear H1 heading" },
          { id: "s5", label: "An XML sitemap exists and lists your real pages" },
          { id: "s6", label: "Canonical tags point to the correct versions of pages" },
          { id: "s7", label: "Old URLs redirect to their new equivalents", detail: "Only needed if you’re replacing an existing site. Use permanent (301 or 308) redirects." },
          { id: "s8", label: "Structured data (schema) passes Google’s Rich Results Test" },
        ]}
      />
      <p>
        If pages still don’t appear after launch, read{" "}
        <Link href="/blog/website-pages-not-indexed-google">why Google isn’t indexing your website pages</Link>.
        To help AI search tools understand your business too, see{" "}
        <Link href="/blog/website-ai-search-engine-visibility">
          how to make your website easier for AI search engines to understand
        </Link>
        .
      </p>

      <h2 id="speed">Speed</h2>
      <p>
        Slow sites lose visitors before they’ve seen anything. Test with{" "}
        <a href="https://pagespeed.web.dev/" rel="noopener noreferrer">
          PageSpeed Insights
        </a>
        , and look at the mobile results first.
      </p>
      <ArticleChecklist
        title="Speed"
        items={[
          { id: "p1", label: "Images are compressed and sized for the screen they’re shown on" },
          { id: "p2", label: "The main content appears quickly on a mobile connection" },
          { id: "p3", label: "The layout doesn’t jump around while the page loads" },
          { id: "p4", label: "No unused plugins, scripts or tracking codes are slowing pages down" },
        ]}
      />
      <p>
        For common causes and fixes, see{" "}
        <Link href="/blog/website-speed-small-business-india">why your website is slow</Link>.
      </p>

      <h2 id="security">Security, privacy and legal</h2>
      <ArticleChecklist
        title="Security, privacy and legal"
        items={[
          { id: "x1", label: "The whole site uses HTTPS, and http:// redirects to https://" },
          { id: "x2", label: "Admin and test accounts have strong passwords, and unused accounts are deleted" },
          { id: "x3", label: "Automatic backups are set up, and you know how to restore one" },
          { id: "x4", label: "A privacy policy explains what personal data the site collects" },
          { id: "x5", label: "Cookie consent is in place if your site needs it where you operate" },
        ]}
      />
      <p>
        Privacy and cookie rules depend on your country and where your visitors are. Check the rules that apply
        to you rather than copying another site’s policy. For more on protecting your site, see our{" "}
        <Link href="/blog/website-security-checklist-small-business">website security checklist</Link>.
      </p>

      <h2 id="after-launch">Tracking and after launch</h2>
      <p>
        You can’t improve what you don’t measure. Set these up on launch day, so you have data from the very first
        visitor.
      </p>
      <ArticleChecklist
        title="Tracking and after launch"
        items={[
          { id: "a1", label: "Analytics is installed, and form submissions are tracked as key events" },
          { id: "a2", label: "The site is verified in Google Search Console and Bing Webmaster Tools, with the sitemap submitted" },
          { id: "a3", label: "Your Google Business Profile and social profiles link to the new website" },
        ]}
      />
      <p>
        Google says submitting a sitemap is optional but{" "}
        <a
          href="https://developers.google.com/search/docs/monitor-debug/search-console-start"
          rel="noopener noreferrer"
        >
          can speed up discovery
        </a>
        . For lead tracking, see{" "}
        <Link href="/blog/track-website-and-ad-enquiries">how to track enquiries from your website and ads</Link>.
      </p>
      <p>
        In the first week after launch, check Search Console for indexing errors, send another test through each
        form, and look at the site on your phone again. Small problems are easiest to fix early.
      </p>

      <ArticleFAQ faqs={faqs} />

      <p>
        Planning a new website? Start with a clear{" "}
        <Link href="/blog/how-to-write-website-brief">website brief</Link>, or see what I offer on my{" "}
        <Link href="/services/web-development">web development service</Link> page.
      </p>
    </ArticleLayout>
  );
}
