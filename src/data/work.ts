import type { ProjectNature, WebsiteProject, WorkCategory, WorkItem } from "../types/project";
import { websiteProjects } from "./projects";
import { adsClients } from "./clients";

export const workCategories: { id: WorkCategory; label: string; description: string }[] = [
  {
    id: "website",
    label: "Website Development",
    description: "Websites and web apps I've built or worked on — each labelled as team, family business, personal or demo work.",
  },
  {
    id: "digital-marketing",
    label: "Digital Marketing",
    description: "Advertising I manage now, or have managed before, for real businesses.",
  },
];

export const allWork: WorkItem[] = [...websiteProjects, ...adsClients];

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
  return item.kind === "website" ? "website" : "digital-marketing";
}

export function getWorkItem(slug: string): WorkItem | undefined {
  return allWork.find((item) => item.slug === slug);
}

export function getWebsiteProject(slug: string | undefined): WebsiteProject | undefined {
  return slug ? websiteProjects.find((item) => item.slug === slug) : undefined;
}

/**
 * Related items of the same kind. Marketing clients fall back to live websites
 * while there is only one client.
 */
export function getRelatedWork(item: WorkItem, limit = 2): WorkItem[] {
  const sameKind = allWork.filter((other) => other.kind === item.kind && other.slug !== item.slug);
  const fallback = item.kind === "ads-client" ? websiteProjects : [];
  return [...sameKind, ...fallback].slice(0, limit);
}

export function formatLocation(item: WorkItem): string {
  return item.location.city ? `${item.location.city}, ${item.location.country}` : item.location.country;
}
