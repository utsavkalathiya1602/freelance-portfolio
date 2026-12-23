"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, MessageCircle } from "lucide-react";
import { whatsappHref } from "@/config/site";

type Currency = "INR" | "USD";
type ProjectId = "landing" | "website" | "store" | "webapp" | "app";
type FeatureId = "booking" | "cms" | "payments" | "accounts" | "admin" | "multilang" | "seo";

type Project = {
  id: ProjectId;
  label: string;
  hint: string;
  /** Lowest realistic price in INR for the smallest version. */
  base: number;
  /** Pages or screens included in the base price (0 = no size slider). */
  included: number;
  perExtra: number;
  maxSize: number;
  sizeLabel: string;
  weeks: number;
  /** Lowest price shown in USD. */
  usdFloor: number;
  /** Features already part of this project type. */
  builtIn: FeatureId[];
};

const projects: Project[] = [
  { id: "landing", label: "Landing page", hint: "One page for an ad or offer", base: 8000, included: 0, perExtra: 0, maxSize: 0, sizeLabel: "", weeks: 1, usdFloor: 150, builtIn: [] },
  { id: "website", label: "Business website", hint: "Home, services, about, contact", base: 12000, included: 5, perExtra: 1500, maxSize: 30, sizeLabel: "Pages", weeks: 2, usdFloor: 250, builtIn: [] },
  { id: "store", label: "Online store", hint: "Products, cart and payments", base: 35000, included: 10, perExtra: 1000, maxSize: 60, sizeLabel: "Pages and categories", weeks: 4, usdFloor: 700, builtIn: ["payments", "admin"] },
  { id: "webapp", label: "Web app", hint: "Dashboards, portals, SaaS", base: 60000, included: 8, perExtra: 4000, maxSize: 40, sizeLabel: "Screens", weeks: 6, usdFloor: 1200, builtIn: ["accounts"] },
  { id: "app", label: "Mobile app", hint: "iOS and Android (React Native)", base: 60000, included: 8, perExtra: 5000, maxSize: 40, sizeLabel: "Screens", weeks: 6, usdFloor: 900, builtIn: [] },
];

const features: { id: FeatureId; label: string; cost: number }[] = [
  { id: "booking", label: "Booking or appointments", cost: 8000 },
  { id: "cms", label: "Blog or editable content", cost: 5000 },
  { id: "payments", label: "Online payments", cost: 10000 },
  { id: "accounts", label: "User accounts and login", cost: 12000 },
  { id: "admin", label: "Admin dashboard", cost: 15000 },
  { id: "multilang", label: "Second language", cost: 6000 },
  { id: "seo", label: "SEO setup (titles, schema, sitemap)", cost: 4000 },
];

/** Converts and rounds an INR amount for display. USD uses a simple export rate and rounds to 50. */
function money(inr: number, currency: Currency, usdFloor: number) {
  if (currency === "INR") return `₹${(Math.round(inr / 1000) * 1000).toLocaleString("en-IN")}`;
  const usd = Math.max(usdFloor, Math.round(inr / 50 / 50) * 50);
  return `US$${usd.toLocaleString("en-US")}`;
}

/**
 * Interactive estimate for a website or app. Figures are rough ranges based on the starting
 * prices in src/data/pricing.ts, not a quote; the result links to WhatsApp and the contact form.
 */
export function CostCalculator() {
  const [currency, setCurrency] = useState<Currency>("INR");
  const [projectId, setProjectId] = useState<ProjectId>("website");
  const [size, setSize] = useState(5);
  const [custom, setCustom] = useState(false);
  const [chosen, setChosen] = useState<Set<FeatureId>>(new Set());

  const project = projects.find((p) => p.id === projectId)!;

  function pickProject(next: Project) {
    setProjectId(next.id);
    setSize(next.included);
  }

  function toggle(id: FeatureId) {
    setChosen((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }

  const estimate = useMemo(() => {
    const active = features.filter((f) => chosen.has(f.id) && !project.builtIn.includes(f.id));
    const extraUnits = Math.max(0, size - project.included);
    const subtotal = project.base + extraUnits * project.perExtra + active.reduce((sum, f) => sum + f.cost, 0);
    const low = subtotal * (custom ? 1.35 : 1);
    const high = low * 1.6;
    const weeksLow = Math.max(1, Math.round(project.weeks + active.length * 0.5 + extraUnits / 6));
    const weeksHigh = Math.round(weeksLow * 1.5) || weeksLow + 1;
    return {
      low: money(low, currency, project.usdFloor),
      high: money(high, currency, Math.round(project.usdFloor * 1.6)),
      weeks: weeksLow === weeksHigh ? `${weeksLow}` : `${weeksLow}–${weeksHigh}`,
      active,
    };
  }, [chosen, currency, custom, project, size]);

  const summary = [
    project.label,
    project.included ? `${size} ${project.sizeLabel.toLowerCase()}` : null,
    custom ? "custom design" : "template-based design",
    ...estimate.active.map((f) => f.label.toLowerCase()),
  ]
    .filter(Boolean)
    .join(", ");
  const whatsapp = whatsappHref(
    `Hi Utsav, I used your cost calculator: ${summary}. Estimate ${estimate.low} – ${estimate.high}. Can you send me an exact quote?`,
  );

  const legend = "mb-3 text-sm font-semibold uppercase tracking-[0.12em] text-muted";
  const pill = (on: boolean) =>
    `rounded-full border px-4 py-2 text-sm font-semibold transition-colors duration-150 ${
      on ? "border-ink bg-ink text-white" : "border-line bg-white text-ink hover:border-ink"
    }`;

  return (
    <div className="grid gap-6 lg:grid-cols-[1.5fr_1fr] lg:items-start">
      <form className="space-y-8 rounded-[var(--radius-card)] border border-line bg-white p-6 sm:p-8" onSubmit={(e) => e.preventDefault()}>
        <fieldset>
          <legend className={legend}>1. What do you need?</legend>
          <div className="grid gap-3 sm:grid-cols-2">
            {projects.map((p) => {
              const on = p.id === projectId;
              return (
                <button
                  key={p.id}
                  type="button"
                  aria-pressed={on}
                  onClick={() => pickProject(p)}
                  className={`rounded-2xl border p-4 text-left transition-colors duration-150 ${
                    on ? "border-ink bg-lime" : "border-line bg-ivory hover:border-ink"
                  }`}
                >
                  <span className="block font-display font-bold text-ink">{p.label}</span>
                  <span className="mt-1 block text-sm text-muted">{p.hint}</span>
                </button>
              );
            })}
          </div>
        </fieldset>

        {project.included > 0 ? (
          <div>
            <div className="mb-2 flex items-baseline justify-between">
              <label htmlFor="calc-size" className="text-sm font-semibold uppercase tracking-[0.12em] text-muted">
                2. {project.sizeLabel}
              </label>
              <span className="font-display text-lg font-bold text-ink">{size}</span>
            </div>
            <input
              id="calc-size"
              type="range"
              min={1}
              max={project.maxSize}
              value={size}
              onChange={(e) => setSize(Number(e.target.value))}
              className="w-full accent-ink"
            />
          </div>
        ) : null}

        <fieldset>
          <legend className={legend}>{project.included > 0 ? "3" : "2"}. Design</legend>
          <div className="flex flex-wrap gap-2">
            <button type="button" aria-pressed={!custom} onClick={() => setCustom(false)} className={pill(!custom)}>
              Clean template-based
            </button>
            <button type="button" aria-pressed={custom} onClick={() => setCustom(true)} className={pill(custom)}>
              Fully custom design
            </button>
          </div>
        </fieldset>

        <fieldset>
          <legend className={legend}>{project.included > 0 ? "4" : "3"}. Features</legend>
          <div className="grid gap-2 sm:grid-cols-2">
            {features.map((f) => {
              const builtIn = project.builtIn.includes(f.id);
              return (
                <label
                  key={f.id}
                  className={`flex cursor-pointer items-center gap-3 rounded-xl border px-4 py-3 text-sm ${
                    builtIn ? "border-line bg-ivory text-muted" : "border-line bg-white text-ink hover:border-ink"
                  }`}
                >
                  <input
                    type="checkbox"
                    checked={builtIn || chosen.has(f.id)}
                    disabled={builtIn}
                    onChange={() => toggle(f.id)}
                    className="h-4 w-4 accent-ink"
                  />
                  <span>
                    {f.label}
                    {builtIn ? " (included)" : ""}
                  </span>
                </label>
              );
            })}
          </div>
        </fieldset>
      </form>

      <aside aria-live="polite" className="rounded-[var(--radius-card)] bg-ink p-6 text-white sm:p-8 lg:sticky lg:top-24">
        <div className="flex items-center justify-between gap-4">
          <p className="text-sm font-semibold uppercase tracking-[0.12em] text-white/70">Estimated cost</p>
          <div role="group" aria-label="Currency" className="flex rounded-full bg-white/10 p-1 text-xs font-semibold">
            {(["INR", "USD"] as const).map((c) => (
              <button
                key={c}
                type="button"
                aria-pressed={currency === c}
                onClick={() => setCurrency(c)}
                className={`rounded-full px-3 py-1.5 ${currency === c ? "bg-lime text-ink" : "text-white"}`}
              >
                {c === "INR" ? "₹ INR" : "$ USD"}
              </button>
            ))}
          </div>
        </div>
        <p className="mt-4 font-display text-[2.1rem] font-bold leading-tight tracking-[-0.03em] text-lime sm:text-4xl">
          {estimate.low} – {estimate.high}
        </p>
        <p className="mt-2 text-white/80">Typical timeline: about {estimate.weeks} weeks</p>
        <p className="mt-5 text-sm leading-relaxed text-white/70">{summary}.</p>
        <div className="mt-6 flex flex-col gap-3">
          {whatsapp ? (
            <a
              href={whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-lime px-6 font-semibold text-ink hover:bg-white"
            >
              <MessageCircle aria-hidden="true" className="h-4 w-4" />
              Get an exact quote on WhatsApp
            </a>
          ) : null}
          <Link
            href="/contact"
            className="inline-flex h-12 items-center justify-center gap-2 rounded-full border border-white/30 px-6 font-semibold text-white hover:border-white"
          >
            Send project details
            <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
          </Link>
        </div>
        <p className="mt-5 text-xs leading-relaxed text-white/60">
          A rough estimate, not a quote. Excludes domain, hosting, paid plugins and app store fees. Your written quote
          depends on the final scope.
        </p>
      </aside>
    </div>
  );
}
