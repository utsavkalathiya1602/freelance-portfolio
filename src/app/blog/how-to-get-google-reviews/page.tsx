import type { Metadata } from "next";
import Link from "next/link";
import { pageMetadata } from "@/lib/metadata";
import { getBlogPost } from "@/data/blog";
import { ArticleLayout } from "@/components/blog/ArticleLayout";
import { ArticleToC } from "@/components/blog/ArticleToC";
import { ArticleFAQ } from "@/components/blog/ArticleFAQ";
import { ComparisonTable } from "@/components/blog/ArticleWidgets";
import { ArticleChecklist } from "@/components/blog/ArticleChecklist";

const slug = "how-to-get-google-reviews";
const post = getBlogPost(slug)!;

export const metadata: Metadata = pageMetadata({
  title: post.title,
  description: post.description,
  path: `/blog/${slug}`,
  article: post,
  keywords: [
    "how to get Google reviews",
    "get more Google reviews",
    "Google review link",
    "ask customers for reviews message",
    "reply to negative Google review",
    "Google review policy",
  ],
});

const rows = [
  { label: "Asking", a: "Ask every customer", b: "Ask only happy customers" },
  { label: "Reward", a: "Say thank you", b: "Give a discount, gift or cash for a review" },
  { label: "Wording", a: "“Please share your experience”", b: "“Please give us 5 stars and mention our staff”" },
  { label: "Who writes", a: "Real customers", b: "Staff, family or paid accounts" },
  { label: "Bad reviews", a: "Reply calmly and fix the problem", b: "Offer money to remove it" },
];

const checklist = [
  { id: "item-1", label: "Google Business Profile is verified and up to date" },
  { id: "item-2", label: "Review link saved on every team member's phone" },
  { id: "item-3", label: "QR code printed on bills, cards or packaging" },
  { id: "item-4", label: "Message template ready in WhatsApp Business" },
  { id: "item-5", label: "Every customer is asked, not only the happy ones" },
  { id: "item-6", label: "No discounts or gifts offered for reviews" },
  { id: "item-7", label: "Reviews checked once a week" },
  { id: "item-8", label: "Every critical review gets a calm reply" },
  { id: "item-9", label: "Best reviews used to improve the website" },
];

const faqs = [
  {
    question: "Can I offer a discount for a Google review?",
    answer:
      "No. Google does not allow payment, discounts, free goods or services in exchange for posting, changing or removing a review. Those reviews can be removed.",
  },
  {
    question: "How do I get my Google review link?",
    answer:
      "Sign in to the Google account that manages your Business Profile, search for your business name on Google, open the option to ask for reviews, and copy the link or QR code. The exact label can change over time.",
  },
  {
    question: "Can I delete a bad Google review?",
    answer:
      "You can't delete it yourself. You can report a review that breaks Google's policies, such as spam or a conflict of interest. Google says not to report a review only because you disagree with it.",
  },
  {
    question: "How many Google reviews do I need?",
    answer:
      "There is no fixed number. Look at the businesses shown above you on Google Maps for your main service. A steady flow of honest, recent reviews is a better goal than a sudden burst.",
  },
];

export default function Article() {
  return (
    <ArticleLayout
      post={post}
      cta={{
        heading: "Want more local customers?",
        text: "I can set up your Business Profile, review process and local pages so more people nearby find you and get in touch.",
        whatsappMessage: "Hi Utsav, I'd like help getting more local customers from Google.",
      }}
    >
      <h2>Quick answer</h2>
      <p>
        Ask <strong>every customer</strong> soon after the job is done, send a <strong>direct link</strong>, and keep the message
        short. Never pay for reviews, and never ask only the customers you expect to be happy. Google’s rules don’t allow either.
      </p>

      <ArticleToC
        items={[
          { id: "rules", label: "What Google allows" },
          { id: "link", label: "Step 1: get your review link" },
          { id: "when", label: "Step 2: ask at the right time" },
          { id: "messages", label: "Step 3: use a simple message" },
          { id: "reply", label: "Step 4: reply to reviews" },
          { id: "negative", label: "What to do about a bad review" },
          { id: "doctors", label: "Special rules for doctors in India" },
          { id: "checklist", label: "Weekly review checklist" },
          { id: "faq", label: "Frequently asked questions" },
        ]}
      />

      <h2 id="rules">What Google allows</h2>
      <ComparisonTable colA="Do this" colB="Don’t do this" rows={rows} note="Based on Google's Maps user contribution policy, checked on 25 December 2026." />
      <p>
        Google’s policy also says you shouldn’t <strong>pressure people to write a review while they are still at your
        business</strong>, or tell them what to write. A sign with a QR code is fine. Standing beside the customer until they
        post isn’t.
      </p>

      <h2 id="link">Step 1: get your review link</h2>
      <ol>
        <li>Sign in to the Google account that manages your Business Profile.</li>
        <li>Search for your business name on Google and open your profile controls.</li>
        <li>Choose the option to ask for reviews.</li>
        <li>Copy the link, and download the QR code for bills, cards or packaging.</li>
      </ol>
      <p>
        No profile yet? Start with the <Link href="/blog/google-business-profile-guide-india">Google Business Profile guide</Link>.
        It’s free.
      </p>

      <h2 id="when">Step 2: ask at the right time</h2>
      <ul>
        <li><strong>Home services:</strong> a few hours after the work is finished.</li>
        <li><strong>Online stores:</strong> a few days after delivery, once the product has been used.</li>
        <li><strong>Restaurants and salons:</strong> later the same day.</li>
        <li><strong>Projects:</strong> after handover, when the client has seen the result working.</li>
      </ul>
      <p>One reminder after about a week is fine. More than that starts to annoy people.</p>

      <h2 id="messages">Step 3: use a simple message</h2>
      <p>For WhatsApp:</p>
      <blockquote>
        <p>
          “Hi [Name], thank you for choosing [Business]. Could you share your honest experience on Google? It takes about a
          minute and helps other customers decide: [link]”
        </p>
      </blockquote>
      <p>For a reminder:</p>
      <blockquote>
        <p>
          “Hi [Name], a quick reminder in case you missed it. Your feedback helps us improve: [link]. Thank you!”
        </p>
      </blockquote>
      <p>
        Save both as quick replies in <Link href="/blog/whatsapp-business-for-small-business">WhatsApp Business</Link>, so
        anyone in your team can send them in seconds.
      </p>

      <h2 id="reply">Step 4: reply to reviews</h2>
      <p>
        Replies are public, so future customers read them too. Google suggests keeping replies short, personal and helpful, and
        not using them for offers. Mention one real detail instead of pasting “Thank you” everywhere.
      </p>

      <h2 id="negative">What to do about a bad review</h2>
      <p>Wait until you’re calm, check what happened, then reply like this:</p>
      <blockquote>
        <p>
          “Hi [Name], I’m sorry the delivery was late. That isn’t the service we want to give. Please call me on [number] so I
          can put it right. — [Your name]”
        </p>
      </blockquote>
      <ul>
        <li>Admit a real mistake. Don’t argue about every detail.</li>
        <li>Never share the customer’s private information.</li>
        <li>Report the review only if it breaks a policy, for example spam or a review from a competitor.</li>
        <li>If several people mention the same problem, fix the problem first.</li>
      </ul>

      <h2 id="doctors">Special rules for doctors in India</h2>
      <p>
        If you run a clinic in India, don’t copy the messages above. The National Medical Commission’s guidelines of 6 October
        2026 say a registered doctor shall not <strong>request or share patient testimonials or reviews for professional
        promotion</strong> on social media, and they also ban buying or manipulating reviews. Ask your State Medical Council
        about anything you’re unsure of. More in{" "}
        <Link href="/blog/clinic-website-guide">what a clinic website can and can’t say</Link>.
      </p>

      <h2 id="checklist">Weekly review checklist</h2>
      <ArticleChecklist title="My review routine" items={checklist} />
      <p>
        Reviews are one part of local visibility. Next, read{" "}
        <Link href="/blog/get-more-customers-google-maps">how to get more customers from Google Maps</Link>.
      </p>

      <ArticleFAQ faqs={faqs} />

      <p>
        Sources:{" "}
        <a href="https://support.google.com/contributionpolicy/answer/7400114" target="_blank" rel="noopener noreferrer">Google Maps contribution policy</a>,{" "}
        <a href="https://support.google.com/business/answer/3474122" target="_blank" rel="noopener noreferrer">Google’s tips to get more reviews</a>{" "}
        and{" "}
        <a href="https://support.google.com/business/answer/4596773" target="_blank" rel="noopener noreferrer">reporting a review</a>.
      </p>
    </ArticleLayout>
  );
}
