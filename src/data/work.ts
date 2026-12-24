import type { ProjectNature, WebsiteProject, WorkCategory, WorkItem } from "../types/project";
import { websiteProjects } from "./projects";
import { shopifyProjects } from "./shopify";
import { appProjects } from "./apps";
import { adsClients } from "./clients";

export const workCategories: { id: WorkCategory; label: string; description: string }[] = [
  {
    id: "website",
    label: "Website Development",
    description: "Modern websites, full-stack applications and SaaS products I've built or worked on.",
  },
  {
    id: "shopify",
    label: "Shopify Stores",
    description: "Online stores I've built on Shopify for clients. Open them and browse.",
  },
  {
    id: "app",
    label: "App Development",
    description: "Mobile apps I have worked on that are live on Google Play. Install them and try them yourself.",
  },
  {
    id: "digital-marketing",
    label: "Digital Marketing",
    description: "Advertising I manage now, or have managed before, for real businesses.",
  },
];

export const allWork: WorkItem[] = [...websiteProjects, ...shopifyProjects, ...appProjects, ...adsClients];

/** Short labels for how a website project came about. */
export const natureLabels: Record<ProjectNature, string> = {
  client: "Client project",
  team: "Team project",
  family: "Family business",
  personal: "Personal project",
  demo: "Demo project",
};

/** Which Work page category an item belongs to. */
export function categoryOf(item: WorkItem): WorkCategory {
  if (item.kind === "ads-client") return "digital-marketing";
  return item.platform === "app" || item.platform === "shopify" ? item.platform : "website";
}

export function getWorkItem(slug: string): WorkItem | undefined {
  return allWork.find((item) => item.slug === slug);
}

export function getWebsiteProject(slug: string | undefined): WebsiteProject | undefined {
  return slug ? websiteProjects.find((item) => item.slug === slug) : undefined;
}

/**
 * Related items in the same Work category. Marketing clients fall back to live websites
 * while there is only one client, and so do Shopify stores; apps fall back to the team web products
 * they sit alongside.
 */
export function getRelatedWork(item: WorkItem, limit = 2): WorkItem[] {
  const sameKind = allWork.filter((other) => categoryOf(other) === categoryOf(item) && other.slug !== item.slug);
  const fallback =
    item.kind === "ads-client" || item.platform === "shopify"
      ? websiteProjects
      : item.platform === "app"
        ? websiteProjects.filter((project) => project.team)
        : [];
  return [...sameKind, ...fallback].slice(0, limit);
}

export function formatLocation(item: WorkItem): string {
  return item.location.city ? `${item.location.city}, ${item.location.country}` : item.location.country;
}
