"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowLeft, MessageCircle, Monitor, Smartphone } from "lucide-react";
import { siteConfig, whatsappHref } from "@/config/site";
import {
  businessTypes,
  defaultDesign,
  designToHash,
  fullPreviewPath,
  hashToDesign,
  previewPath,
  type PreviewDesign,
} from "@/data/website-preview";
import { SiteMock } from "./SiteMock";
import { goToSection } from "./SiteScroller";

type View = { design: PreviewDesign; small: boolean };

/** The preview at real size, like a live website, with a small bar to go back or ask for it. */
export function FullSitePreview() {
  const [view, setView] = useState<View | null>(null);
  const [asPhone, setAsPhone] = useState(false);
  const root = useRef<HTMLDivElement>(null);

  // Next.js keeps a page you leave in the document, hidden, so going back is quick. The mark that
  // hides this site's menu and footer (see globals.css) must be removed then, or they stay hidden.
  useLayoutEffect(() => {
    const element = root.current;
    element?.setAttribute("data-full-site", "");
    return () => element?.removeAttribute("data-full-site");
  }, []);

  // The design comes after "#" in the address, so it can only be read in the browser.
  useEffect(() => {
    const screen = window.matchMedia("(max-width: 699px)");
    const read = () => setView({ design: hashToDesign(window.location.hash) ?? defaultDesign, small: screen.matches });
    const frame = requestAnimationFrame(read);
    window.addEventListener("hashchange", read);
    screen.addEventListener("change", read);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("hashchange", read);
      screen.removeEventListener("change", read);
    };
  }, []);

  const design = view?.design ?? defaultDesign;
  const hash = `#${designToHash(design)}`;
  const name = design.name.trim();
  const phone = view?.small || asPhone;
  const buildHref = whatsappHref(
    [
      "Hi Utsav, I made a website preview and I'd like to build it.",
      `Business: ${name || "not added"}`,
      `Type: ${businessTypes[design.type].label}`,
      `Preview: ${siteConfig.url}${fullPreviewPath}${hash}`,
    ].join("\n"),
  );
  const device = (on: boolean) =>
    `inline-flex h-11 w-11 items-center justify-center rounded-full transition-colors duration-150 ${on ? "bg-white text-ink" : "text-white hover:bg-white/15"}`;

  return (
    <div ref={root} data-full-site="" className={`min-h-screen ${asPhone && !view?.small ? "bg-stone" : "bg-white"}`}>
      <h1 className="sr-only">{name ? `Website preview for ${name}` : "Full website preview"}</h1>
      {view ? (
        <div
          data-site-view=""
          onClick={(event) => goToSection(event, document.documentElement)}
          className={asPhone && !view.small ? "mx-auto w-[24.5rem] shadow-[0_30px_80px_-30px_rgba(23,23,23,0.5)]" : ""}
        >
          <SiteMock design={design} device={phone ? "phone" : "desktop"} extent="page" />
        </div>
      ) : null}

      <div className="fixed inset-x-3 bottom-3 z-50 mx-auto flex max-w-xl items-center justify-between gap-2 rounded-full bg-ink p-1.5 text-white shadow-[0_16px_40px_-12px_rgba(23,23,23,0.7)]">
        <Link
          href={`${previewPath}${hash}`}
          className="inline-flex h-11 items-center gap-2 whitespace-nowrap rounded-full px-4 text-sm font-semibold transition-colors duration-150 hover:bg-white/15"
        >
          <ArrowLeft aria-hidden="true" className="h-4 w-4" />
          Edit design
        </Link>
        {view?.small ? null : (
          <div role="group" aria-label="Screen size" className="flex gap-1">
            <button type="button" aria-pressed={!asPhone} aria-label="Computer" title="Computer" onClick={() => setAsPhone(false)} className={device(!asPhone)}>
              <Monitor aria-hidden="true" className="h-5 w-5" />
            </button>
            <button type="button" aria-pressed={asPhone} aria-label="Phone" title="Phone" onClick={() => setAsPhone(true)} className={device(asPhone)}>
              <Smartphone aria-hidden="true" className="h-5 w-5" />
            </button>
          </div>
        )}
        <a
          href={buildHref ?? "/contact"}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex h-11 items-center gap-2 whitespace-nowrap rounded-full bg-lime px-4 text-sm font-semibold text-ink transition-colors duration-150 hover:bg-white sm:px-5"
        >
          <MessageCircle aria-hidden="true" className="h-4 w-4" />
          Build this for me
          <span className="sr-only">(opens in a new tab)</span>
        </a>
      </div>
    </div>
  );
}
