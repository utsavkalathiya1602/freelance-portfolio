import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import type { BlogPost } from "@/data/blog";

/** Google shows roughly 60 characters of a title and 160 of a description. */
const TITLE_MAX = 60;
const DESCRIPTION_MAX = 160;

/**
 * Shortens a meta description to fit search results: ends at the last full sentence that fits,
 * or at a word boundary with an ellipsis. The visible text on the page is not changed.
 */
export function fitDescription(text: string): string {
  if (text.length <= DESCRIPTION_MAX) return text;
  const cut = text.slice(0, DESCRIPTION_MAX);
  const sentenceEnd = Math.max(cut.lastIndexOf(". "), cut.lastIndexOf("? "), cut.lastIndexOf("! "));
  if (sentenceEnd >= 100) return cut.slice(0, sentenceEnd + 1);
  const space = text.slice(0, DESCRIPTION_MAX - 1).lastIndexOf(" ");
  return `${text.slice(0, space).replace(/[,;:—–-]+$/, "")}…`;
}

/**
 * Page metadata with canonical URL and Open Graph fields.
 *
 * @param title - Short page title used in the `%s | Name` template (e.g. "Services").
 * @param description - Unique meta description for this page.
 * @param path - Root-relative canonical path (e.g. "/services").
 * @param article - Blog post for article pages: switches Open Graph to `article` with dates, author and section.
 * @param overrideTitle - Optional fully-formed title that bypasses the template.
 *   Use this for the homepage or any page where you need exact keyword placement.
 */
export function pageMetadata({
  title,
  description,
  path,
  overrideTitle,
  keywords,
  article,
}: {
  title: string;
  description: string;
  path: string;
  overrideTitle?: string;
  /** Optional page-specific keywords. Merged with global root-layout keywords by Google; no need to repeat global ones. */
  keywords?: string[];
  article?: BlogPost;
}): Metadata {
  // When an override is provided, use it verbatim for the <title> tag and OG.
  // The root layout template is bypassed by returning an object as the title value.
  const resolvedTitle = overrideTitle ?? title;
  // Long titles drop the "| Name" suffix so the keywords aren't cut off in search results.
  const branded = `${title} | ${siteConfig.name}`;
  const fullTitle = overrideTitle ?? (branded.length > TITLE_MAX ? title : branded);
  const metaDescription = fitDescription(description);

  return {
    title: overrideTitle || branded.length > TITLE_MAX ? { absolute: fullTitle } : title,
    description: metaDescription,
    ...(keywords && keywords.length > 0 ? { keywords } : {}),
    alternates: { canonical: path },
    openGraph: {
      ...(article
        ? {
            type: "article" as const,
            publishedTime: article.publishedAt,
            modifiedTime: article.updatedAt ?? article.publishedAt,
            authors: [`${siteConfig.url}/about`],
            section: article.tag,
          }
        : { type: "website" as const }),
      siteName: siteConfig.name,
      title: fullTitle,
      description: metaDescription,
      url: path,
      images: [
        {
          url: "/opengraph-image",
          width: 1200,
          height: 630,
          alt: `${resolvedTitle} — ${siteConfig.name}`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description: metaDescription,
      images: ["/opengraph-image"],
    },
  };
}
