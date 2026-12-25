import type { Metadata } from "next";
import Link from "next/link";
import { pageMetadata } from "@/lib/metadata";
import { getBlogPost } from "@/data/blog";
import { ArticleLayout } from "@/components/blog/ArticleLayout";
import { ArticleToC } from "@/components/blog/ArticleToC";
import { ArticleFAQ } from "@/components/blog/ArticleFAQ";
import { ComparisonTable } from "@/components/blog/ArticleWidgets";
import { ArticleChecklist } from "@/components/blog/ArticleChecklist";

const slug = "clinic-website-guide";
const post = getBlogPost(slug)!;

export const metadata: Metadata = pageMetadata({
  title: post.title,
  description: post.description,
  path: `/blog/${slug}`,
  article: post,
  keywords: [
    "clinic website",
    "doctor website design",
    "website for doctors in India",
    "clinic website design",
    "NMC advertising guidelines 2026",
    "medical website development",
  ],
});

const rows = [
  { label: "Doctor details", a: "Name, recognised qualifications, specialty, registration number", b: "“Best doctor”, “No. 1 specialist”" },
  { label: "Treatments", a: "What it is, who it may suit, risks", b: "“Guaranteed cure”, “100% success”, “painless”" },
  { label: "Photos", a: "The building, reception and equipment", b: "Before-and-after pictures used as promotion" },
  { label: "Patients", a: "General health information", b: "Testimonials or patient stories used as promotion" },
  { label: "Fees", a: "Clear, factual charges", b: "Limited-time offers, coupons and referral rewards" },
];

const checklist = [
  { id: "item-1", label: "Clinic name, address, phone and timings are correct" },
  { id: "item-2", label: "Each doctor's qualifications and registration number are shown" },
  { id: "item-3", label: "Services are explained in plain language" },
  { id: "item-4", label: "No guarantees, superlatives or before-and-after promotion" },
  { id: "item-5", label: "No patient testimonials used as promotion" },
  { id: "item-6", label: "Booking form asks only for what is needed" },
  { id: "item-7", label: "Privacy policy and consent text are in place" },
  { id: "item-8", label: "Call and map buttons work on a phone" },
  { id: "item-9", label: "Emergency information is clear" },
  { id: "item-10", label: "Content has been checked by the doctor" },
];

const faqs = [
  {
    question: "Can doctors in India have a website?",
    answer:
      "Yes. The National Medical Commission's October 2026 guidelines describe a website directory with doctors' names, recognised qualifications, specialties, registration details and availability, for patient information, as different from a paid or promotional advertisement. The content must stay factual.",
  },
  {
    question: "Can a clinic website show patient reviews?",
    answer:
      "In India, avoid it. The 2026 guidelines say a registered medical practitioner shall not request or share patient testimonials or reviews for professional promotion on social media, and they list websites as a medium of advertisement. Check with your State Medical Council before showing any.",
  },
  {
    question: "How much does a clinic website cost?",
    answer:
      "My small business websites start from ₹12,000, or US$250 for clients outside India. Online booking, several branches, patient logins or reminders increase the price because they need more development and testing.",
  },
  {
    question: "Does a clinic need an app or a website?",
    answer:
      "Start with a website. New patients search on Google and won't install an app first. An app makes sense later, when many patients return often for follow-ups, tokens or reports.",
  },
];

export default function Article() {
  return (
    <ArticleLayout
      post={post}
      cta={{
        heading: "Planning a website for your clinic?",
        text: "Tell me your specialty, number of doctors and how patients book today. I'll suggest the pages and booking option that fit.",
        whatsappMessage: "Hi Utsav, I'd like a website for my clinic. My specialty is: ",
      }}
    >
      <h2>Quick answer</h2>
      <p>
        A good clinic website answers five questions fast: <strong>who is the doctor, what do you treat, where are you, when are
        you open and how do I book?</strong> In India, keep every line factual. New national guidelines from October 2026 don’t
        allow guarantees, “best doctor” claims or testimonials used for promotion.
      </p>

      <ArticleToC
        items={[
          { id: "pages", label: "Pages a clinic website needs" },
          { id: "rules", label: "India: what you can and can’t say" },
          { id: "booking", label: "Choosing a booking option" },
          { id: "privacy", label: "Protecting patient data" },
          { id: "search", label: "Helping patients find you" },
          { id: "outside", label: "Clinics outside India" },
          { id: "checklist", label: "Clinic website checklist" },
          { id: "faq", label: "Frequently asked questions" },
        ]}
      />

      <h2 id="pages">Pages a clinic website needs</h2>
      <ul>
        <li><strong>Home:</strong> specialty, location, timings, and buttons to call or book.</li>
        <li><strong>Doctors:</strong> name, qualifications, specialty, registration number and available days.</li>
        <li><strong>Services:</strong> one short page for each main condition or treatment.</li>
        <li><strong>Book an appointment:</strong> a form, WhatsApp link or live booking.</li>
        <li><strong>Contact:</strong> map, parking, phone numbers and what to do in an emergency.</li>
        <li><strong>Fees and first-visit information:</strong> what to bring, payment options and insurance.</li>
      </ul>
      <p>
        Most visitors will be on a phone, and some will be worried or in pain. Use large text, short sentences and a call button
        that is always easy to reach.
      </p>

      <h2 id="rules">India: what you can and can’t say</h2>
      <p>
        On <strong>6 October 2026</strong>, the National Medical Commission (NMC) published guidelines on ethical advertising for
        hospitals, clinics and registered medical practitioners. They apply immediately, and they name{" "}
        <strong>websites, blogs and messaging apps</strong> as places where the rules count.
      </p>
      <ComparisonTable colA="Usually fine: factual" colB="Avoid" rows={rows} note="A plain-language summary of the NMC guidelines, not legal advice. Confirm your own case with your State Medical Council." />
      <h3>Three points clinics often miss</h3>
      <ul>
        <li>
          <strong>Consent isn’t enough.</strong> A patient agreeing to appear in a testimonial or before-and-after photo does not
          make a prohibited promotion acceptable.
        </li>
        <li>
          <strong>Your agency’s posts are your responsibility.</strong> Using a third party doesn’t remove the doctor’s
          responsibility for content they approved.
        </li>
        <li>
          <strong>Don’t pay per patient.</strong> Marketing fees must not be linked to the number of patients an agency brings.
        </li>
      </ul>
      <p>
        The listed penalties start with a warning and training, and can go up to suspension of registration. Dentists and AYUSH
        practitioners have their own councils, so check those rules too.
      </p>

      <h2 id="booking">Choosing a booking option</h2>
      <ul>
        <li><strong>Call or WhatsApp button:</strong> simplest, good for one doctor with a receptionist.</li>
        <li><strong>Request form:</strong> the patient suggests a time and your team confirms it.</li>
        <li><strong>Live calendar:</strong> shows open slots and sends confirmations.</li>
        <li><strong>Token queue:</strong> useful for busy walk-in clinics, where patients follow their turn on a phone.</li>
      </ul>
      <p>
        I worked as a developer on <Link href="/work/clinicqueue">ClinicQueue</Link>, a live-token and appointment product for
        clinics in India. The lesson I’d share is to start with how your reception desk really works, then choose the tool. See
        also <Link href="/blog/add-online-booking-to-website">four ways to add online booking</Link>.
      </p>

      <h2 id="privacy">Protecting patient data</h2>
      <ul>
        <li>Ask only for name, phone number and preferred time. Don’t ask for medical history in a simple form.</li>
        <li>Explain why you collect the details and who sees them.</li>
        <li>Use HTTPS, strong passwords and separate logins for each staff member.</li>
        <li>Don’t send reports through a public form or a shared inbox.</li>
        <li>Decide how long you keep enquiries, then delete old ones.</li>
      </ul>
      <p>
        In India, the Digital Personal Data Protection Act, 2023 covers digital personal data. The NMC guidelines refer to it too.
        Start with this <Link href="/blog/website-security-checklist-small-business">website security checklist</Link>.
      </p>

      <h2 id="search">Helping patients find you</h2>
      <ul>
        <li>Keep your name, address, phone and timings the same on Google and on your website.</li>
        <li>Write a clear page for each main service, for example “Skin clinic in Adajan, Surat”.</li>
        <li>Answer common questions honestly, and name the doctor who checked the answer.</li>
        <li>Keep pages fast, because many patients search on mobile data.</li>
      </ul>

      <h2 id="outside">Clinics outside India</h2>
      <p>
        The pages above work in any country, but the rules change. In the US, forms that handle patient health information may
        fall under HIPAA. In the UK and EU, health data gets extra protection under GDPR. Ask a local adviser which form, hosting
        and booking tools you may use before you choose one.
      </p>

      <h2 id="checklist">Clinic website checklist</h2>
      <ArticleChecklist title="Is the clinic website ready?" items={checklist} />
      <p>
        Thinking about an app later? Read{" "}
        <Link href="/blog/doctor-appointment-app-features">doctor appointment app features and cost</Link>.
      </p>

      <ArticleFAQ faqs={faqs} />

      <p>
        Source: National Medical Commission, Guidelines on Ethical Advertising and Public Communication, public notice{" "}
        R-13014/01/2024-Ethics, 6 October 2026 (
        <a
          href="https://medicaldialogues.in/pdf_upload/2026/10/07/nmc-guidelines-on-ethical-advertising-and-public-communication-478642.pdf"
          target="_blank"
          rel="noopener noreferrer"
        >
          copy of the notice
        </a>
        ). This article is general information, not legal or medical advice.
      </p>
    </ArticleLayout>
  );
}
