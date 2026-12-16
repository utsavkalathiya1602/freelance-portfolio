import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";

/**
 * Crawler policy: search engines, AI search and user-requested fetches are allowed;
 * crawlers (and control tokens) used for AI model training are disallowed where the
 * provider offers a separate token for training.
 *
 * Every token below was checked against the vendor's own documentation on 7 December 2026:
 * OpenAI (developers.openai.com/api/docs/bots), Anthropic (support.claude.com),
 * Perplexity (docs.perplexity.ai/guides/bots), Google (developers.google.com crawlers and
 * Google-Extended), Apple (support.apple.com/en-us/119829), Meta (developers.facebook.com
 * web crawlers), Mistral (docs.mistral.ai/robots), Amazon (developer.amazon.com/amazonbot),
 * Common Crawl (commoncrawl.org/ccbot).
 *
 * robots.txt is a request, not access control: some user-initiated fetchers
 * (Perplexity-User, ChatGPT-User, Meta-ExternalFetcher, Amzn-User) say they may not follow it.
 * Only /api/ is disallowed for allowed bots — /_next/ must stay crawlable so pages render.
 */

/** Search indexing and user-requested fetches. */
const SEARCH_AND_USER_AGENTS = [
  // Search engines
  "Googlebot",
  "bingbot",
  // OpenAI: ChatGPT search, and fetches a user asks for
  "OAI-SearchBot",
  "ChatGPT-User",
  // Anthropic: Claude search, and fetches a user asks for
  "Claude-SearchBot",
  "Claude-User",
  // Perplexity: search index, and fetches a user asks for
  "PerplexityBot",
  "Perplexity-User",
  // Apple: Siri, Spotlight and Safari search (training is opted out via Applebot-Extended below)
  "Applebot",
  // Google: Gemini apps grounding and citations (also permits Gemini training; allowed on
  // 16 December 2026 by the site owner's choice, so Gemini can read and cite the site)
  "Google-Extended",
  // Meta: Meta AI search citations, and fetches a user asks for
  "Meta-WebIndexer",
  "Meta-ExternalFetcher",
  // Amazon: search, and fetches a user asks for
  "Amzn-SearchBot",
  "Amzn-User",
  // Mistral: search index, and actions a user asks for
  "MistralAI-Index",
  "MistralAI-User",
];

/** Crawlers and control tokens used for training AI models. */
const TRAINING_AGENTS = [
  "GPTBot", // OpenAI model training
  "ClaudeBot", // Anthropic model training
  "Applebot-Extended", // control token: Apple model training; doesn't affect Apple search
  "Meta-ExternalAgent", // Meta model training (Meta-WebIndexer handles AI search)
  "Amazonbot", // may be used to train Amazon models (Amzn-SearchBot handles search)
  "MistralAI-Training", // Mistral training datasets
  "CCBot", // Common Crawl open dataset, widely used for model training
];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: SEARCH_AND_USER_AGENTS, allow: "/", disallow: ["/api/"] },
      { userAgent: TRAINING_AGENTS, disallow: "/" },
      // All other crawlers
      { userAgent: "*", allow: "/", disallow: ["/api/"] },
    ],
    sitemap: `${siteConfig.url}/sitemap.xml`,
  };
}
