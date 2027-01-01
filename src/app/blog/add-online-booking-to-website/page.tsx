import type { Metadata } from "next";
import Link from "next/link";
import { pageMetadata } from "@/lib/metadata";
import { getBlogPost } from "@/data/blog";
import { ArticleLayout } from "@/components/blog/ArticleLayout";
import { ArticleToC } from "@/components/blog/ArticleToC";
import { ArticleFAQ } from "@/components/blog/ArticleFAQ";
import { ArticleChecklist } from "@/components/blog/ArticleChecklist";
import { ComparisonTable } from "@/components/blog/ArticleWidgets";
import { whatsappMessages } from "@/lib/whatsapp";

const slug = "add-online-booking-to-website";
const post = getBlogPost(slug)!;

export const metadata: Metadata = pageMetadata({
  title: post.title,
  description: post.description,
  path: `/blog/${slug}`,
  article: post,
  keywords: [
    "online booking system for website",
    "how to add booking to website",
    "appointment booking website",
    "salon booking website",
    "booking system for small business",
    "online appointment system India",
  ],
});

const options = [
  { label: "Request form or WhatsApp", a: "Few bookings, or each job needs a quote", b: "Someone must confirm every booking by hand" },
  { label: "Booking tool embedded in your site", a: "Standard appointments; live in a day or two", b: "Monthly fee, limited design and rules" },
  { label: "WordPress booking plugin", a: "You already have a WordPress site", b: "Plugin updates, conflicts and paid add-ons" },
  { label: "Custom booking system", a: "Special rules, several staff or branches, own admin panel", b: "Higher upfront cost and longer build" },
];

const checklist = [
  { id: "hours", label: "Working hours, breaks and holidays are correct" },
  { id: "double", label: "Two people can’t book the same slot", detail: "Test by booking from two phones at the same time." },
  { id: "buffer", label: "There is a gap between appointments if you need one" },
  { id: "notice", label: "Last-minute bookings are limited to a notice period you can handle" },
  { id: "confirm", label: "The customer gets a confirmation with date, time and address" },
  { id: "reminder", label: "A reminder goes out before the appointment" },
  { id: "cancel", label: "Customers can cancel or reschedule themselves" },
  { id: "staff", label: "You or your staff are notified of each booking" },
  { id: "phone", label: "The whole flow works on a phone with one hand" },
  { id: "privacy", label: "You only ask for details you need, and your privacy policy covers them" },
];

const faqs = [
  {
    question: "How do I add online booking to my website?",
    answer:
      "The quickest way is to embed a booking tool's calendar on your site. If you use WordPress, a booking plugin can do it. If you have special rules, several staff members or need your own admin panel, a developer can build a custom booking system.",
  },
  {
    question: "How much does a booking system cost?",
    answer:
      "Many booking tools have a free or low-cost plan. In my own pricing, adding booking to a website starts from around ₹8,000, and a system with staff logins, payments and several branches costs more because it is closer to a web app.",
  },
  {
    question: "Should customers pay when they book?",
    answer:
      "Taking a deposit can reduce no-shows, but it also adds a step. It suits long or high-value appointments. For short, low-cost services, a reminder and easy rescheduling are often enough.",
  },
  {
    question: "Is WhatsApp enough for taking bookings?",
    answer:
      "It can be when you have a few bookings a day. Once you miss messages, double-book or spend a long time agreeing on a slot, a booking page that shows real availability saves time. You can still use WhatsApp for questions.",
  },
];

export default function Article() {
  return (
    <ArticleLayout
      post={post}
      cta={{
        heading: "Want bookings on your website?",
        text: "Tell me what customers book, how many staff you have and how you take bookings today. I’ll suggest the simplest option that works.",
        whatsappMessage: whatsappMessages.webDevelopment,
      }}
    >
      <h2>Quick answer</h2>
      <p>
        You can add online booking to a website in four ways: a <strong>request form or WhatsApp button</strong>, an{" "}
        <strong>embedded booking tool</strong>, a <strong>WordPress plugin</strong>, or a{" "}
        <strong>custom booking system</strong>. For standard appointments, start with an embedded tool. Choose custom when
        you have special rules, several staff or branches, or want bookings, customers and payments in your own admin
        panel.
      </p>

      <ArticleToC
        items={[
          { id: "why", label: "What online booking solves" },
          { id: "options", label: "Four ways to add booking" },
          { id: "features", label: "Features that matter" },
          { id: "steps", label: "How to set it up" },
          { id: "noshow", label: "How to reduce no-shows" },
          { id: "checklist", label: "Test checklist" },
          { id: "faq", label: "Frequently asked questions" },
        ]}
      />

      <h2 id="why">What online booking solves</h2>
      <p>
        Customers often look for a salon, clinic or studio in the evening, when nobody is answering the phone. A booking
        page lets them pick a free slot there and then. It also ends the back-and-forth of “Is 5 pm free?” and gives you
        one calendar instead of a notebook, calls and chats.
      </p>

      <h2 id="options">Four ways to add booking</h2>
      <ComparisonTable colA="Good for" colB="Watch out for" rows={options} />

      <h2 id="features">Features that matter</h2>
      <ul>
        <li>
          <strong>Real availability:</strong> only free slots are shown, and a slot is locked as soon as it is booked.
        </li>
        <li>
          <strong>Service length:</strong> a haircut and a bridal session need different amounts of time.
        </li>
        <li>
          <strong>Staff choice:</strong> customers can pick a person, or “anyone available”.
        </li>
        <li>
          <strong>Confirmation and reminder:</strong> by email, SMS or WhatsApp.
        </li>
        <li>
          <strong>Self-service changes:</strong> cancel and reschedule from a link.
        </li>
        <li>
          <strong>Payments:</strong> optional, for deposits or full prepayment.
        </li>
      </ul>
      <p>
        Building this for a clinic as an app? See{" "}
        <Link href="/blog/doctor-appointment-app-features">doctor appointment app features</Link>.
      </p>

      <h2 id="steps">How to set it up</h2>
      <ol>
        <li>List your services with their length and price.</li>
        <li>Write down your rules: hours, breaks, notice period, and how many people you can serve at once.</li>
        <li>Pick the simplest option from the table that covers those rules.</li>
        <li>
          Put a “Book now” button in the header, on the homepage and on each service page, linking straight to that
          service.
        </li>
        <li>Add the booking link to your Google Business Profile and Instagram bio.</li>
        <li>Track completed bookings, not just page visits.</li>
      </ol>
      <p>
        For step 5, follow the <Link href="/blog/google-business-profile-guide-india">Google Business Profile guide</Link>
        . For step 6, see <Link href="/blog/track-website-and-ad-enquiries">how to track enquiries</Link>.
      </p>

      <h2 id="noshow">How to reduce no-shows</h2>
      <ul>
        <li>Send a reminder the day before, with a one-tap way to reschedule.</li>
        <li>Include the address, a map link and what to bring.</li>
        <li>Take a small deposit for long appointments, and state the refund rule clearly.</li>
        <li>Keep a waiting list so a cancelled slot can be filled.</li>
      </ul>
      <p>
        Reminders on WhatsApp are easy to automate. See{" "}
        <Link href="/blog/whatsapp-automation-small-business">WhatsApp automation for small businesses</Link>. Running a clinic? See the{" "}
        <Link href="/blog/clinic-website-guide">clinic website guide</Link>. Running a salon or
        restaurant? See the <Link href="/blog/salon-website-design-guide">salon website guide</Link> and the{" "}
        <Link href="/blog/restaurant-website-design-guide">restaurant website guide</Link>.
      </p>

      <h2 id="checklist">Test checklist</h2>
      <ArticleChecklist title="Before you switch booking on" items={checklist} />

      <ArticleFAQ faqs={faqs} />
    </ArticleLayout>
  );
}
