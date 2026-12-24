import type { Metadata } from "next";
import Link from "next/link";
import { pageMetadata } from "@/lib/metadata";
import { getBlogPost } from "@/data/blog";
import { ArticleLayout } from "@/components/blog/ArticleLayout";
import { ArticleToC } from "@/components/blog/ArticleToC";
import { ArticleFAQ } from "@/components/blog/ArticleFAQ";
import { ComparisonTable } from "@/components/blog/ArticleWidgets";

const slug = "whatsapp-automation-small-business";
const post = getBlogPost(slug)!;

export const metadata: Metadata = pageMetadata({
  title: post.title,
  description: post.description,
  path: `/blog/${slug}`,
  article: post,
  keywords: [
    "WhatsApp automation",
    "WhatsApp automation for small business",
    "WhatsApp Business API pricing India",
    "WhatsApp auto reply for business",
    "WhatsApp Business app vs API",
    "WhatsApp chatbot for business",
  ],
});

const appVsApi = [
  { label: "Cost", a: "Free", b: "Meta charges per delivered message, and most providers add a fee" },
  { label: "Setup", a: "Minutes, on your phone", b: "Business account, phone number and a provider or developer" },
  { label: "Automatic replies", a: "Greeting, away message, quick replies", b: "Full flows, chatbots, AI replies" },
  { label: "Connects to your website or CRM", a: "No", b: "Yes" },
  { label: "Starting a conversation", a: "You type and send it yourself", b: "Approved templates, to people who opted in" },
  { label: "Best for", a: "One person or a small team", b: "Many enquiries, reminders and order updates" },
];

const faqs = [
  {
    question: "Is WhatsApp automation free?",
    answer:
      "The basic tools in the WhatsApp Business app are free: greeting messages, away messages and quick replies. The WhatsApp Business Platform (API) is paid. Meta charges per delivered message by category and country, with 1,000 free service messages a month for each business phone number.",
  },
  {
    question: "Can my number get blocked for automating WhatsApp?",
    answer:
      "Yes, if you use unofficial bulk-sending tools or message people who never agreed to hear from you. Use the WhatsApp Business app or the official platform, message only people who opted in, and make it easy to stop.",
  },
  {
    question: "Do I need the WhatsApp Business API?",
    answer:
      "Not at first. Move to it when you miss messages, when several people need to answer from one number, or when you want your website or booking system to send messages automatically.",
  },
  {
    question: "Are replies to customers free on the WhatsApp API?",
    answer:
      "Partly. Since 1 October 2026, each business phone number gets 1,000 free service messages a month, and Meta charges for service messages after that. Messages in the free entry point window, which can open when someone messages you from a click-to-WhatsApp ad, are not charged, except for Meta Business Agent messages.",
  },
];

export default function Article() {
  return (
    <ArticleLayout
      post={post}
      cta={{
        heading: "Losing enquiries on WhatsApp?",
        text: "Tell me how enquiries reach you today and what happens next. I’ll suggest what to automate first, and what to leave to a person.",
      }}
    >
      <h2>Quick answer</h2>
      <p>
        Start free: in the <strong>WhatsApp Business app</strong>, set up a greeting, an away message, quick replies and
        labels. Move to the <strong>WhatsApp Business Platform (API)</strong> when you need reminders, order updates or
        replies triggered by your website. There, <strong>Meta charges per delivered message</strong>, with{" "}
        <strong>1,000 free service messages a month</strong> per business number since 1 October 2026. Only message people
        who agreed to it.
      </p>

      <ArticleToC
        items={[
          { id: "app", label: "What you can automate for free" },
          { id: "compare", label: "Business app vs API" },
          { id: "pricing", label: "What the API costs in India" },
          { id: "ideas", label: "Six automations worth setting up" },
          { id: "rules", label: "Rules that keep your number safe" },
          { id: "start", label: "How to start" },
          { id: "faq", label: "Frequently asked questions" },
        ]}
      />

      <h2 id="app">What you can automate for free</h2>
      <ul>
        <li>
          <strong>Greeting message:</strong> sent when someone writes for the first time. Ask one useful question, such as
          “Which service are you looking for?”
        </li>
        <li>
          <strong>Away message:</strong> tells people when you’ll reply. A clear time is better than silence.
        </li>
        <li>
          <strong>Quick replies:</strong> save answers about price, address and timings, and send them with a shortcut.
        </li>
        <li>
          <strong>Labels:</strong> mark chats as new, quoted, paid or follow-up.
        </li>
      </ul>
      <p>
        For setup, see <Link href="/blog/whatsapp-business-for-small-business">how to use WhatsApp Business</Link>.
      </p>

      <h2 id="compare">Business app vs API</h2>
      <ComparisonTable colA="WhatsApp Business app" colB="WhatsApp Business Platform (API)" rows={appVsApi} />

      <h2 id="pricing">What the API costs in India</h2>
      <p>
        Since July 2025, Meta has charged for each <strong>delivered message</strong> from a business to a user. The price
        depends on the category and the customer’s country:
      </p>
      <ul>
        <li>
          <strong>Marketing:</strong> offers and promotions. The most expensive category.
        </li>
        <li>
          <strong>Utility:</strong> order updates and appointment reminders.
        </li>
        <li>
          <strong>Authentication:</strong> one-time passwords.
        </li>
        <li>
          <strong>Service:</strong> your normal replies within 24 hours of the customer’s last message.
        </li>
      </ul>
      <p>
        <strong>What changed on 1 October 2026:</strong> service replies are no longer unlimited and free. Each business
        phone number gets 1,000 free a month, then Meta charges for each one. Utility messages sent in reply to a customer
        are charged again too. Many older guides still say both are free.
      </p>
      <p>
        For India, news reports put marketing messages at about <strong>₹0.86 each</strong> and utility messages at about{" "}
        <strong>₹0.12 each</strong>, before tax. Your provider may add its own fee, so check Meta’s current rate card and
        your provider’s price list. As an example, 500 appointment reminders at that rate cost about ₹60 in Meta charges.
      </p>

      <h2 id="ideas">Six automations worth setting up</h2>
      <ol>
        <li>
          <strong>Website form to WhatsApp:</strong> the customer gets an instant confirmation and you get an alert.
        </li>
        <li>
          <strong>Appointment reminder:</strong> sent the day before, with a link to reschedule. Pair it with{" "}
          <Link href="/blog/add-online-booking-to-website">online booking on your website</Link>.
        </li>
        <li>
          <strong>Order updates:</strong> confirmed, packed, shipped, delivered.
        </li>
        <li>
          <strong>First questions:</strong> a short menu collects the service, area and date before a person joins.
        </li>
        <li>
          <strong>Payment reminder:</strong> polite, with a payment link and the invoice number.
        </li>
        <li>
          <strong>Review request:</strong> sent after the job is done, linking to your Google reviews.
        </li>
      </ol>

      <h2 id="rules">Rules that keep your number safe</h2>
      <ul>
        <li>Message only people who opted in, and record when and how they did.</li>
        <li>Avoid unofficial bulk-sender tools and bought number lists.</li>
        <li>Always offer a way to reach a person, and a way to stop messages.</li>
        <li>If a bot is answering, say so. Don’t let it guess prices or make promises.</li>
        <li>Send offers rarely. People block numbers that send too many.</li>
      </ul>

      <h2 id="start">How to start</h2>
      <ol>
        <li>For one week, write down the questions people ask most.</li>
        <li>Turn the top five into quick replies in the free app.</li>
        <li>Choose the one step you repeat most, such as reminders, and automate only that.</li>
        <li>Measure reply time and bookings before and after.</li>
      </ol>
      <p>
        To connect WhatsApp with forms, sheets and your CRM, compare{" "}
        <Link href="/blog/zapier-vs-make-vs-n8n">Zapier, Make and n8n</Link>. For wider ideas, see{" "}
        <Link href="/blog/ai-automations-for-small-business">10 AI automations for small businesses</Link>.
      </p>

      <ArticleFAQ faqs={faqs} />

      <p>
        Source for the charging rules:{" "}
        <a
          href="https://developers.facebook.com/documentation/business-messaging/whatsapp/pricing"
          target="_blank"
          rel="noopener noreferrer"
        >
          Meta, Pricing on the WhatsApp Business Platform
        </a>
        , checked on 24 December 2026.
      </p>
    </ArticleLayout>
  );
}
