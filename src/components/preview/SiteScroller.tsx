"use client";

import { useEffect, useRef, type MouseEvent, type ReactNode } from "react";

/** Menu items and buttons inside a preview jump to the matching section, like on a real one-page website. */
export function goToSection(event: MouseEvent<HTMLElement>, scroller: HTMLElement | null) {
  const target = (event.target as HTMLElement).closest<HTMLElement>("[data-go]");
  const section = target && event.currentTarget.querySelector<HTMLElement>(`[data-section="${target.dataset.go}"]`);
  if (!section || !scroller) return;
  const behavior = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth";
  const offset = scroller === document.documentElement ? 0 : scroller.getBoundingClientRect().top;
  scroller.scrollTo({ top: scroller.scrollTop + section.getBoundingClientRect().top - offset, behavior });
}

/** Scrollable window for a full preview. Goes back to the top when `resetKey` changes. */
export function SiteScroller({
  label,
  resetKey,
  className = "",
  children,
}: {
  label: string;
  resetKey: string;
  className?: string;
  children: ReactNode;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    ref.current?.scrollTo({ top: 0, behavior: "instant" });
  }, [resetKey]);

  return (
    <div
      ref={ref}
      role="region"
      aria-label={label}
      tabIndex={0}
      data-site-view=""
      onClick={(event) => goToSection(event, ref.current)}
      className={`overflow-y-auto overflow-x-hidden [scrollbar-width:none] [&::-webkit-scrollbar]:hidden focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ink ${className}`}
    >
      {children}
    </div>
  );
}
