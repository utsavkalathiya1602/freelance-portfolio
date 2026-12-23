"use client";

import { useState } from "react";
import { Check, Link2 } from "lucide-react";

/** Share links for an article: WhatsApp, LinkedIn, X, Facebook and copy link. Plain links, no tracking scripts. */
export function ShareButtons({ url, title }: { url: string; title: string }) {
  const [copied, setCopied] = useState(false);
  const u = encodeURIComponent(url);
  const t = encodeURIComponent(title);

  const links = [
    { label: "WhatsApp", href: `https://wa.me/?text=${t}%20${u}` },
    { label: "LinkedIn", href: `https://www.linkedin.com/sharing/share-offsite/?url=${u}` },
    { label: "X", href: `https://twitter.com/intent/tweet?url=${u}&text=${t}` },
    { label: "Facebook", href: `https://www.facebook.com/sharer/sharer.php?u=${u}` },
  ];

  async function copy() {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard can be blocked; the share links still work.
    }
  }

  const item =
    "inline-flex h-10 items-center gap-2 rounded-full border border-line bg-white px-4 text-sm font-semibold text-ink transition-colors duration-150 hover:border-ink";

  return (
    <div className="mt-12 flex flex-col gap-3 border-t border-line pt-8 sm:flex-row sm:items-center sm:justify-between">
      <p className="font-display text-lg font-bold text-ink">Found this useful? Share it.</p>
      <ul className="flex flex-wrap gap-2">
        {links.map((link) => (
          <li key={link.label}>
            <a
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className={item}
              aria-label={`Share on ${link.label} (opens in a new tab)`}
            >
              {link.label}
            </a>
          </li>
        ))}
        <li>
          <button type="button" onClick={copy} className={item}>
            {copied ? <Check aria-hidden="true" className="h-4 w-4" /> : <Link2 aria-hidden="true" className="h-4 w-4" />}
            <span aria-live="polite">{copied ? "Copied" : "Copy link"}</span>
          </button>
        </li>
      </ul>
    </div>
  );
}
