"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import {
  businessTypes,
  defaultDesign,
  designToHash,
  NAME_MAX,
  previewPath,
  type BusinessType,
  type PaletteId,
  type PreviewDesign,
} from "@/data/website-preview";
import { DesktopFrame } from "./SiteMock";

/** A starting colour that suits each business type. */
const startColor: Record<BusinessType, PaletteId> = {
  salon: "rose",
  clinic: "ocean",
  restaurant: "sunset",
  store: "violet",
  gym: "ocean",
  hotel: "gold",
  events: "rose",
  coaching: "forest",
};

/** Homepage banner: type a business name and its website appears, then open the full tool. */
export function PreviewPromo() {
  const router = useRouter();
  const [design, setDesign] = useState<PreviewDesign>(defaultDesign);

  function open(event: FormEvent) {
    event.preventDefault();
    router.push(`${previewPath}#${designToHash(design)}`);
  }

  return (
    <section aria-labelledby="preview-promo-heading" className="border-b border-line bg-lime py-14 sm:py-20">
      <Container>
        <div className="grid gap-10 lg:grid-cols-[1fr_1.25fr] lg:items-center lg:gap-16">
          <div>
            <h2
              id="preview-promo-heading"
              className="font-display text-4xl font-bold leading-[1.04] tracking-[-0.035em] text-ink text-balance sm:text-5xl"
            >
              See your website before you pay for it.
            </h2>
            <p className="mt-4 max-w-lg text-lg leading-relaxed text-ink/80">
              Type your business name and watch a homepage appear. Free, no sign-up.
            </p>
            <form onSubmit={open} className="mt-7 grid max-w-lg gap-3 sm:grid-cols-2">
              <div>
                <label htmlFor="promo-name" className="mb-1.5 block text-sm font-semibold text-ink">
                  Business name
                </label>
                <input
                  id="promo-name"
                  type="text"
                  autoComplete="organization"
                  maxLength={NAME_MAX}
                  value={design.name}
                  onChange={(event) => setDesign({ ...design, name: event.target.value })}
                  placeholder="Type your business name"
                  className="h-13 w-full rounded-xl border border-ink/25 bg-white px-4 text-base text-ink placeholder:text-muted"
                />
              </div>
              <div>
                <label htmlFor="promo-type" className="mb-1.5 block text-sm font-semibold text-ink">
                  Type of business
                </label>
                <select
                  id="promo-type"
                  value={design.type}
                  onChange={(event) => {
                    const type = event.target.value as BusinessType;
                    setDesign({ ...design, type, color: startColor[type] });
                  }}
                  className="h-13 w-full rounded-xl border border-ink/25 bg-white px-4 text-base text-ink"
                >
                  {(Object.keys(businessTypes) as BusinessType[]).map((id) => (
                    <option key={id} value={id}>
                      {businessTypes[id].label}
                    </option>
                  ))}
                </select>
              </div>
              <button
                type="submit"
                className="inline-flex h-13 items-center justify-center gap-2 rounded-full bg-ink px-6 font-semibold text-white transition-colors duration-150 hover:bg-white hover:text-ink sm:col-span-2 sm:justify-self-start"
              >
                Open my full preview
                <ArrowRight aria-hidden="true" className="h-4 w-4" />
              </button>
            </form>
          </div>
          <DesktopFrame design={design} />
        </div>
      </Container>
    </section>
  );
}
