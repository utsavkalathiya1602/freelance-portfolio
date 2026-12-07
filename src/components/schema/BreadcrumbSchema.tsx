import { siteConfig } from "@/config/site";

type Crumb = { name: string; path: string };

/**
 * JSON-LD BreadcrumbList. "Home" is added automatically as the first item.
 * Paths are root-relative (e.g. "/services/web-development").
 */
export function BreadcrumbSchema({ items }: { items: Crumb[] }) {
  const trail = [{ name: "Home", path: "/" }, ...items];
  const current = items[items.length - 1]?.path ?? "/";

  const schema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "@id": `${siteConfig.url}${current === "/" ? "" : current}/#breadcrumb`,
    itemListElement: trail.map((crumb, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: crumb.name,
      item: crumb.path === "/" ? `${siteConfig.url}/` : `${siteConfig.url}${crumb.path}`,
    })),
  };

  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />;
}
