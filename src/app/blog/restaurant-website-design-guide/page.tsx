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

const slug = "restaurant-website-design-guide";
const post = getBlogPost(slug)!;

export const metadata: Metadata = pageMetadata({
  title: post.title,
  description: post.description,
  path: `/blog/${slug}`,
  article: post,
  keywords: [
    "restaurant website design",
    "cafe website design",
    "restaurant website ideas",
    "online menu website",
    "restaurant website India",
    "direct food ordering website",
  ],
});

const rows = [
  { label: "Delivery apps", a: "New people can discover you", b: "They charge fees and set many of the rules" },
  { label: "Your own website", a: "Regular guests can order directly", b: "You handle delivery, support and marketing" },
];

const checklist = [
  { id: "item-1", label: "Menu is real text, not only a PDF or photo" },
  { id: "item-2", label: "Prices and timings are correct today" },
  { id: "item-3", label: "Veg and non-veg items are marked clearly" },
  { id: "item-4", label: "Call, map and booking buttons work on a phone" },
  { id: "item-5", label: "Holiday timings are easy to update" },
  { id: "item-6", label: "FSSAI number is shown" },
  { id: "item-7", label: "Photos show our real food" },
  { id: "item-8", label: "A test order or booking has been completed" },
];

const faqs = [
  {
    question: "Does a small restaurant need a website?",
    answer:
      "It helps when guests search for your menu, timings or table booking. If you have only a few tables and a full Google Business Profile, a one-page website with the menu is enough to start.",
  },
  {
    question: "Is a PDF menu bad for a website?",
    answer:
      "A PDF is hard to read on a phone because people must zoom and scroll sideways. Put the menu on the page as text, and offer the PDF only as an extra for printing.",
  },
  {
    question: "Can I take food orders on my own website?",
    answer:
      "Yes. You can start with a WhatsApp order button, then add a cart and online payment later. Plan who accepts orders, who delivers and what happens when an item is finished.",
  },
  {
    question: "How much does a restaurant website cost?",
    answer:
      "My small business websites start from ₹12,000, or US$250 for clients outside India. An online ordering system with payments and order tracking costs more because it needs extra development and testing.",
  },
];

export default function Article() {
  return (
    <ArticleLayout
      post={post}
      cta={{
        heading: "Planning a restaurant or cafe website?",
        text: "Tell me if you need a menu, table booking or direct orders, and I'll suggest the simplest setup.",
        whatsappMessage: "Hi Utsav, I'd like a website for my restaurant or cafe. We need: ",
      }}
    >
      <h2>Quick answer</h2>
      <p>
        A restaurant website should answer four questions in seconds: <strong>what’s on the menu, what does it cost, when are you open
        and how do I get there?</strong> Put the menu on the page as text, show a booking or order button, and use photos of your real
        food.
      </p>
      <p>
        See an idea with your own name in the <Link href="/website-preview">free website preview tool</Link>. Choose “Restaurant”, then try Bento.
      </p>

      <ArticleToC
        items={[
          { id: "first", label: "What guests look for first" },
          { id: "menu", label: "Put the menu on the page" },
          { id: "orders", label: "Table booking and orders" },
          { id: "direct", label: "Delivery apps or your own website?" },
          { id: "rules", label: "India: show your FSSAI number" },
          { id: "design", label: "Design ideas for restaurants" },
          { id: "local", label: "Showing up in local search" },
          { id: "checklist", label: "Restaurant website checklist" },
          { id: "faq", label: "Frequently asked questions" },
        ]}
      />

      <h2 id="first">What guests look for first</h2>
      <p>
        Most people who open a restaurant website are already hungry or planning an evening. They don’t want your full story first. Put
        these at the top:
      </p>
      <ul>
        <li>Type of food and your area.</li>
        <li>Today’s timings.</li>
        <li>Buttons for menu, directions, and booking or ordering.</li>
      </ul>

      <h2 id="menu">Put the menu on the page</h2>
      <p>
        A photo or PDF of a printed menu is the most common problem. On a phone, guests must zoom in and drag it around. Search engines
        also understand normal page text more easily than words inside a picture.
      </p>
      <ul>
        <li>Group dishes as you do in the restaurant.</li>
        <li>Write one short line for dishes people may not know.</li>
        <li>Mark vegetarian, non-vegetarian, Jain and spicy options clearly.</li>
        <li>Tell guests how to ask about allergies.</li>
        <li>Make prices easy for you to change, because old prices cause arguments.</li>
      </ul>

      <h2 id="orders">Table booking and orders</h2>
      <p>
        For a small cafe, a call button and a WhatsApp button may be enough. A busier place can use a form that asks for date, time,
        number of guests and phone number. Say clearly if the table is confirmed or only requested.
      </p>
      <p>
        For orders, start with a short list of dishes that travel well. Show the delivery area, minimum order and expected time before
        people pay.
      </p>

      <h2 id="direct">Delivery apps or your own website?</h2>
      <ComparisonTable colA="Good part" colB="Difficult part" rows={rows} />
      <p>
        You don’t have to leave the apps. Many places use them to meet new customers and use their own website for regular guests,
        parties and bulk orders. Check the current fees and terms in your own agreement before you compare costs.
      </p>

      <h2 id="rules">India: show your FSSAI number</h2>
      <p>
        FSSAI requires food businesses to display their licence or registration number at the premises and, under a 2021 order, to mention
        it on receipts, invoices and bills. I suggest adding it to your website footer too. It’s easy, and guests can check it on
        FSSAI’s FoSCoS website. Ask your food licence adviser what applies to online orders in your case.
      </p>

      <h2 id="design">Design ideas for restaurants</h2>
      <p><strong>Bento tiles</strong> suit cafes. Menu, timings and offers each get a tile.</p>
      <DesignExample
        design={{ name: "Cafe Chulbuli", city: "Surat", type: "restaurant", color: "sunset", style: "bento" }}
        caption="A playful cafe homepage."
      />
      <p><strong>An elegant page</strong> suits fine dining, where photos and space create the mood.</p>
      <DesignExample
        design={{ name: "Saffron Lane", city: "Mumbai", type: "restaurant", color: "gold", style: "elegant" }}
        caption="A calm homepage for fine dining."
      />
      <p>Choosing colours? Read <Link href="/blog/how-to-choose-website-colors">how to choose website colours</Link>.</p>

      <h2 id="local">Showing up in local search</h2>
      <ul>
        <li>Keep timings the same on your website and <Link href="/blog/google-business-profile-guide-india">Google Business Profile</Link>, especially on festivals.</li>
        <li>Add your website and menu link to the profile.</li>
        <li>Make separate pages for party hall, catering or tiffin service if you offer them.</li>
        <li>Read <Link href="/blog/get-more-customers-google-maps">how to get more customers from Google Maps</Link>.</li>
      </ul>

      <h2 id="checklist">Restaurant website checklist</h2>
      <ArticleChecklist title="Is your restaurant website ready?" items={checklist} />

      <ArticleFAQ faqs={faqs} />
      <p>
        Source: FSSAI order on{" "}
        <a href="https://www.fssai.gov.in/upload/advisories/2021/10/6156936ac80bbOrder_License_Number_Print_01_10_2021.pdf" target="_blank" rel="noopener noreferrer">
          licence numbers on receipts and invoices
        </a>
        . This article is general information, not legal advice.
      </p>
    </ArticleLayout>
  );
}
