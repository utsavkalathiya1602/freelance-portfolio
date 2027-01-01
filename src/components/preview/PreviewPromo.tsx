import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { previewPath, sampleDesigns } from "@/data/website-preview";
import { DesktopFrame, PhoneFrame } from "./SiteMock";

const points = ["See it on a computer and a phone", "A different design for 13 types of business", "Free, with no sign-up"];
const sample = (id: string) => sampleDesigns.find((item) => item.id === id) ?? sampleDesigns[0];

/** Small section that introduces the website preview tool and links to its own page. */
export function PreviewPromo() {
  return (
    <section aria-labelledby="preview-promo-heading" className="py-10 sm:py-14">
      <Container>
        <div className="grid overflow-hidden rounded-[var(--radius-panel)] border border-line bg-white lg:grid-cols-[1fr_1.15fr]">
          <div className="flex flex-col justify-center p-7 sm:p-10 lg:p-12">
            <h2
              id="preview-promo-heading"
              className="font-display text-3xl font-bold leading-[1.06] tracking-[-0.035em] text-ink text-balance sm:text-[2.6rem]"
            >
              See your website before you pay for it.
            </h2>
            <p className="mt-4 max-w-md leading-relaxed text-muted">
              Choose your business, type its name and get a one-page website idea in seconds. Share it with your team, or ask me to build it.
            </p>
            <ul className="mt-6 space-y-2.5">
              {points.map((point) => (
                <li key={point} className="flex items-start gap-3 text-[0.95rem] text-ink">
                  <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-lime">
                    <Check aria-hidden="true" className="h-3 w-3" strokeWidth={3} />
                  </span>
                  {point}
                </li>
              ))}
            </ul>
            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
              <Link
                href={previewPath}
                className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-ink px-6 font-semibold text-white transition-colors duration-150 hover:bg-lime hover:text-ink"
              >
                Create my free preview
                <ArrowRight aria-hidden="true" className="h-4 w-4" />
              </Link>
              <Link href={`${previewPath}#samples`} className="py-2 font-semibold text-ink underline decoration-ink/30 underline-offset-4 hover:decoration-ink">
                See sample designs
              </Link>
            </div>
          </div>
          <div className="relative overflow-hidden bg-stone px-6 pb-8 pt-10 sm:px-10 sm:pb-10 lg:py-12">
            <DesktopFrame sample design={sample("startup")} className="w-[88%]" />
            <PhoneFrame design={sample("cafe")} className="absolute bottom-6 right-5 w-[25%] !rounded-[1.25rem] !border-4 sm:bottom-8 sm:right-9 sm:!rounded-[1.6rem] sm:!border-[5px]" />
          </div>
        </div>
      </Container>
    </section>
  );
}
