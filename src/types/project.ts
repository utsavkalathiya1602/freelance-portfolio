/**
 * Data model for the Work section.
 *
 * Two kinds of entries, both real work:
 *  - "website":    websites, web products and mobile apps I have built or worked on (live links and real
 *                  screenshots). Mobile apps set `platform: "app"` and link to their store listing.
 *  - "ads-client": digital marketing clients I manage (facts only — no figures unless verified and approved)
 */

export type Location = {
  city?: string;
  country: string;
};

export type WorkCategory = "website" | "shopify" | "app" | "digital-marketing";

export type ProjectNature = "client" | "team" | "family" | "personal" | "demo";

type BaseWork = {
  slug: string;
  title: string;
  industry: string;
  location: Location;
  /** e.g. "Live business website" or "Google Ads management · Real client" */
  projectType: string;
  summary: string;
  /** Services provided or demonstrated. */
  services: string[];
  featured: boolean;
};

export type ProjectScreenshot = {
  /** Cloudinary public ID, e.g. "portfolio/projects/hotel-bhabha/desktop-home". */
  publicId: string;
  /** "app" is a store listing graphic that already includes its own phone mockup, so it is shown unframed. */
  device: "desktop" | "mobile" | "app";
  alt: string;
  caption: string;
};

export type WebsiteSection = {
  name: string;
  description: string;
};

export type WebsiteProject = BaseWork & {
  kind: "website";
  /**
   * "app" for mobile apps: `liveUrl` is then the store listing and screenshots use device "app".
   * "shopify" for Shopify stores. Defaults to "web".
   */
  platform?: "web" | "shopify" | "app";
  /** Business the website was built for. */
  businessName: string;
  overview: string;
  /** What the website needed to achieve for the business. */
  goals: string[];
  /** How the build addresses those goals. */
  approach: string[];
  /** Main sections or pages of the website. */
  sections: WebsiteSection[];
  features: string[];
  stack: { label: string; items: string[] }[];
  role: string;
  /**
   * How the project came about. Shown as a label everywhere the project appears,
   * so demo and personal work is never mistaken for paid client work.
   */
  nature: ProjectNature;
  /** True when the product belongs to someone else and I worked on it as part of a team. */
  team?: boolean;
  /**
   * What I personally built. On team projects this keeps my scope clear; on solo projects it lists
   * the parts of the build. Only list work that is visible in the code or on the live site.
   */
  contributions?: string[];
  /**
   * Where the project stands today: verifiable facts only (live status, when it was built, who uses it).
   * No traffic, revenue or lead figures unless they are real and approved for publishing.
   */
  outcome?: string[];
  /** Background colour behind screenshots on cards (any CSS colour). */
  accent: string;
  /** First desktop screenshot is used as the cover image. */
  screenshots: ProjectScreenshot[];
  liveUrl: string;
  /** Apple App Store listing, for apps that are also on iOS. */
  appStoreUrl?: string;
  sourceUrl?: string;
};

export type AdsClientProject = BaseWork & {
  kind: "ads-client";
  clientName: string;
  status: "Active" | "Completed";
  campaignType: string;
  objective: string;
  /** About the client's business, written in the third person. */
  about: string;
  /** The situation the advertising needs to address. */
  challenge: string;
  goals: string[];
  /** How the account is approached. */
  approach: string[];
  /** What I am responsible for in the account. */
  responsibilities: string[];
  /** Shown where performance figures would be, explaining why they are not published. */
  resultsNote: string;
  /** Public listing for the business, e.g. its Google Business Profile. */
  profileUrl?: string;
  profileLabel?: string;
};

export type WorkItem = WebsiteProject | AdsClientProject;
