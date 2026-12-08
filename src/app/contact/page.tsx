import type { Metadata } from "next";
import { pageMetadata } from "@/lib/metadata";
import { ArrowUpRight, Check, Clock, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { FAQSection } from "@/components/services/FAQSection";
import { contactFaqs } from "@/data/faqs";
import { mailtoHref, phoneHref, siteConfig, whatsappHref } from "@/config/site";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/SectionHeading";
import { ContactForm } from "@/components/contact/ContactForm";
import { whatsappMessages } from "@/lib/whatsapp";
import { BreadcrumbSchema } from "@/components/schema/BreadcrumbSchema";

const title = "Contact — Hire a Web Developer in Surat";
const description =
  "Contact Utsav Kalathiya, freelance web developer and digital marketer in Surat, about a website, mobile app, Google Ads, Meta Ads or SEO. Personal replies.";

export const metadata: Metadata = pageMetadata({
  title,
  description,
  path: "/contact",
  keywords: [
    "hire web developer Surat",
    "hire freelance web developer India",
    "get a website quote Surat",
    "contact web developer Surat Gujarat",
    "freelance developer enquiry India",
    "Google Ads specialist contact Surat",
    "hire React Native app developer India",
    "mobile app development quote India",
  ],
});

/** What helps a first reply be useful. Budget is optional on purpose. */
const enquiryChecklist = [
  "Your business and where it's based",
  "What you need: website, mobile app, landing page, ads or SEO",
  "What you want it to achieve",
  "Your existing website or ad accounts, if any",
  "Your timeline, and a budget range if you have one",
];

export default function ContactPage() {
  const whatsapp = whatsappHref(whatsappMessages.contact);
  const phone = phoneHref();

  const channels = [
    {
      label: "Email",
      value: siteConfig.contact.email,
      href: mailtoHref("Project enquiry"),
      icon: Mail,
      external: false,
      highlight: true,
    },
    ...(whatsapp
      ? [{ label: "WhatsApp", value: "Send a message", href: whatsapp, icon: MessageCircle, external: true, highlight: false }]
      : []),
    ...(phone
      ? [{ label: "Phone", value: siteConfig.contact.phone, href: phone, icon: Phone, external: false, highlight: false }]
      : []),
  ];

  return (
    <>
      <BreadcrumbSchema items={[{ name: "Contact", path: "/contact" }]} />
      <section aria-labelledby="page-heading">
        <Container className="py-14 sm:py-20">
          <div className="grid gap-12 lg:grid-cols-[1fr_1.35fr] lg:gap-16">
            <div>
              <Eyebrow>Contact</Eyebrow>
              <h1
                id="page-heading"
                className="font-display text-[2.6rem] font-bold leading-[1.02] tracking-[-0.04em] text-ink text-balance sm:text-6xl"
              >
                Let&apos;s talk about your project.
              </h1>
              <p className="mt-6 text-lg leading-relaxed text-muted">
                Tell me about your business, your goals, and what you&apos;d like to build. I&apos;ll reply with
                questions or a suggested next step — no obligation.
              </p>

              <ul className="mt-10 space-y-3">
                {channels.map((channel) => {
                  const Icon = channel.icon;
                  return (
                    <li key={channel.label}>
                      <a
                        href={channel.href}
                        {...(channel.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                        className={`group flex items-center gap-4 rounded-2xl border p-4 transition-colors duration-150 sm:p-5 ${
                          channel.highlight
                            ? "border-ink/10 bg-lime hover:bg-ink hover:text-white"
                            : "border-line bg-white hover:border-ink"
                        }`}
                      >
                        <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-ink text-white group-hover:bg-lime group-hover:text-ink">
                          <Icon aria-hidden="true" className="h-5 w-5" />
                        </span>
                        <span className="min-w-0 flex-1">
                          <span className="block text-xs font-semibold uppercase tracking-[0.14em] opacity-70">
                            {channel.label}
                          </span>
                          <span className="block break-all font-semibold sm:break-normal">{channel.value}</span>
                        </span>
                        <ArrowUpRight aria-hidden="true" className="h-5 w-5 shrink-0" />
                      </a>
                    </li>
                  );
                })}
              </ul>

              <dl className="mt-10 grid gap-4 border-t border-line pt-8 text-sm sm:grid-cols-2">
                <div className="flex items-start gap-3">
                  <MapPin aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0" />
                  <div>
                    <dt className="font-semibold text-ink">Based in</dt>
                    <dd className="text-muted">{siteConfig.location}</dd>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Clock aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0" />
                  <div>
                    <dt className="font-semibold text-ink">Working with</dt>
                    <dd className="text-muted">Clients in person in Surat and remotely</dd>
                  </div>
                </div>
              </dl>

              <div className="mt-10 border-t border-line pt-8">
                <h2 className="font-display text-xl font-bold tracking-[-0.02em] text-ink">What to include in your message</h2>
                <ul className="mt-4 space-y-2.5">
                  {enquiryChecklist.map((item) => (
                    <li key={item} className="flex items-start gap-3 text-[0.95rem] leading-relaxed text-muted">
                      <Check aria-hidden="true" className="mt-1 h-4 w-4 shrink-0 text-ink" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="rounded-[var(--radius-panel)] border border-line bg-stone p-6 sm:p-10">
              <h2 className="font-display text-2xl font-bold tracking-[-0.02em] text-ink sm:text-3xl">Project enquiry</h2>
              <p className="mb-8 mt-2 text-muted">A few details help me give you a useful first reply.</p>
              <ContactForm />
            </div>
          </div>
        </Container>
      </section>
      <FAQSection faqs={contactFaqs} description="Before you send an enquiry." />
    </>
  );
}
