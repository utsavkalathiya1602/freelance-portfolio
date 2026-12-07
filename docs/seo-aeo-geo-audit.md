# SEO, AEO and GEO Audit and Staged Plan

Date: 7 December 2026. Site: https://utsavkalathiya-freelance.vercel.app (Next.js 16.4.1 App Router on Vercel).

**Status: audit only. No code has been changed for this audit.** Each stage below needs your approval before I implement it. Crawler rules won't change until you've chosen your preferences (section F).

## What was and wasn't verified

| Area | How it was checked | Status |
|---|---|---|
| Metadata, canonicals, schema, robots, sitemap, redirects, images, forms | Reading the source code | Done |
| Pages, redirects, sitemap (102 URLs), JSON-LD validity, one H1 per page | Local production build in the previous round | Done (previous round) |
| Live HTTP→HTTPS, trailing slash, 404 status, security headers, `/.env` and `/api` exposure, bot user-agent responses | curl against the live site | **Pending**: the command-safety check returned "no verdict" on every try this session, so nothing ran |
| Performance (Lighthouse or PageSpeed) | — | **Not measured**: no scores are claimed anywhere in this report |
| Crawler names against official documentation | My knowledge of vendor docs as of mid-2026 | **Re-check live before changing robots** |
| Search Console, Bing Webmaster, Vercel dashboards | — | No access. Nothing here is based on them. |

---

## A. SEO audit summary

**Already working well (keep):**
- Every page has a unique title, meta description and self-referencing canonical, through `pageMetadata()` (96 routes). The homepage uses an absolute title, so the name doesn't repeat.
- Open Graph and Twitter cards include a generated 1200×630 OG image. Articles use `og:type=article` with dates and author.
- The sitemap is generated from data (102 URLs). robots.ts points to it. Merged and renamed URLs use permanent (308) redirects.
- The JSON-LD entity graph shares one Person `@id` and one WebSite `@id` across pages: Person, WebSite, Service, FAQPage, CollectionPage/ItemList, Article plus BreadcrumbList, and case-study WebPage.
- Images use `next/image` with Cloudinary, set `sizes`, mark hero images as `priority`, and include descriptive alt text.
- Only 11 client components. Content is server-rendered, so crawlers and AI fetchers get full HTML without running JavaScript.
- The contact form has proper labels, a fieldset/legend, autocomplete attributes and an `aria-hidden` honeypot.
- Google and Bing verification tags are in the root layout (untouched).

**Issues found:**

| # | Issue | Where | Severity |
|---|---|---|---|
| 1 | No security headers set by the app (no `headers()`, no `vercel.json`, no middleware). Vercel adds HSTS by default, but X-Content-Type-Options, Referrer-Policy, frame protection and Permissions-Policy depend on the app. **Confirm live.** | `next.config.ts` | High |
| 2 | The /work meta description still says "each clearly labelled…", but the labels were removed from the page | `src/app/work/page.tsx:18` | High (accuracy) |
| 3 | No BreadcrumbList on /services, the two service pages, /about, /contact, /work or case studies. Only articles have it. | schema | Medium |
| 4 | The homepage breadcrumb has one item (no value). `speakable` is a beta feature limited to news publishers, so it does nothing here. | `HomePageSchema.tsx` | Low |
| 5 | No `ProfilePage` schema on /about. That page is the strongest signal of who you are for Google and AI systems. | `/about` | Medium |
| 6 | Articles have no visible author box linking to /about (the Article schema already names the author) | `ArticleLayout.tsx` | Medium (E-E-A-T) |
| 7 | `areaServed` lists four Surat neighbourhoods (Varachha, Sarthana, Katargam, Adajan) that you haven't confirmed as targets. The page text doesn't mention them. | `ServiceSchema.tsx:32-35` | Low (accuracy) |
| 8 | Root layout sets `alternates.canonical: "/"`. Every page overrides it today, but a new page that forgets to set a canonical would canonicalise to the homepage. | `layout.tsx:91` | Low (safety net) |
| 9 | Next.js 16.4.1 has a published security advisory (the build warns about it) | `package.json` | High (security, not SEO) |
| 10 | 29 existing ESLint errors in blog files | blog | Low |
| 11 | About 40 off-topic articles (fintech, tech news, AI security, SaaS) dilute topical focus. They're de-emphasised but still indexed. | blog | Medium |
| 12 | Same-intent pairs still compete: two Google Ads budget posts, two local SEO guides, two tracking posts, two cost posts, two landing-page posts | blog | Medium |
| 13 | The domain is `*.vercel.app`: weaker brand trust, and the address can't move with you | hosting | Long-term |

## B. Existing vs improved

| Area | Now | After the proposed stages |
|---|---|---|
| Security headers | Vercel defaults only (to confirm) | Standard headers set in `next.config.ts`. A CSP starts as report-only. |
| Breadcrumbs | Articles only | Every page deeper than the homepage |
| About entity | Person in the site graph | ProfilePage → Person, linked from every article author box |
| Work meta | Mentions labels that no longer exist | Matches the page copy |
| Crawler rules | 17 identical groups, one unverified name | Groups match your chosen policy, with verified names only |
| Blog focus | Off-topic posts listed after core topics | Each post audited: keep, update, noindex or merge (one by one, with your approval) |

## C. Technical SEO report

- **Rendering:** server-rendered HTML with Cache Components and partial prefetching. Good for crawlers.
- **Indexability:** 404 page sets `noindex`. Pages are in the sitemap. `/api/` is disallowed in robots.ts, and the app has no `/api` routes. The contact form posts to Web3Forms.
- **Exposure:** only intended public environment variables reach the browser (`NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY` is public by design, plus site URL and Cloudinary cloud name). robots.txt is not used to hide anything private, and nothing private exists to hide.
- **Redirects:** three permanent redirects, all to live pages. No chains.
- **Pending live checks:** HTTP→HTTPS, `/about/` trailing-slash handling, `/About` case, 404 status code, response headers, `/.env` and `/.git/config` returning 404, and bot user agents not getting blocked by Vercel's firewall.

## D. AEO report (answer engines and featured answers)

- **Strong:** FAQ sections with FAQPage schema on the home, about, services, both service pages, work and contact pages. Answers are short, direct and factual. Articles use question-style headings, a table of contents and checklists.
- **Gaps:** no author box (item 6), no breadcrumbs on core pages (item 3). Some articles open with context instead of a direct one- or two-sentence answer.
- **Recommendation:** add a 40–60 word direct-answer paragraph under the H1 of each core-topic article. Do this gradually, starting with the articles Search Console shows impressions for.

## E. GEO report (AI search and assistants)

- **Strong:** a consistent entity (name, role, city, services, languages) across visible text and schema. Honest, verifiable project descriptions. Crawlable HTML. AI crawlers are allowed.
- **Gaps:**
  - Little off-site corroboration so far (directories, LinkedIn, and a GitHub profile linking back). You've decided against a Google Business Profile. AI systems weigh third-party mentions heavily.
  - No `llms.txt`. It's optional and not a ranking or citation guarantee: no major engine has committed to using it. Adding one costs little, but it's low priority.
- **Not promised:** no change here can guarantee that ChatGPT, Claude, Perplexity, Gemini or Copilot will recommend or cite the site.

## F. Crawler table

Every group in robots.ts has the same rules (`Allow: /`, `Disallow: /api/`). A crawler that matches a named group ignores `*`, but since all groups are identical, the effect today is simply "everyone allowed".

| User agent in robots.ts | Owner | Purpose | Name verified? |
|---|---|---|---|
| Googlebot | Google | Search, and AI Overviews and AI Mode | Yes |
| Google-Extended | Google | Control token (not a crawler): Gemini training and grounding. Doesn't affect Search. | Yes |
| bingbot | Microsoft | Bing search, which also feeds Copilot | Yes |
| OAI-SearchBot | OpenAI | ChatGPT search results | Yes |
| GPTBot | OpenAI | Model training | Yes |
| ChatGPT-User | OpenAI | Fetches made when a user asks | Yes |
| ClaudeBot | Anthropic | Model training | Yes |
| Claude-SearchBot | Anthropic | Search quality for Claude | Yes |
| Claude-User | Anthropic | Fetches made when a user asks | Yes |
| PerplexityBot | Perplexity | Search index | Yes |
| Applebot | Apple | Siri and Spotlight search | Yes |
| Applebot-Extended | Apple | Control token: Apple AI training | Yes |
| meta-externalagent | Meta | AI training and indexing | Yes |
| Amazonbot | Amazon | Alexa and AI | Yes |
| CCBot | Common Crawl | Open dataset, used by many AI labs for training | Yes |
| MistralAI-Training | Mistral | Training datasets | **Yes**: documented by Mistral. My earlier "invalid" note was wrong. |
| *(missing)* MistralAI-Index | Mistral | Search indexing ("not used for generative AI training") | Yes |
| *(missing)* MistralAI-User | Mistral | User actions ("not used for crawling the web in any automatic fashion") | Yes |
| *(missing)* Perplexity-User | Perplexity | User fetches. Perplexity says it "generally ignores robots.txt rules". | Yes |
| *(missing)* Meta-WebIndexer | Meta | AI search (citing and linking content in Meta AI) | Yes |
| *(missing)* Meta-ExternalFetcher | Meta | User fetches ("may bypass robots.txt") | Yes |
| *(missing)* Amzn-SearchBot | Amazon | Search ("does not crawl content for generative AI model training") | Yes |
| *(missing)* Amzn-User | Amazon | User fetches | Yes |

**Verified on 7 December 2026 against each vendor's official page:**
- developers.openai.com/api/docs/bots
- support.claude.com (Anthropic crawler article)
- docs.perplexity.ai/guides/bots
- developers.google.com (common crawlers and Google-Extended)
- support.apple.com/en-us/119829
- developers.facebook.com (web crawlers)
- docs.mistral.ai/robots
- developer.amazon.com/amazonbot
- commoncrawl.org/ccbot

**What the docs say:**
- **Control tokens, not crawlers:**
  - Google-Extended: doesn't affect Search inclusion or ranking. AI Overviews and AI Mode are controlled separately in Search Console.
  - Applebot-Extended: "does not crawl webpages".
- **Mixed purpose:**
  - Amazonbot "may be used to train Amazon AI models", and Amzn-SearchBot is Amazon's separate search crawler.
  - Meta-ExternalAgent covers training "or indexing content directly", and Meta-WebIndexer is Meta's separate AI-search crawler.
  - Applebot feeds search and may help train Apple's models. Training is opted out through Applebot-Extended, without blocking Applebot.

**Your stated preference** is to allow search and user-requested fetching, and disallow training where the provider separates the two. Applied to the verified tokens, that gives this **Stage 2 proposal (not applied)**:

| Allow (search and user fetches) | Disallow (training) |
|---|---|
| Googlebot, bingbot, OAI-SearchBot, ChatGPT-User, Claude-SearchBot, Claude-User, PerplexityBot, Perplexity-User, Applebot, Meta-WebIndexer, Meta-ExternalFetcher, Amzn-SearchBot, Amzn-User, MistralAI-Index, MistralAI-User, `*` | GPTBot, ClaudeBot, Google-Extended, Applebot-Extended, Meta-ExternalAgent, Amazonbot, MistralAI-Training, CCBot |

Disallowing Amazonbot and Meta-ExternalAgent also stops whatever non-training indexing they do. Amazon and Meta offer separate search crawlers (Amzn-SearchBot and Meta-WebIndexer), which stay allowed.

### Stage 2: implemented (approved 7 December 2026)

`src/app/robots.ts` now outputs 3 groups:
1. **Allowed:** the 15 search and user tokens above, with `Allow: /` and `Disallow: /api/`
2. **Blocked:** the 8 training tokens, with `Disallow: /`
3. **Everyone else (`*`):** `Allow: /` and `Disallow: /api/`

The sitemap line is unchanged.

**Validated on a local production build:**
- I parsed the generated robots.txt with an RFC 9309 matcher (exact token match, case-insensitive; longest matching rule wins).
- All 24 tokens resolve to their own group with the intended result.
- An unknown bot falls back to `*` and is allowed.
- `/api/` is blocked for everyone.

**Expected effects:**
- Google Search, Bing, ChatGPT search, Claude search, Perplexity, Apple, Meta AI search, Amazon search and Mistral search can all still crawl and cite the site.
- Future model-training crawls by OpenAI, Anthropic, Google (Gemini), Apple, Meta, Amazon, Mistral and Common Crawl are asked not to use the site.
- Content they've already collected isn't affected.
- robots.txt is a request, not enforcement. Some user-initiated fetchers say they may ignore it.

**Deployed and checked live (commit `1264c47`):** the same check run against https://utsavkalathiya-freelance.vercel.app/robots.txt shows 3 groups, all 24 tokens correct, 0 failures, and the sitemap line present. Pages still return 200 to every user agent tested, which is expected: robots.txt asks crawlers not to fetch, it doesn't block requests.

## G. Keyword mapping (no search volumes claimed)

| Page | Primary intent | Supporting phrases |
|---|---|---|
| `/` | freelance web developer Surat | hire web developer Surat, web developer for small business India |
| `/services/web-development` | website development Surat | React.js developer, MERN developer, business website, landing page |
| `/services/digital-marketing` | Google Ads / Meta Ads management Surat | local SEO, Google Business Profile |
| `/services` | web development and digital marketing services | combined website + ads |
| `/about` | Utsav Kalathiya web developer (brand) | MERN developer Surat, freelance full-stack developer India |
| `/work` | web developer portfolio Surat | React projects, SaaS, business websites |
| `/contact` | hire freelance web developer | website quote, enquiry |
| `/blog/*` (core) | informational: cost, Google Ads budget, local SEO, website not getting leads | each post links to the relevant service page |

## H. Structured data report

| Page | Types present | Proposed |
|---|---|---|
| All pages | Person, WebSite | Keep. Link Person to ProfilePage on /about. |
| `/` | WebPage (+speakable), 1-item BreadcrumbList, FAQPage | Remove speakable and the 1-item breadcrumb |
| Service pages | Service, FAQPage | Add BreadcrumbList. Trim `areaServed` to Surat, Gujarat, India (+ worldwide) unless you confirm the neighbourhoods. |
| `/services`, `/contact` | FAQPage | Add BreadcrumbList |
| `/about` | FAQPage | Add ProfilePage and BreadcrumbList |
| `/work` | CollectionPage, ItemList, FAQPage | Add BreadcrumbList |
| `/work/[slug]` | WebPage | Add BreadcrumbList |
| `/blog/*` | Article, BreadcrumbList | Keep. Add a visible author box to match. |

No Review, AggregateRating or LocalBusiness markup is proposed: there are no real reviews and no business premises.

## I. Files that would change (by stage)

- **Stage 1:**
  - `next.config.ts` (headers)
  - `src/app/work/page.tsx` (meta)
  - `src/components/schema/HomePageSchema.tsx`
  - `src/components/schema/ServiceSchema.tsx`
  - new `src/components/schema/BreadcrumbSchema.tsx` and its use on 6 core routes and case studies
  - `src/app/about/page.tsx` (ProfilePage)
  - `src/components/blog/ArticleLayout.tsx` (author box)
  - `src/app/layout.tsx` (remove the root canonical)
- **Stage 2:** `src/app/robots.ts` only
- **Stage 3:** individual blog files and `src/data/blog.ts`, plus `next.config.ts` redirects (one by one, each merge approved)
- **Stage 4:** `package.json` (Next.js upgrade), lint fixes

## J. Manual tasks (only you can do these)

1. Search Console: submit the sitemap again after each stage. Use URL Inspection on changed pages. Watch Pages → "Not indexed" reasons.
2. Bing Webmaster Tools: submit the sitemap and use IndexNow or URL submission.
3. ~~Google Business Profile~~: you've decided not to create one, so it's removed from the roadmap.
4. Make LinkedIn, GitHub and directory profiles (Clutch, GoodFirms, Upwork or Fiverr if you use them) consistent, using the same name, role and site link.
5. Ask real clients (Jio Store Ved Road, Devam Event Studio) for an honest Google review or a LinkedIn recommendation. Never write them yourself.
6. Decide on a custom domain. When you've bought one, I'll move the canonical and redirects.
7. Run PageSpeed Insights on `/`, `/work` and one article, and share the numbers. I'll fix whatever they show.

## K. Priority roadmap

| Priority | Item | Benefit | Effort |
|---|---|---|---|
| Critical | Fix the /work meta description (accuracy) | Avoids a misleading snippet | 5 min |
| Critical | Security headers (after the live check) | Safer site, trust signals | 30 min |
| High | Upgrade Next.js to clear the advisory | Security, and the build exits cleanly | 1–2 h with testing |
| High | Breadcrumbs, ProfilePage and author box | Clearer entity and page hierarchy for Google and AI | 1–2 h |
| High | Crawler policy you choose, with verified names only | Correct, intentional AI access | 15 min |
| Medium | Merge or differentiate the same-intent blog pairs | Stops pages competing with each other | 1–2 h per pair |
| Medium | Audit the 40 off-topic articles one by one | Sharper topical focus | Several sessions |
| Medium | Direct-answer intros on core articles | Better chance of featured answers and AI quotes | 15 min per article |
| Long-term | Custom domain, directory and profile listings, genuine reviews or recommendations | The biggest trust and AI-visibility gains | Ongoing (you) |
| Long-term | Optional `llms.txt` | Small, uncertain benefit | 15 min |
