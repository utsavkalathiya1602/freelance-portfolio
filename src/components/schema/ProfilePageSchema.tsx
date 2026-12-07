import { siteConfig } from "@/config/site";
import { personId, websiteRef } from "@/lib/schema-ids";

/** JSON-LD ProfilePage for /about: the page whose main subject is Utsav Kalathiya. */
export function ProfilePageSchema({ description }: { description: string }) {
  const url = `${siteConfig.url}/about`;
  const schema = {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    "@id": `${url}/#webpage`,
    url,
    name: `About ${siteConfig.name}`,
    description,
    inLanguage: "en-IN",
    isPartOf: websiteRef,
    // Same @id as the Person in SiteSchema, so both describe one entity.
    mainEntity: { "@type": "Person", "@id": personId, name: siteConfig.name, url: siteConfig.url },
  };

  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />;
}
