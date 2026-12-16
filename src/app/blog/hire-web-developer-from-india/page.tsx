import type { Metadata } from "next";
import Link from "next/link";
import { pageMetadata } from "@/lib/metadata";
import { getBlogPost } from "@/data/blog";
import { ArticleLayout } from "@/components/blog/ArticleLayout";
import { ArticleToC } from "@/components/blog/ArticleToC";
import { ArticleFAQ } from "@/components/blog/ArticleFAQ";
import { ArticleChecklist } from "@/components/blog/ArticleChecklist";
import { whatsappMessages } from "@/lib/whatsapp";

const slug = "hire-web-developer-from-india";
const post = getBlogPost(slug)!;

export const metadata: Metadata = pageMetadata({
  title: post.title,
  description: post.description,
  path: `/blog/${slug}`,
  article: post,
  keywords: [
    "hire web developer from India",
    "hire freelance web developer India",
    "hire Indian developer for website",
    "outsource web development to India",
    "remote web developer India time zone",
    "how to pay a freelancer in India",
  ],
});

const faqs = [
  {
    question: "Is it safe to hire a web developer from India?",
    answer:
      "It can be, if you protect yourself the same way you would with any remote freelancer: check live work, start with a small paid milestone, pay in stages, keep your domain and hosting in your own name, and have a written agreement that transfers ownership of the code to you once it is paid for.",
  },
  {
    question: "What time zone are Indian developers in?",
    answer:
      "India uses one time zone, India Standard Time (IST), which is UTC+5:30 all year. India doesn’t use daylight saving time, so the gap to the UK, US and Australia changes by an hour when those countries change their clocks.",
  },
  {
    question: "How do I pay a freelance developer in India?",
    answer:
      "Common options are international bank transfers and money transfer services such as Wise, PayPal or Payoneer. Fees and exchange rates differ between providers and change over time, so agree in writing who pays the transfer fees and which currency the invoice is in.",
  },
  {
    question: "Should I hire through a platform or directly?",
    answer:
      "Platforms such as Upwork or Fiverr add payment protection and a review history, and charge fees for it. Hiring directly can cost less and gives you a closer working relationship, but you rely on your own checks, contract and milestone payments for protection.",
  },
  {
    question: "Can an Indian developer work during my business hours?",
    answer:
      "Many remote developers shift part of their day to overlap with clients abroad. Agree a fixed overlap window, for example two to three hours a day, rather than expecting a full day in your time zone.",
  },
];

export default function Article() {
  return (
    <ArticleLayout
      post={post}
      cta={{
        heading: "Looking for a web developer in India?",
        text: "I’m a freelance web developer in Surat, India. I build business websites and web apps with React.js and Node.js, and iOS and Android apps with React Native, and I work remotely with clients in other countries. Tell me what you need and I’ll send a written proposal with a clear scope and price.",
        whatsappMessage: whatsappMessages.webDevelopment,
      }}
    >
      <h2>Quick answer</h2>
      <p>
        To hire a web developer from India safely, <strong>judge them on live work, not promises</strong>. Open
        their live websites, ask what they personally built, and start with a small paid first milestone. Agree the
        scope, price, payment stages and a daily overlap window in writing. Keep your domain, hosting and code
        repository in your own name, and make sure the agreement transfers ownership of the work to you once
        it’s paid for.
      </p>

      <ArticleToC
        items={[
          { id: "why-india", label: "Why businesses abroad hire developers in India" },
          { id: "where-to-find", label: "Where to find a developer" },
          { id: "how-to-check", label: "How to check a developer before you hire" },
          { id: "time-zones", label: "Working across time zones" },
          { id: "payments", label: "Paying a developer in India" },
          { id: "agreement", label: "What to put in the agreement" },
          { id: "red-flags", label: "Red flags to watch for" },
          { id: "checklist", label: "Hiring checklist" },
          { id: "faq", label: "Frequently asked questions" },
        ]}
      />

      <p>
        I’m a freelance web developer based in Surat, India, and I work with clients remotely. This guide is
        written for business owners in the US, UK, Australia and elsewhere who are thinking about hiring a
        developer here, including the questions I think you should ask any developer, me included.
      </p>

      <h2 id="why-india">Why businesses abroad hire developers in India</h2>
      <p>
        India has a very large number of software developers, and English is widely used in business and
        technical work. For many small businesses, the main attraction is that the same budget can buy more
        development time than it would locally, because living costs and rates are usually lower.
      </p>
      <p>
        Lower cost is only an advantage if the work is good. Skill, communication and reliability vary enormously
        between individual developers, exactly as they do in your own country. So treat “India” as a place to
        look, not as a guarantee of anything. The rest of this guide is about telling the good options apart from
        the risky ones.
      </p>
      <p>
        The time difference can also work in your favour. If you send feedback at the end of your day, a
        developer in India can work on it while you sleep, and you wake up to the changes.
      </p>

      <h2 id="where-to-find">Where to find a developer</h2>
      <ul>
        <li>
          <strong>Freelance platforms</strong> such as Upwork and Fiverr. You get reviews, a dispute process and
          platform-handled payments. Both sides pay platform fees, and the many profiles make it hard to stand out
          or to judge quality quickly.
        </li>
        <li>
          <strong>LinkedIn and GitHub.</strong> Useful for finding developers with a visible work history. A GitHub
          profile with real projects tells you more than a list of skills.
        </li>
        <li>
          <strong>Personal portfolio websites.</strong> Many freelancers have their own site with case studies and
          live projects. Searching for the type of developer you need, for example “React developer India
          portfolio”, finds them.
        </li>
        <li>
          <strong>Referrals.</strong> Ask other business owners who have worked with a remote developer. A
          recommendation from someone you trust is still the strongest signal.
        </li>
      </ul>

      <h2 id="how-to-check">How to check a developer before you hire</h2>

      <h3>1. Open their live work</h3>
      <p>
        Ask for links to live websites or apps, not just screenshots. Open them on your phone. Do they load
        quickly? Do the buttons and forms work? Does the layout hold up on a small screen? A developer’s live work
        is the most honest evidence you will get.
      </p>

      <h3>2. Ask what they personally built</h3>
      <p>
        Many projects are built by teams. That’s normal, but you need to know which parts this person did. A good
        developer will tell you plainly: “I built the frontend and the booking API; the design came from the
        client’s designer.” Vague answers about “our projects” are a warning sign.
      </p>

      <h3>3. Look at how they communicate</h3>
      <p>
        Your first few messages tell you a lot. Do they answer your actual question? Do they ask sensible
        questions about your business, or do they send a quote without understanding what you need? Clear
        written communication matters more in remote work than in an office, because most of your contact will
        be written.
      </p>

      <h3>4. Start with a small paid milestone</h3>
      <p>
        Instead of committing to the whole project, start with a small, paid piece of work: a homepage design, a
        single feature, or a fix on your current site. It costs little and shows you their quality, speed and
        communication before you commit to more.
      </p>

      <h3>5. Check they understand the non-coding parts</h3>
      <p>
        A business website also needs to be found on Google, load fast on mobile, and be easy for you to update.
        Ask how they handle page speed, basic SEO and handover. Our{" "}
        <Link href="/blog/website-launch-checklist">website launch checklist</Link> lists what a finished site
        should include.
      </p>

      <h2 id="time-zones">Working across time zones</h2>
      <p>
        India uses a single time zone, <strong>India Standard Time (IST), UTC+5:30</strong>, and doesn’t use
        daylight saving time. That means the gap to your country changes by an hour when your clocks change.
      </p>
      <div className="overflow-x-auto rounded-2xl border border-line">
        <table>
          <thead>
            <tr>
              <th scope="col">Your location</th>
              <th scope="col">IST compared with you</th>
              <th scope="col">9 am in India is…</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>UK (winter, GMT)</td>
              <td>5 h 30 min ahead</td>
              <td>3:30 am in London</td>
            </tr>
            <tr>
              <td>UK (summer, BST)</td>
              <td>4 h 30 min ahead</td>
              <td>4:30 am in London</td>
            </tr>
            <tr>
              <td>US East Coast (winter, EST)</td>
              <td>10 h 30 min ahead</td>
              <td>10:30 pm the day before in New York</td>
            </tr>
            <tr>
              <td>US West Coast (winter, PST)</td>
              <td>13 h 30 min ahead</td>
              <td>7:30 pm the day before in Los Angeles</td>
            </tr>
            <tr>
              <td>Australia, Sydney (winter, AEST)</td>
              <td>4 h 30 min behind</td>
              <td>1:30 pm in Sydney</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p>
        <strong>What this means in practice:</strong>
      </p>
      <ul>
        <li>
          <strong>UK and Europe:</strong> an Indian working day overlaps with your morning, so live calls are easy.
        </li>
        <li>
          <strong>Australia and New Zealand:</strong> your afternoon overlaps with an Indian morning.
        </li>
        <li>
          <strong>US:</strong> there is little natural overlap. Many developers work into their evening to give
          US clients a call window in the morning. Agree a fixed window, such as two hours, and use written
          updates for everything else.
        </li>
      </ul>

      <h2 id="payments">Paying a developer in India</h2>
      <p>
        <strong>Pay in stages tied to finished work</strong>, not by the hour without visibility, and not 100% up
        front. A common pattern is a deposit, then payments as each agreed milestone is delivered and approved.
      </p>
      <p>
        For the transfer itself, the common options are international bank transfers and services such as Wise,
        PayPal and Payoneer. Their fees and exchange rates differ and change over time, so compare them when
        you pay. Agree in writing:
      </p>
      <ul>
        <li>which currency the invoice is in (for example USD, GBP or AUD)</li>
        <li>who pays the transfer fees</li>
        <li>when each payment is due</li>
      </ul>
      <p>
        If you’re working out a budget, our{" "}
        <Link href="/blog/website-development-cost-india-2026">website development cost guide</Link> explains
        what drives the price of a website. The figures there are in rupees, but the factors are the same
        everywhere.
      </p>

      <h2 id="agreement">What to put in the agreement</h2>
      <p>
        A short written agreement prevents most problems. It doesn’t need to be long, but it should cover:
      </p>
      <ul>
        <li>
          <strong>Scope:</strong> the pages, features and integrations included, and what isn’t included. A clear{" "}
          <Link href="/blog/how-to-write-website-brief">website brief</Link> makes this much easier.
        </li>
        <li>
          <strong>Milestones and payments:</strong> what is delivered at each stage and what you pay for it.
        </li>
        <li>
          <strong>Ownership:</strong> that the code and design become yours once they’re paid for.
        </li>
        <li>
          <strong>Accounts:</strong> that your domain, hosting, analytics and code repository are registered in
          your name, with the developer given access rather than owning them.
        </li>
        <li>
          <strong>Confidentiality</strong>, if you share anything sensitive.
        </li>
        <li>
          <strong>Changes:</strong> how extra requests are priced, so the project doesn’t stall over scope.
        </li>
        <li>
          <strong>Support after launch:</strong> how long bugs are fixed for free, and what ongoing help costs.
        </li>
      </ul>
      <p>
        This is general guidance, not legal advice. For a large project, have a lawyer in your country review the
        agreement.
      </p>

      <h2 id="red-flags">Red flags to watch for</h2>
      <ul>
        <li>No live work to show, only screenshots or templates.</li>
        <li>A price given before they understand what you need.</li>
        <li>Pressure to pay the full amount up front.</li>
        <li>Unwillingness to put your domain, hosting or code in your name.</li>
        <li>Promises of guaranteed Google rankings or traffic. Nobody can honestly guarantee those.</li>
        <li>Slow or vague answers before you have even hired them. It rarely gets better afterwards.</li>
      </ul>

      <h2 id="checklist">Hiring checklist</h2>
      <ArticleChecklist
        title="Before you hire a developer from India"
        items={[
          { id: "live", label: "I have opened their live work on my phone and desktop" },
          { id: "role", label: "They explained exactly which parts of each project they built" },
          { id: "brief", label: "I have sent a written brief, and their proposal matches it" },
          { id: "trial", label: "We have agreed a small paid first milestone" },
          { id: "stages", label: "Payments are tied to delivered milestones" },
          { id: "currency", label: "The currency, transfer method and fees are agreed" },
          { id: "overlap", label: "We have agreed a daily overlap window and how updates are shared" },
          { id: "accounts", label: "Domain, hosting and code repository are in my name" },
          { id: "ownership", label: "The agreement transfers ownership of the work to me on payment" },
          { id: "support", label: "Post-launch support and change pricing are written down" },
        ]}
      />

      <ArticleFAQ faqs={faqs} />

      <p>
        If you’re hiring within India rather than from abroad, read{" "}
        <Link href="/blog/how-to-hire-freelance-web-developer-india">
          how to hire a freelance web developer in India
        </Link>
        . To see what I’ve built, visit my <Link href="/work">work page</Link> or my{" "}
        <Link href="/services/web-development">web development service</Link>.
      </p>
      <p>
        See how I work with <Link href="/hire-web-developer-india">clients outside India</Link>, and{" "}
        <Link href="/blog/freelance-web-developer-rates-india">typical developer rates in USD</Link>.
      </p>
    </ArticleLayout>
  );
}
