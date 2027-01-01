"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowDown,
  ArrowUpRight,
  BedDouble,
  Camera,
  Check,
  Copy,
  Dumbbell,
  Gem,
  GraduationCap,
  House,
  Maximize2,
  MessageCircle,
  PartyPopper,
  Rocket,
  Scissors,
  Share2,
  Shirt,
  ShoppingBag,
  Shuffle,
  Stethoscope,
  UtensilsCrossed,
  type LucideIcon,
} from "lucide-react";
import { siteConfig, whatsappHref } from "@/config/site";
import {
  businessTypes,
  CITY_MAX,
  defaultDesign,
  designToHash,
  fullPreviewPath,
  hashToDesign,
  NAME_MAX,
  palettes,
  previewStyles,
  sampleDesigns,
  startingLooks,
  type BusinessType,
  type PaletteId,
  type PreviewDesign,
  type PreviewStyle,
} from "@/data/website-preview";
import { DesktopFrame, PhoneFrame } from "./SiteMock";

const typeIcons: Record<BusinessType, LucideIcon> = {
  salon: Scissors,
  clinic: Stethoscope,
  restaurant: UtensilsCrossed,
  store: ShoppingBag,
  gym: Dumbbell,
  hotel: BedDouble,
  events: PartyPopper,
  coaching: GraduationCap,
  fashion: Shirt,
  jewellery: Gem,
  photography: Camera,
  property: House,
  startup: Rocket,
};

const keys = <T extends string>(object: Record<T, unknown>) => Object.keys(object) as T[];

function pickOther<T>(items: T[], current: T): T {
  const others = items.filter((item) => item !== current);
  return others[Math.floor(Math.random() * others.length)];
}

export function WebsitePreviewTool() {
  const [design, setDesign] = useState<PreviewDesign>(defaultDesign);
  const [copied, setCopied] = useState(false);

  // A shared link, or the box on the homepage, passes the design after "#".
  useEffect(() => {
    const read = () => {
      const shared = hashToDesign(window.location.hash);
      if (!shared) return;
      setDesign(shared);
      // The link is about the design, so start there instead of at the top of the page.
      document.getElementById("preview")?.scrollIntoView();
    };
    const frame = requestAnimationFrame(read);
    window.addEventListener("hashchange", read);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("hashchange", read);
    };
  }, []);

  const update = (change: Partial<PreviewDesign>) => {
    setDesign((current) => ({ ...current, ...change }));
    setCopied(false);
  };

  const hash = `#${designToHash(design)}`;
  // Shared links open the full-screen website; it has a button back to this page.
  const link = `${siteConfig.url}${fullPreviewPath}${hash}`;
  const name = design.name.trim();
  const shareText = `${name ? `Look at this website idea for ${name}` : "See what your business website could look like"}: ${link}`;
  const buildHref = whatsappHref(
    [
      "Hi Utsav, I made a website preview and I'd like to build it.",
      `Business: ${name || "not added"}${design.city.trim() ? `, ${design.city.trim()}` : ""}`,
      `Type: ${businessTypes[design.type].label}`,
      `Look: ${previewStyles[design.style]}, ${palettes[design.color].label.toLowerCase()}`,
      `Preview: ${link}`,
    ].join("\n"),
  );

  function applySample(id: string) {
    const chosen = sampleDesigns.find((item) => item.id === id);
    if (!chosen) return;
    const { type, color, style } = chosen;
    update({ type, color, style });
    document.getElementById("preview")?.scrollIntoView();
  }

  async function copyLink() {
    try {
      await navigator.clipboard.writeText(link);
      setCopied(true);
    } catch {
      window.prompt("Copy this link:", link);
    }
  }

  const legend = "mb-2.5 text-sm font-semibold text-ink";
  const field =
    "h-12 w-full rounded-xl border border-ink/20 bg-white px-4 text-base text-ink placeholder:text-muted focus:border-ink focus:outline-none focus:ring-2 focus:ring-ink/20";
  const option = (on: boolean) =>
    `rounded-xl border text-sm font-semibold transition-colors duration-150 ${
      on ? "border-ink bg-ink text-white" : "border-line bg-white text-ink hover:border-ink"
    }`;

  return (
    <>
    <div className="grid gap-8 lg:grid-cols-[22rem_minmax(0,1fr)] lg:items-start xl:gap-12">
      <form
        onSubmit={(event) => event.preventDefault()}
        className="space-y-6 rounded-[var(--radius-card)] border border-line bg-ivory p-5 sm:p-7"
      >
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
          <div>
            <label htmlFor="preview-name" className={`block ${legend}`}>
              Your business name
            </label>
            <input
              id="preview-name"
              type="text"
              autoComplete="organization"
              maxLength={NAME_MAX}
              value={design.name}
              onChange={(event) => update({ name: event.target.value })}
              placeholder="Type it and watch"
              className={field}
            />
          </div>
          <div>
            <label htmlFor="preview-city" className={`block ${legend}`}>
              City <span className="font-normal text-muted">(optional)</span>
            </label>
            <input
              id="preview-city"
              type="text"
              autoComplete="address-level2"
              maxLength={CITY_MAX}
              value={design.city}
              onChange={(event) => update({ city: event.target.value })}
              placeholder="For example, Surat"
              className={field}
            />
          </div>
        </div>

        <fieldset>
          <legend className={legend}>Type of business</legend>
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-4 lg:grid-cols-2">
            {keys<BusinessType>(businessTypes).map((id) => {
              const Icon = typeIcons[id];
              return (
                <button
                  key={id}
                  type="button"
                  aria-pressed={design.type === id}
                  onClick={() => update({ type: id, ...startingLooks[id] })}
                  className={`${option(design.type === id)} flex min-h-11 items-center gap-2 px-3 text-left last:col-span-2 sm:last:col-span-1 lg:last:col-span-2`}
                >
                  <Icon aria-hidden="true" className="h-4 w-4 shrink-0" />
                  {businessTypes[id].short}
                </button>
              );
            })}
          </div>
        </fieldset>

        <fieldset>
          <legend className={legend}>Colour</legend>
          <div className="flex flex-wrap gap-x-1.5 gap-y-2.5">
            {keys<PaletteId>(palettes).map((id) => (
              <button
                key={id}
                type="button"
                aria-pressed={design.color === id}
                aria-label={palettes[id].label}
                title={palettes[id].label}
                onClick={() => update({ color: id })}
                className={`inline-flex h-9 w-9 items-center justify-center rounded-full text-white ${
                  design.color === id ? "ring-2 ring-ink ring-offset-2 ring-offset-ivory" : ""
                }`}
                style={{ background: palettes[id].main }}
              >
                {design.color === id ? <Check aria-hidden="true" className="h-5 w-5" /> : null}
              </button>
            ))}
          </div>
        </fieldset>

        <fieldset>
          <legend className={legend}>Style</legend>
          <div className="grid grid-cols-3 gap-2">
            {keys<PreviewStyle>(previewStyles).map((id) => (
              <button
                key={id}
                type="button"
                aria-pressed={design.style === id}
                onClick={() => update({ style: id })}
                className={`${option(design.style === id)} min-h-11 px-2`}
              >
                {previewStyles[id]}
              </button>
            ))}
          </div>
        </fieldset>

        <button
          type="button"
          onClick={() =>
            update({
              color: pickOther(keys<PaletteId>(palettes), design.color),
              style: pickOther(keys<PreviewStyle>(previewStyles), design.style),
            })
          }
          className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-full border border-ink/10 bg-lavender px-5 text-sm font-semibold text-ink transition-colors duration-150 hover:bg-ink hover:text-white"
        >
          <Shuffle aria-hidden="true" className="h-4 w-4" />
          Surprise me
        </button>

        {/* On phones the preview sits below the form, so give people a way straight to it. */}
        <a
          href="#preview-result"
          onClick={(event) => {
            event.preventDefault();
            document.getElementById("preview-result")?.scrollIntoView();
          }}
          className="!mt-3 inline-flex h-12 w-full items-center justify-center gap-2 rounded-full bg-ink px-5 text-sm font-semibold text-white lg:hidden"
        >
          See my preview
          <ArrowDown aria-hidden="true" className="h-4 w-4" />
        </a>
      </form>

      <div id="preview-result">
        <div className="relative sm:pb-14 sm:pr-10">
          <div className="mx-auto mb-6 w-60 sm:absolute sm:bottom-0 sm:right-0 sm:z-10 sm:mb-0 sm:w-[24%]">
            <PhoneFrame scroll design={design} />
          </div>
          <DesktopFrame scroll design={design} />
        </div>

        <div className="mt-6 flex flex-col gap-4 sm:mt-4 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm text-muted">Scroll inside the screens to see every section, or open it like a real website.</p>
          <Link
            href={`${fullPreviewPath}${hash}`}
            // Keeps the design in this page's address, so the browser's Back button returns to it.
            onClick={() => window.history.replaceState(null, "", hash)}
            className="inline-flex h-12 shrink-0 items-center justify-center gap-2 rounded-full bg-ink px-6 font-semibold text-white transition-colors duration-150 hover:bg-lime hover:text-ink"
          >
            <Maximize2 aria-hidden="true" className="h-4 w-4" />
            View full website
          </Link>
        </div>

        <div className="mt-8 rounded-[var(--radius-card)] bg-ink p-6 text-white sm:p-8">
          <h3 className="font-display text-2xl font-bold tracking-[-0.02em] text-balance [overflow-wrap:anywhere]">
            {name ? `Want ${name} to look like this?` : "Want a website like this?"}
          </h3>
          <p className="mt-2 max-w-xl text-white/70">
            This is a quick idea. I&apos;ll design the real one with your own photos, words and features.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            {buildHref ? (
              <a
                href={buildHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-lime px-6 font-semibold text-ink transition-colors duration-150 hover:bg-white"
              >
                <MessageCircle aria-hidden="true" className="h-4 w-4" />
                Build this for me
                <span className="sr-only">(opens WhatsApp in a new tab)</span>
              </a>
            ) : null}
            <a
              href={`https://wa.me/?text=${encodeURIComponent(shareText)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-12 items-center justify-center gap-2 rounded-full border border-white/30 px-5 font-semibold transition-colors duration-150 hover:border-white"
            >
              <Share2 aria-hidden="true" className="h-4 w-4" />
              Share on WhatsApp
              <span className="sr-only">(opens in a new tab)</span>
            </a>
            <button
              type="button"
              onClick={copyLink}
              className="inline-flex h-12 items-center justify-center gap-2 rounded-full border border-white/30 px-5 font-semibold transition-colors duration-150 hover:border-white"
            >
              {copied ? <Check aria-hidden="true" className="h-4 w-4" /> : <Copy aria-hidden="true" className="h-4 w-4" />}
              <span aria-live="polite">{copied ? "Link copied" : "Copy link"}</span>
            </button>
          </div>
          <Link href="/contact" className="mt-5 inline-flex items-center gap-1.5 py-2 text-sm font-semibold text-white/80 underline underline-offset-4 hover:text-lime">
            Prefer email? Use the contact form
            <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </div>

      <div id="samples" className="mt-20 border-t border-line pt-16 sm:mt-24 sm:pt-20">
        <h2 className="max-w-2xl font-display text-4xl font-bold leading-[1.04] tracking-[-0.035em] text-ink text-balance sm:text-5xl">
          Start from a design you love.
        </h2>
        <p className="mt-4 max-w-2xl text-lg leading-relaxed text-muted">
          Nine ideas in styles people share and save. Pick one and it opens with your business name. These are samples with made-up names, not client projects.
        </p>
        <ul className="mt-10 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          {sampleDesigns.map((item) => (
            <li key={item.id} className="group relative">
              <div className="transition-transform duration-200 group-hover:-translate-y-1.5">
                <DesktopFrame sample design={item} />
              </div>
              <div className="mt-4 flex items-start justify-between gap-4">
                <div>
                  <h3 className="font-display text-lg font-bold text-ink">
                    {previewStyles[item.style]} for {businessTypes[item.type].short.toLowerCase()}
                  </h3>
                  <p className="mt-0.5 text-sm text-muted">{item.note}</p>
                </div>
                <button
                  type="button"
                  onClick={() => applySample(item.id)}
                  className="inline-flex h-10 shrink-0 items-center rounded-full border border-ink/20 bg-white px-4 text-sm font-semibold text-ink transition-colors duration-150 after:absolute after:inset-0 after:content-[''] group-hover:border-ink group-hover:bg-ink group-hover:text-white"
                >
                  Use this
                  <span className="sr-only">
                    {" "}
                    design: {previewStyles[item.style]} for {businessTypes[item.type].short.toLowerCase()}
                  </span>
                </button>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}
