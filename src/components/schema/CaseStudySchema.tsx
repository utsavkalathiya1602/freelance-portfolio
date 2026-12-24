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
  const isApp = item.kind === "website" && item.platform === "app";
  const name =
    item.kind === "website"
      ? `${item.title} — ${isApp ? "Android App" : item.platform === "shopify" ? "Shopify Store" : "Website"} Project by Utsav Kalathiya`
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

  // Apps also get a MobileApplication entity, using only facts from the public store listing.
  // No rating or review data: the listing's reviews are not independent of the developer.
  const appSchema =
    item.kind === "website" && item.platform === "app"
      ? {
          "@context": "https://schema.org",
          "@type": "MobileApplication",
          "@id": `${url}/#app`,
          name: item.title,
          description: item.overview,
          operatingSystem: item.appStoreUrl ? "Android, iOS" : "Android",
          applicationCategory: item.industry.startsWith("Healthcare")
            ? "MedicalApplication"
            : item.industry.startsWith("Business networking")
              ? "SocialNetworkingApplication"
              : "UtilitiesApplication",
          installUrl: item.liveUrl,
          sameAs: item.appStoreUrl ? [item.liveUrl, item.appStoreUrl] : item.liveUrl,
          publisher: { "@type": "Organization", name: item.businessName },
          contributor: personRef,
          offers: { "@type": "Offer", price: "0", priceCurrency: "INR" },
        }
      : null;

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      {appSchema ? (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(appSchema) }}
        />
      ) : null}
    </>
  );
}
