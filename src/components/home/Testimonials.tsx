import { ArrowUpRight, Quote } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { testimonialsFor } from "@/data/testimonials";
import type { ServiceSlug } from "@/data/services";

type TestimonialsProps = {
  /** Show only reviews for this service. Omit to show all. */
  service?: ServiceSlug;
  title?: string;
  limit?: number;
};

const tones = ["bg-lime", "bg-peach", "bg-lavender"] as const;

/** Real client reviews. Renders nothing until reviews are added in src/data/testimonials.ts. */
export function Testimonials({ service, title = "What clients say.", limit = 6 }: TestimonialsProps) {
  const items = testimonialsFor(service).slice(0, limit);
  if (items.length === 0) return null;

  return (
    <section aria-labelledby="testimonials-heading" className="py-16 sm:py-20">
      <Container>
        <SectionHeading eyebrow="Client reviews" id="testimonials-heading" title={title} />
        <ul className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {items.map((item, index) => (
            <li key={`${item.name}-${index}`}>
              <figure
                className={`flex h-full flex-col rounded-[var(--radius-card)] border border-ink/10 p-6 ${tones[index % tones.length]}`}
              >
                <Quote aria-hidden="true" className="h-6 w-6 text-ink/40" />
                <blockquote className="mt-4 flex-1 text-[0.98rem] leading-relaxed text-ink">
                  <p>“{item.quote}”</p>
                </blockquote>
                <figcaption className="mt-6 border-t border-ink/15 pt-4 text-sm">
                  <span className="block font-semibold text-ink">{item.name}</span>
                  {item.role || item.business || item.location ? (
                    <span className="block text-ink/70">
                      {[item.role, item.business, item.location].filter(Boolean).join(" · ")}
                    </span>
                  ) : null}
                  {item.source ? (
                    item.sourceUrl ? (
                      <a
                        href={item.sourceUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-ink underline underline-offset-4"
                      >
                        {item.source}
                        <ArrowUpRight aria-hidden="true" className="h-3 w-3" />
                      </a>
                    ) : (
                      <span className="mt-2 block text-xs font-semibold text-ink/70">{item.source}</span>
                    )
                  ) : null}
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
