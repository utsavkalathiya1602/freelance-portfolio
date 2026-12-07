# SEO Preservation Report

Prepared 7 December 2026 (Phase 2). The audit is based on the code on `main` at commit `8be7d37` and the live site at https://utsavkalathiya-freelance.vercel.app/. **No files have been changed.**

Everything listed here already works. Any change made later has to keep it working, or come with a written reason.

---

## 1. Stack and build

| Item | Value |
|---|---|
| Framework | Next.js **16.4.1** (App Router, `cacheComponents: true`, `partialPrefetching: true`), React 19.3, TypeScript 5 |
| Styling | Tailwind CSS v4 (`src/app/globals.css` tokens), self-hosted fonts: Bricolage Grotesque (headings) and Geist (body) |
| Icons | lucide-react |
| Images | Cloudinary through a custom `next/image` loader (`src/lib/cloudinary-loader.ts`), with local fallback in `public/images/projects` |
| Analytics | `@vercel/analytics` |
| Contact form | Web3Forms (`NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY`), falls back to `mailto:` |
| Hosting | Vercel. Pages are prerendered (`X-Nextjs-Prerender: 1`), so all content is in the server HTML. |
| Scripts | `dev`, `build`, `lint`, `typecheck` (`next typegen && tsc --noEmit`), plus image and reading-time scripts |
| Baseline lint | **Fails before any change: 29 errors and 4 warnings**, all in existing blog article files (unescaped `"` characters, a JSX comment). See §12. |

## 2. Routes (all live)

| Route | Source | In sitemap |
|---|---|---|
| `/` | `src/app/page.tsx` | ✅ 1.0 |
| `/services` | `src/app/services/page.tsx` | ✅ 0.9 |
| `/services/web-development` | `src/app/services/web-development/page.tsx` | ✅ 0.9 |
| `/services/digital-marketing` | `src/app/services/digital-marketing/page.tsx` | ✅ 0.9 |
| `/work` | `src/app/work/page.tsx` | ✅ 0.8 |
| `/work/[slug]` (7 pages) | `src/app/work/[slug]/page.tsx` + `src/data/projects.ts`, `src/data/clients.ts` | ✅ 0.6 |
| `/blog` | `src/app/blog/page.tsx` | ✅ 0.8 |
| `/blog/<slug>` (92 pages) | one folder per article + `src/data/blog.ts` | ✅ 0.7 with `lastModified` |
| `/about` | `src/app/about/page.tsx` | ✅ 0.7 |
| `/contact` | `src/app/contact/page.tsx` | ✅ 0.8 |
| `/robots.txt`, `/sitemap.xml`, `/manifest.webmanifest`, `/opengraph-image`, `/apple-icon`, `/icon.svg` | metadata routes | — |
| `/services/google-ads` | 301 redirect to `/services/digital-marketing` (`next.config.ts`) | — |

The live sitemap has **104 URLs**: 8 core pages, 7 work pages and 89 blog URLs, as the live server reported them on 5 December. `src/data/blog.ts` now has 92 entries, so the deployed build may be a few posts behind `main`, or a few entries may not match the regex count. Check this after the next deploy.

**Work slugs:** `clinicqueue`, `aarshdeep-dental-clinic`, `hotel-bhabha`, `devam-event-studio`, `easy-rentals`, `jio-store-ved-road`, `devam-event-studio-meta-ads`.

**Books:** there is no `/books` route, no Books link and no book content anywhere in the codebase. Nothing needs reporting.

## 3. Titles and meta descriptions

Title template (`src/app/layout.tsx`): `%s | Utsav Kalathiya`. The home page bypasses the template with `overrideTitle`.

| Page | `<title>` (rendered) | Meta description |
|---|---|---|
| `/` | Freelance Web Developer in Surat \| Utsav Kalathiya | Freelance web developer and digital marketer in Surat. Business websites, landing pages and web apps, plus Google Ads, Meta Ads and SEO for local businesses. |
| `/services` | Web Development & Digital Marketing Services \| Utsav Kalathiya | Website development and digital marketing in Surat: business websites, landing pages and web apps, plus Google Ads, Meta Ads and SEO for small businesses. |
| `/services/web-development` | Website Development in Surat — React.js & MERN \| Utsav Kalathiya | Business websites, landing pages and custom web apps built with React.js and Node.js by a freelance web developer in Surat. Fast, mobile-friendly, easy to use. |
| `/services/digital-marketing` | Google Ads, Meta Ads & SEO in Surat \| Utsav Kalathiya | Google Ads, Meta Ads (Facebook & Instagram) and local SEO with Google Business Profile for small businesses in Surat, by a freelance digital marketer. |
| `/work` | Portfolio — Websites & Marketing Work \| Utsav Kalathiya | Live websites for a dental clinic, a hotel and an event studio, team work on the ClinicQueue SaaS, and Google Ads for a store in Surat. Real projects only. |
| `/work/[slug]` | `<Project> — Website/Product/Google Ads/Meta Ads Case Study` | the project's `summary` |
| `/about` | About — Freelance Web Developer in Surat \| Utsav Kalathiya | Utsav Kalathiya is a freelance web developer and digital marketer in Surat, India, building websites with React.js and Node.js and running Google Ads, Meta Ads and SEO. |
| `/contact` | Contact — Hire a Web Developer in Surat \| Utsav Kalathiya | Contact Utsav Kalathiya, freelance web developer and digital marketer in Surat, about a website, web app, Google Ads, Meta Ads or SEO. Quick, honest replies. |
| `/blog/<slug>` | article `title` from `src/data/blog.ts` | article `description` |

The `/blog` index title isn't listed above. Read it from `src/app/blog/page.tsx` before changing anything there.

## 4. Canonicals, robots and indexing

- **Canonical:** `pageMetadata()` (`src/lib/metadata.ts`) sets `alternates.canonical = path`. It resolves against `metadataBase = siteConfig.url`. Live check: `/` gives `https://utsavkalathiya-freelance.vercel.app` and blog posts give their own absolute URL. ✅
- **Domain source of truth:** `siteConfig.url = process.env.NEXT_PUBLIC_SITE_URL ?? "https://utsavkalathiya-freelance.vercel.app"`. **Do not change it** until a custom domain is confirmed.
- **robots meta:** none is set anywhere, so every page defaults to index, follow. ✅
- **robots.txt** (`src/app/robots.ts`): 17 named user agents (OAI-SearchBot, GPTBot, ChatGPT-User, ClaudeBot, Claude-SearchBot, Claude-User, PerplexityBot, Googlebot, Google-Extended, bingbot, Applebot, Applebot-Extended, meta-externalagent, Amazonbot, CCBot, MistralAI-Training) plus `*`. All have `Allow: /` and `Disallow: /api/`, and the file points to the sitemap. Rendering assets (`/_next/`) are not blocked. ✅
  - The named groups give the same result as the `*` group alone, so they are redundant. They are harmless. **Keep as is** unless you decide on a crawler policy (see the GEO section of `content-improvement-plan.md`).
- **Verification:** Google `JIu2MpvRxAiRdu1E1krA7hfVBSFJRRr6pPt4G5mwwVc` (layout metadata) and Bing `msvalidate.01` + `public/BingSiteAuth.xml`. **Must not be removed.**

## 5. Open Graph and Twitter

- Root layout: `og:type=website`, `locale=en_IN`, site name, a 1200×630 `/opengraph-image` (generated by `src/app/opengraph-image.tsx`), and a `summary_large_image` Twitter card.
- `pageMetadata()` repeats OG and Twitter on every page. Articles get `og:type=article` with `publishedTime`, `modifiedTime`, `authors` (pointing to `/about`) and `section`.
- Every page uses the same OG image. Per-page images would be an optional improvement; there is no defect.

## 6. Structured data (JSON-LD)

| Component | Where | Types | Notes |
|---|---|---|---|
| `SiteSchema` | root layout (every page) | `Person` (`/#person`), `WebSite` (`/#website`) | Person: name, jobTitle, Surat address (locality, region and country only), email, phone, sameAs LinkedIn and GitHub, `knowsAbout` with 22 items, `makesOffer` with 2 Services. WebSite: name, alternateName, author and publisher refer to the Person. |
| `HomePageSchema` | `/` | `WebPage`, `BreadcrumbList` (1 item) | Includes `speakable` (h1, h2) and a `keywords` string |
| `ServiceSchema` | both service pages | `Service` | Provider refers to the Person. `areaServed` lists Surat, 4 Surat neighbourhoods and India. Uses `availableLanguage`, which is **not a valid `Service` property** (see the plan). |
| `FAQSchema` | pages with `FAQSection` and blog FAQs | `FAQPage` | |
| `WorkPageSchema` | `/work` | `CollectionPage` + `ItemList` | |
| `CaseStudySchema` | `/work/[slug]` | `WebPage` | |
| `ArticleSchema` | each blog post | `Article` + `BreadcrumbList` (Home › Blog › Article) | Author and publisher refer to the Person. Image is the shared OG image. |

There is one consistent entity graph: every schema refers to the Person and WebSite through `src/lib/schema-ids.ts`. **Keep this pattern.** There are no fake ratings, reviews or LocalBusiness claims. ✅

## 7. Navigation, footer and internal links

- **Header nav** (`siteConfig.nav`): Home, Services, Work, Blog, About, Contact. Mobile nav uses the same list.
- **Footer:** brand link, nav links, email, phone, WhatsApp, LinkedIn and GitHub.
- **Floating WhatsApp button** on every page, with a page-specific pre-filled message (`src/lib/whatsapp.ts`).
- **Home page:** hero service cards link to both service pages, and there are links to `/services`, featured work, `/work`, `/about` and `/contact`, plus a CTA band.
- **Service pages:** both link to each other through `ServiceHero` `current`, to related work, to FAQs and to contact.
- **Blog articles** (`ArticleLayout`): 3 related posts (the newest in the same tag) and a contact CTA. **35 of 92** articles link to a service page in the body. **2** link to `/contact` in the body. **83** link to at least one other article.
- **Posts with no contextual inbound link from another article (20):** they are reachable only from `/blog` and the sitemap. They are `ai-agents-business-automation-limits`, `ai-bots-website-traffic-management`, `ai-coding-agents-vs-traditional-ide`, `ai-credit-scoring-explained`, `ai-developer-updates-october-2026`, `ai-security-updates-october-2026`, `ai-software-testing-qa-agents`, `ecommerce-platform-updates-october-2026`, `free-developer-tools-2026`, `google-ads-budget-india-2026`, `how-to-use-ai-to-build-website`, `international-ecommerce-checkout-guide`, `meta-ads-guide-local-business`, `open-source-ai-tools-october-2026`, `photography-studio-website`, `should-small-business-sell-online-india`, `tech-news-october-2026`, `web-development-updates-october-2026`, `website-ai-search-engine-visibility` and `whatsapp-business-for-small-business`. None of them is a true orphan.

## 8. Current keyword targeting (as found)

- The root layout `keywords` meta has about 50 phrases. Google ignores this tag, so it neither helps nor hurts, but it shows the intended targets: freelance web developer in Surat and India, MERN and React, small business websites, Google Ads, Meta Ads, SEO and local SEO.
- Every important title and description is built around **"Surat"**. International intent ("freelance web developer India", "hire React/Next.js developer") is barely covered on the money pages.
- **Overlaps already present:**
  - Home, `/about` and `/contact` titles all use "Web Developer in Surat".
  - The `/services/web-development` FAQ "How much does a business website cost in Surat?" competes with the blog posts `business-website-cost-surat` and `website-development-cost-india-2026`.

## 9. Existing SEO and content features to preserve

- `pageMetadata()` helper, the title template and `overrideTitle`
- `SiteSchema` entity graph and stable `@id`s
- `sitemap.ts` built from data (no phantom routes), with `lastModified` for posts
- `robots.ts` rules and sitemap reference
- Search Console and Bing verification
- The `/services/google-ads` 301 redirect
- Breadcrumb UI on service and article pages, and `ArticleToC`, `ArticleFAQ`, `ArticleChecklist` and `ArticleWidgets` on articles
- Honest-claims content: the "What no one can guarantee" list, `resultsNote` on client work, `team: true` with `contributions` on ClinicQueue, and the notes about ad spend and account ownership
- Page-specific WhatsApp messages, the contact form with honeypot and mailto fallback
- Existing URLs: **all 104 must keep resolving**, so no slug changes
- The design system: colour tokens (ivory, ink, lime, lavender, peach, stone), fonts, `Section`/`SectionHeading`/`Button`/`ProcessSteps`/`OfferingGrid`/`FAQSection`/`ContactCTA` components, and the layout and responsive patterns

## 10. Accessibility and HTML notes (as found)

- Each section uses `aria-labelledby` with a matching heading `id`. Each page has one `h1`. Decorative icons use `aria-hidden`.
- Project screenshots have descriptive `alt` text (`src/data/projects.ts`).
- `html lang="en-IN"`, viewport and theme colour are set.
- The hero service cards use `h2` before the first content section's `h2`. That's acceptable, but worth knowing if the hero changes.

## 11. Search Console context (from the screenshot you shared)

16-month view, data since about 18 October 2026: **27 clicks, 1.47K impressions, 1.8% CTR, average position 38.5**. Most clicks came on 20–27 October with very few impressions, which suggests searches for your own name. Since then there have been almost no clicks from people who didn't already know you, even though impressions are growing. I don't have query, page or indexing data, so the plans below can't use it yet.

## 12. Baseline checks (before any change)

- `npm run lint`: **fails, 29 errors and 4 warnings**, all in existing blog article files (for example `src/app/blog/upi-merchant-charges-explained/page.tsx` has unescaped quotes). This was already failing before I changed anything.
- `npm run typecheck`: **passes** (route types generated, `tsc --noEmit` reports no errors).
- `npm run build`: every route compiled and prerendered, then the command **exited with code 1** because Next.js reported that version 16.4.1 has a known security advisory and recommended an upgrade. This isn't a code error. Upgrading Next.js is a separate decision and isn't part of this content work.
