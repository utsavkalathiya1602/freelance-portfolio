import { MessageCircle, Plus } from "lucide-react";
import type { FAQ } from "@/data/faqs";
import { mailtoHref, whatsappHref } from "@/config/site";
import { whatsappMessages } from "@/lib/whatsapp";
import { Button } from "@/components/ui/Button";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { PriceText } from "@/components/currency/PriceText";
import { FAQSchema } from "@/components/schema/FAQSchema";

type FAQSectionProps = {
  faqs: FAQ[];
  title?: string;
  description?: string;
};

/** Uses native <details> elements: keyboard and screen-reader accessible without JavaScript. */
export function FAQSection({
  faqs,
  title = "Frequently asked questions",
  description = "Straight answers to the questions clients ask most often.",
}: FAQSectionProps) {
  const whatsapp = whatsappHref(whatsappMessages.default);

  return (
    <>
      <FAQSchema faqs={faqs} />
      <Section tone="white" labelledBy="faq-heading">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.6fr] lg:gap-16">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <SectionHeading eyebrow="FAQ" id="faq-heading" title={title} description={description} />
            {/* Fills the space beside longer lists. Phones already have the contact section and quote bar. */}
            {faqs.length > 3 ? (
              <div className="mt-8 hidden rounded-[var(--radius-card)] border border-line bg-ivory p-6 lg:block">
                <h3 className="font-display text-xl font-bold tracking-[-0.02em] text-ink">Have another question?</h3>
                <p className="mt-2 text-[0.95rem] leading-relaxed text-muted">Ask me directly. You’ll get an answer from me, not a sales team.</p>
                <Button
                  href={whatsapp ?? mailtoHref("Question about your services")}
                  external={Boolean(whatsapp)}
                  variant="dark"
                  className="mt-5"
                >
                  <MessageCircle aria-hidden="true" className="h-4 w-4" />
                  {whatsapp ? "Ask on WhatsApp" : "Ask by email"}
                </Button>
              </div>
            ) : null}
          </div>
          <div className="divide-y divide-line border-y border-line">
            {faqs.map((faq) => (
              <details key={faq.question} className="group">
                <summary className="flex cursor-pointer items-start justify-between gap-6 py-6 font-display text-lg font-semibold text-ink sm:text-xl">
                  {faq.question}
                  <span className="mt-0.5 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-line bg-ivory transition-colors duration-150 group-open:bg-lime group-hover:border-ink">
                    <Plus aria-hidden="true" className="h-4 w-4 group-open:rotate-45" />
                  </span>
                </summary>
                <p className="max-w-2xl pb-6 leading-relaxed text-muted">
                  <PriceText>{faq.answer}</PriceText>
                </p>
              </details>
            ))}
          </div>
        </div>
      </Section>
    </>
  );
}

