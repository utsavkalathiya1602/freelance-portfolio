import type { Metadata } from "next";
import Link from "next/link";
import { pageMetadata } from "@/lib/metadata";
import { getBlogPost } from "@/data/blog";
import { ArticleLayout } from "@/components/blog/ArticleLayout";
import { ArticleToC } from "@/components/blog/ArticleToC";
import { ArticleFAQ } from "@/components/blog/ArticleFAQ";
import { ComparisonTable } from "@/components/blog/ArticleWidgets";
import { whatsappMessages } from "@/lib/whatsapp";

const slug = "doctor-appointment-app-features";
const post = getBlogPost(slug)!;

export const metadata: Metadata = pageMetadata({
  title: post.title,
  description: post.description,
  path: `/blog/${slug}`,
  article: post,
  keywords: [
    "doctor appointment app features",
    "clinic appointment booking app",
    "clinic queue management app",
    "patient token system app",
    "doctor appointment app development cost India",
    "healthcare app development India",
    "hospital appointment app",
  ],
});

const phaseRows = [
  { label: "Patient app", a: "Search, book, live token, reminders, profile", b: "Prescriptions, reports, family profiles, payments, reviews" },
  { label: "Clinic / front desk", a: "Today's queue, call next token, mark visits", b: "Walk-ins, multiple doctors, schedules, analytics" },
  { label: "Doctor", a: "Today's patients, write a prescription", b: "Patient history, templates, follow-up reminders" },
  { label: "Admin", a: "Add clinics and doctors, manage bookings", b: "Reports, payouts, promotions" },
];

const faqs = [
  {
    question: "What features should a doctor appointment app have?",
    answer:
      "At minimum: clinic or doctor search, appointment booking with available slots, booking confirmation and reminders, a patient profile, and a way for the clinic to see and manage the day's appointments. Live token or queue status, digital prescriptions and family profiles are the features patients value most after that.",
  },
  {
    question: "How much does a clinic appointment app cost in India?",
    answer:
      "As an illustrative range, a focused patient booking app with a simple clinic dashboard often falls around ₹2,00,000 to ₹5,00,000, while a platform with many clinics, live queues, prescriptions, payments and separate doctor and admin apps can be ₹6,00,000 or more. The scope and number of user roles drive most of the cost.",
  },
  {
    question: "What is a live token system in a clinic app?",
    answer:
      "Each booked patient gets a token number, and the app shows which token the clinic is serving now and an estimated wait. Patients can wait at home or nearby and arrive when their turn is close, instead of sitting in a crowded waiting room.",
  },
  {
    question: "Is patient data in an app regulated?",
    answer:
      "Yes. Health information is sensitive personal data. In India, the Digital Personal Data Protection Act applies, and other countries have their own rules, such as HIPAA in the US. Collect only what you need, protect it with proper access control and encryption, and get legal advice for your specific case.",
  },
];

export default function Article() {
  return (
    <ArticleLayout
      post={post}
      cta={{
        heading: "Planning a clinic or healthcare app?",
        text: "I’ve worked on a live clinic appointment and token app. Tell me how your clinic or idea works and I’ll suggest what to build first, with a written scope and quote.",
        whatsappMessage: whatsappMessages.appDevelopment,
      }}
    >
      <h2>Quick answer</h2>
      <p>
        A good doctor or clinic appointment app lets patients <strong>find a clinic, book a slot, see their live
        token or wait time, get reminders</strong> and <strong>open their prescription afterwards</strong>. Behind
        it, the clinic needs a simple <strong>queue dashboard</strong> and the platform needs an <strong>admin
        panel</strong>. Start with booking, the live queue and reminders; add prescriptions, payments and reports
        once clinics are using it.
      </p>

      <ArticleToC
        items={[
          { id: "problem", label: "What patients and clinics actually want" },
          { id: "patient-features", label: "Patient app features" },
          { id: "clinic-features", label: "Clinic and doctor features" },
          { id: "phases", label: "What to build first" },
          { id: "data", label: "Patient data and privacy" },
          { id: "cost", label: "What it costs" },
          { id: "faq", label: "Frequently asked questions" },
        ]}
      />

      <p>
        I worked as a developer in the team behind <Link href="/work/clinicq-app">ClinicQ</Link>, a patient app on
        Google Play for booking clinic appointments, following a live token and reading prescriptions. This guide
        draws on that kind of app, without sharing anything private about the project.
      </p>

      <h2 id="problem">What patients and clinics actually want</h2>
      <p>
        Patients mostly want to <strong>stop waiting in a crowded room</strong> without knowing when they’ll be seen.
        Clinics want <strong>fewer phone calls, fewer no-shows and a calmer front desk</strong>. Every feature should
        serve one of those two goals. Features that serve neither, however clever, can wait.
      </p>

      <h2 id="patient-features">Patient app features</h2>
      <h3>Find a clinic or doctor</h3>
      <p>
        Search by name, speciality or area, with nearby clinics using location. Show timings, fees, address with a map
        link and the doctors available.
      </p>
      <h3>Book an appointment</h3>
      <p>
        Pick a doctor, a date and an available slot or token, and confirm. Keep it to as few taps as possible, and make
        OTP login part of the flow rather than a barrier before it.
      </p>
      <h3>Live token and wait time</h3>
      <p>
        The feature patients remember. Show “Now serving: 14, your token: 18” and an estimated wait, updated live. This
        needs real-time updates from the clinic side, so it’s worth planning carefully.
      </p>
      <h3>Reminders and notifications</h3>
      <p>
        Booking confirmation, a reminder before the visit, and an alert when your turn is close. These alone reduce
        no-shows noticeably.
      </p>
      <h3>Digital prescriptions and history</h3>
      <p>
        After the visit, the prescription appears in the app, with past visits listed. No more lost paper slips.
      </p>
      <h3>Family profiles</h3>
      <p>
        One account, several patients: parents booking for children, adults booking for elderly parents. Common and
        very useful in India.
      </p>

      <h2 id="clinic-features">Clinic and doctor features</h2>
      <ul>
        <li>
          <strong>Today’s queue</strong>: booked and walk-in patients in order, with a button to call the next token.
        </li>
        <li>
          <strong>Doctor schedules</strong>: working hours, breaks, leave and slot length per doctor.
        </li>
        <li>
          <strong>Walk-ins</strong>: the front desk can add a patient without a phone, so the queue stays accurate.
        </li>
        <li>
          <strong>Prescription writing</strong>: quick templates for common medicines, so doctors aren’t slowed down.
        </li>
        <li>
          <strong>Admin panel</strong>: add clinics and doctors, manage bookings, see basic reports.
        </li>
      </ul>
      <p>
        The clinic side is often a tablet or web dashboard rather than a phone app. If it’s slower than the paper
        register, staff won’t use it, and then the patient app’s live token is wrong.
      </p>

      <h2 id="phases">What to build first</h2>
      <ComparisonTable colA="First version" colB="Later" rows={phaseRows} note="A tight first version gets clinics using the app sooner, and their feedback tells you which later features matter." />

      <h2 id="data">Patient data and privacy</h2>
      <p>
        Prescriptions, symptoms and visit history are sensitive. In India the Digital Personal Data Protection Act
        applies; elsewhere there are other rules, such as HIPAA in the US. In practice:
      </p>
      <ul>
        <li>Collect only what the app needs.</li>
        <li>Make sure each clinic and doctor can see only their own patients.</li>
        <li>Use encrypted connections and secure storage, and log who accesses records.</li>
        <li>Publish a clear privacy policy and let patients delete their account.</li>
        <li>Get legal advice before launch, especially if you store medical reports.</li>
      </ul>

      <h2 id="cost">What it costs</h2>
      <p>
        As an illustrative range for India, a <strong>focused patient booking app with a simple clinic
        dashboard</strong> often lands around <strong>₹2,00,000 to ₹5,00,000</strong>. A <strong>multi-clinic
        platform</strong> with live queues, prescriptions, payments and separate doctor and admin apps can be{" "}
        <strong>₹6,00,000 or more</strong>. Building one React Native app for Android and iPhone keeps this lower than
        two native apps. The full breakdown is in{" "}
        <Link href="/blog/app-development-cost-india-2026">mobile app development cost in India</Link>.
      </p>

      <ArticleFAQ faqs={faqs} />

      <p>
        See how a live clinic app looks in the <Link href="/work/clinicq-app">ClinicQ case study</Link>, or read about
        the <Link href="/services/app-development">App Development service</Link>. When you’re ready to launch, here’s
        how to <Link href="/blog/publish-app-google-play-app-store">publish on Google Play and the App Store</Link>.
        Need a website first? Read the <Link href="/blog/clinic-website-guide">clinic website guide</Link>.
      </p>
    </ArticleLayout>
  );
}
