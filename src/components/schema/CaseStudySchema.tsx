import { siteConfig } from "@/config/site";
import { personRef, websiteRef } from "@/lib/schema-ids";
import type { WorkItem } from "@/types/project";
import { natureLabels } from "@/data/work";

/**
 * JSON-LD WebPage schema for individual work/case study pages.
 *
 * Renders a minimal WebPage schema linking the case study back to its
 * section on the site and to the portfolio owner.
 */
export function CaseStudySchema({ item }: { item: WorkItem }) {
  const url = `${siteConfig.url}/work/${item.slug}`;
  const name =
    item.kind === "website"
      ? `${item.title} — Website Project by Utsav Kalathiya`
      : `${item.title} — ${item.campaignType.startsWith("Meta") ? "Meta Ads" : "Google Ads"} by Utsav Kalathiya`;

  const description =
    item.kind === "website"
      ? item.team
        ? `${item.summary} Utsav Kalathiya worked on it as a developer in the product team.`
        : `${item.summary} ${natureLabels[item.nature]} by Utsav Kalathiya, freelance web developer in Surat, India.`
      : `${item.summary} ${item.campaignType.startsWith("Meta") ? "Meta Ads" : "Google Ads"} ${item.status === "Active" ? "managed" : "previously managed"} by Utsav Kalathiya, based in Surat, India.`;

  const schema = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": `${url}/#webpage`,
    url,
    name,
    description,
    inLanguage: "en-IN",
    isPartOf: websiteRef,
    author: personRef,
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
