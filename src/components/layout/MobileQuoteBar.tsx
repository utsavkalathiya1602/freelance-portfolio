"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, MessageCircle } from "lucide-react";
import { whatsappHref } from "@/config/site";
import { whatsappMessageFor } from "@/lib/whatsapp";

/**
 * Sticky contact bar on phones: a quote button and WhatsApp, always one tap away.
 * Hidden on the contact page (the form is already there) and from the sm breakpoint up,
 * where the floating WhatsApp button is used instead.
 */
export function MobileQuoteBar() {
  const pathname = usePathname();
  if (pathname.startsWith("/contact")) return null;
  const whatsapp = whatsappHref(whatsappMessageFor(pathname));

  return (
    <div className="fixed inset-x-0 bottom-0 z-30 border-t border-line bg-ivory/95 px-4 pb-[calc(0.75rem+env(safe-area-inset-bottom))] pt-3 backdrop-blur sm:hidden">
      <div className="flex gap-2">
        <Link
          href="/contact"
          className="inline-flex h-12 flex-1 items-center justify-center gap-2 rounded-full bg-ink text-sm font-semibold text-white"
        >
          Get a free quote
          <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
        </Link>
        {whatsapp ? (
          <a
            href={whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-[#25D366] px-5 text-sm font-semibold text-ink"
          >
            <MessageCircle aria-hidden="true" className="h-4 w-4" />
            WhatsApp
            <span className="sr-only">(opens in a new tab)</span>
          </a>
        ) : null}
      </div>
    </div>
  );
}
