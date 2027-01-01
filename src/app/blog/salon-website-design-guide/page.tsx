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

const slug = "salon-website-design-guide";
const post = getBlogPost(slug)!;

export const metadata: Metadata = pageMetadata({
  title: post.title,
  description: post.description,
  path: `/blog/${slug}`,
  article: post,
  keywords: [
    "salon website design",
    "beauty parlour website",
    "hair salon website",
    "salon website ideas",
    "salon booking website",
    "website for beauty salon",
  ],
});

const rows = [
  { label: "WhatsApp button", a: "One chair or a small team", b: "You must reply quickly" },
  { label: "Request form", a: "Bridal and longer services", b: "You still confirm each booking" },
  { label: "Live calendar", a: "Several staff, many short visits", b: "Staff must keep it up to date" },
];

const checklist = [
  { id: "item-1", label: "Salon name, area, phone and timings are correct" },
  { id: "item-2", label: "Main services show a price or a “from” price" },
  { id: "item-3", label: "Photos are of our own work, with permission" },
  { id: "item-4", label: "Booking or WhatsApp button is easy to reach" },
  { id: "item-5", label: "Bridal work has its own page" },
  { id: "item-6", label: "Parking, map and landmark are shown" },
  { id: "item-7", label: "Cancellation rules are clear" },
  { id: "item-8", label: "The site works well on a phone" },
];

const faqs = [
  {
    question: "Does a salon need a website if it has Instagram?",
    answer:
      "Instagram is good for showing new work. A website answers practical questions about prices, timings, location and booking, and can appear when people search on Google. They work best together.",
  },
  {
    question: "How much does a salon website cost?",
    answer:
      "My small business websites start from ₹12,000, or US$250 for clients outside India. Live booking, online payments and extra pages increase the price.",
  },
  {
    question: "Should a salon show prices on its website?",
    answer:
      "Showing at least a starting price helps people decide and saves you repeated messages. For services that depend on hair length or product, write a 'from' price and explain what changes it.",
  },
  {
    question: "Can clients pay an advance online?",
    answer:
      "Yes. A website can take a deposit through a payment gateway, which can help with bridal dates and missed appointments. Show your refund and cancellation rules before payment.",
  },
];

export default function Article() {
  return (
    <ArticleLayout
      post={post}
      cta={{
        heading: "Planning a website for your salon?",
        text: "Tell me your services and how clients book today. I'll suggest simple pages and a booking option that fit.",
        whatsappMessage: "Hi Utsav, I'd like a website for my salon. We are in: ",
      }}
    >
      <h2>Quick answer</h2>
      <p>
        A good salon website shows <strong>your own work, clear prices, your location and one easy way to book</strong>. Start with five
        pages: home, services and prices, gallery, bridal, and contact. Most clients will open it on a phone, so design that first.
      </p>
      <p>
        Want to see one with your salon’s name? Use the <Link href="/website-preview">free website preview tool</Link> and choose “Salon”.
      </p>

      <ArticleToC
        items={[
          { id: "why", label: "Instagram or website?" },
          { id: "pages", label: "Pages a salon website needs" },
          { id: "prices", label: "How to show prices" },
          { id: "photos", label: "Photos that bring bookings" },
          { id: "booking", label: "Choosing a booking option" },
          { id: "design", label: "Design ideas for salons" },
          { id: "local", label: "Helping local clients find you" },
          { id: "checklist", label: "Salon website checklist" },
          { id: "faq", label: "Frequently asked questions" },
        ]}
      />

      <h2 id="why">Instagram or website?</h2>
      <p>
        Use both. Instagram shows your latest work to people who follow you. A website helps the person who searches “bridal makeup near
        me” and wants a price, a map and a time. On Instagram, those answers get lost under new posts.
      </p>

      <h2 id="pages">Pages a salon website needs</h2>
      <ul>
        <li><strong>Home:</strong> what you do, your area, timings and a booking button.</li>
        <li><strong>Services and prices:</strong> grouped as hair, skin, nails and makeup.</li>
        <li><strong>Gallery:</strong> your best 15 to 25 photos, not every photo.</li>
        <li><strong>Bridal:</strong> packages, trial details, travel and how to hold a date.</li>
        <li><strong>Team:</strong> who works there and what each person is good at.</li>
        <li><strong>Contact:</strong> map, landmark, parking and phone number.</li>
      </ul>

      <h2 id="prices">How to show prices</h2>
      <p>
        “DM for price” makes people leave. If the price changes with hair length or product, write “from” and explain it in one line.
        Group similar services together and keep names simple. “Hair spa, shoulder length” is clearer than “Royal Silk Ritual”.
      </p>

      <h2 id="photos">Photos that bring bookings</h2>
      <ul>
        <li>Use your own work. Clients notice stock photos and lose trust.</li>
        <li>Take pictures near a window, with a plain background and the same angle.</li>
        <li>Ask for written permission before you show a client’s face.</li>
        <li>Don’t edit skin or hair so much that the result isn’t honest.</li>
        <li>Compress photos before upload. Large galleries are a common reason for <Link href="/blog/website-speed-small-business-india">a slow website</Link>.</li>
      </ul>

      <h2 id="booking">Choosing a booking option</h2>
      <ComparisonTable colA="Best for" colB="Remember" rows={rows} />
      <p>
        Start simple. You can add a live calendar when messages become too many to handle. Compare{" "}
        <Link href="/blog/add-online-booking-to-website">four ways to add online booking</Link> before you choose.
      </p>

      <h2 id="design">Design ideas for salons</h2>
      <p>
        <strong>Soft and modern</strong> suits a family salon. Clear sections and gentle colour make prices easy to find.
      </p>
      <DesignExample
        design={{ name: "Glossroom", city: "Surat", type: "salon", color: "rose", style: "modern" }}
        caption="A soft, modern salon homepage."
      />
      <p>
        <strong>Magazine style</strong> suits a studio with a short name and strong photos. It feels like a fashion cover.
      </p>
      <DesignExample
        design={{ name: "Glossroom", city: "", type: "salon", color: "mono", style: "magazine" }}
        caption="The same salon in magazine style."
      />
      <p>See more looks in <Link href="/blog/website-design-styles">six website design styles</Link>.</p>

      <h2 id="local">Helping local clients find you</h2>
      <ul>
        <li>Complete your <Link href="/blog/google-business-profile-guide-india">Google Business Profile</Link> and link it to your website.</li>
        <li>Write your area naturally, for example “Hair and bridal salon in Adajan, Surat”.</li>
        <li>Give bridal makeup its own page, because people search for it separately.</li>
        <li>Ask every happy client for a review. Here is <Link href="/blog/how-to-get-google-reviews">how to do it within Google’s rules</Link>.</li>
      </ul>

      <h2 id="checklist">Salon website checklist</h2>
      <ArticleChecklist title="Is your salon website ready?" items={checklist} />

      <ArticleFAQ faqs={faqs} />
    </ArticleLayout>
  );
}
