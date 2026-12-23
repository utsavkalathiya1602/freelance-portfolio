/**
 * Central site configuration.
 * Update your name, contact details and social links here — every page reads from this file.
 */

export type NavItem = {
  label: string;
  href: string;
};

export const siteConfig = {
  name: "Utsav Kalathiya",
  brandMark: "UK.",
  title: "Web Developer & Digital Marketer",
  location: "Surat, Gujarat, India",
  shortLocation: "Surat, India",
  description:
    "Utsav Kalathiya is an independent web developer and digital marketer in Surat, India, building modern business websites, web applications and iOS and Android apps, and running Google Ads, Meta Ads and SEO for local businesses.",

  /** The public URL the site is deployed to. Used for canonical URLs, Open Graph and the sitemap. */
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://utsavkalathiya-freelance.vercel.app",

  contact: {
    email: "utsavkalathiya0001@gmail.com",
    /** Displayed phone number. Leave empty ("") to hide it. */
    phone: "+91 98793 54064",
    /**
     * WhatsApp number in international format, digits only (e.g. "919879354064").
     * Leave empty ("") to hide every WhatsApp button on the site.
     */
    whatsapp: "919879354064",
  },

  /** Only add profiles that really exist. Empty strings are hidden. */
  social: {
    linkedin: "https://www.linkedin.com/in/utsavkalathiya1602/",
    github: "https://github.com/utsavkalathiya1602",
    /** Add once created. Each appears in the footer and in Google's structured data. */
    googleBusiness: "",
    upwork: "",
    fiverr: "",
    instagram: "",
  },

  nav: [
    { label: "Home", href: "/" },
    { label: "Services", href: "/services" },
    { label: "Work", href: "/work" },
    { label: "Pricing", href: "/website-cost-calculator" },
    { label: "Blog", href: "/blog" },
    { label: "About", href: "/about" },
    { label: "Contact", href: "/contact" },
  ] satisfies NavItem[],
} as const;

export function mailtoHref(subject?: string, body?: string): string {
  const params = new URLSearchParams();
  if (subject) params.set("subject", subject);
  if (body) params.set("body", body);
  const query = params.toString().replace(/\+/g, "%20");
  return `mailto:${siteConfig.contact.email}${query ? `?${query}` : ""}`;
}

export function whatsappHref(message?: string): string | null {
  const number = siteConfig.contact.whatsapp.replace(/\D/g, "");
  if (!number) return null;
  return `https://wa.me/${number}${message ? `?text=${encodeURIComponent(message)}` : ""}`;
}

export function phoneHref(): string | null {
  const digits = siteConfig.contact.phone.replace(/[^\d+]/g, "");
  return digits ? `tel:${digits}` : null;
}
