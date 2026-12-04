import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";

/**
 * Search engines and AI crawlers explicitly permitted to index public pages.
 * Only /api/ is disallowed — /_next/ must stay crawlable so bots can fetch
 * the CSS, JavaScript and fonts needed to render pages properly.
 */
const CRAWLER_USER_AGENTS = [
  // OpenAI - ChatGPT
  "OAI-SearchBot",
  "GPTBot",
  "ChatGPT-User",
  // Anthropic - Claude
  "ClaudeBot",
  "Claude-SearchBot",
  "Claude-User",
  // Perplexity AI
  "PerplexityBot",
  // Google AI
  "Googlebot",
  "Google-Extended",
  // Microsoft / Bing
  "bingbot",
  // Apple
  "Applebot",
  "Applebot-Extended",
  // Meta AI
  "meta-externalagent",
  // Amazon AI
  "Amazonbot",
  // Common Crawl
  "CCBot",
  // Mistral AI
  "MistralAI-Training",
  // All other crawlers
  "*",
] as const;

export default function robots(): MetadataRoute.Robots {
  return {
    rules: CRAWLER_USER_AGENTS.map((userAgent) => ({
      userAgent,
      allow: "/",
      disallow: ["/api/"],
    })),
    sitemap: `${siteConfig.url}/sitemap.xml`,
  };
}
