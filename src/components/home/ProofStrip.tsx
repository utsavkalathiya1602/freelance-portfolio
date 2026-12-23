import Link from "next/link";
import { ArrowUpRight, BadgeCheck, FileText, Megaphone, Smartphone } from "lucide-react";
import { Container } from "@/components/ui/Container";

/**
 * Verifiable facts, each linking to the work that backs it up.
 * Keep every item true: update or remove one when the underlying project changes.
 */
const proof = [
  {
    icon: Smartphone,
    value: "3 apps",
    label: "worked on, live on Google Play & App Store",
    href: "/services/app-development#apps",
  },
  {
    icon: Megaphone,
    value: "Active",
    label: "Google Ads client in Katargam, Surat",
    href: "/work/jio-store-ved-road",
  },
  {
    icon: BadgeCheck,
    value: "Website + ads",
    label: "for a family-run event studio",
    href: "/work/devam-event-studio",
  },
  {
    icon: FileText,
    value: "Written quote",
    label: "and scope before any work starts",
    href: "/services",
  },
];

export function ProofStrip() {
  return (
    <section aria-label="Proof of work" className="border-y border-line bg-white">
      <Container>
        <ul className="grid grid-cols-2 divide-line lg:grid-cols-4 lg:divide-x">
          {proof.map((item) => {
            const Icon = item.icon;
            return (
              <li key={item.label}>
                <Link
                  href={item.href}
                  className="group flex h-full items-start gap-3 px-2 py-5 sm:px-5 lg:py-6"
                >
                  <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-lime text-ink">
                    <Icon aria-hidden="true" className="h-4 w-4" />
                  </span>
                  <span className="min-w-0">
                    <span className="flex items-center gap-1 font-display text-base font-bold leading-tight text-ink">
                      {item.value}
                      <ArrowUpRight
                        aria-hidden="true"
                        className="h-3.5 w-3.5 text-ink/40 transition-colors duration-150 group-hover:text-ink"
                      />
                    </span>
                    <span className="mt-0.5 block text-sm leading-snug text-muted">{item.label}</span>
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      </Container>
    </section>
  );
}
