# Stage 1: Implementation Results

7 December 2026. Stage 1 is implemented exactly as proposed in `stage-1-proposed-changes.md`. It's validated on a local production build and **not yet committed or deployed**.

Every result below is labelled ✅ **Tested** (I ran it and saw the result) or ⚠️ **Not verified** (an assumption, or not checked).

## Files changed (15)

| File | Change |
|---|---|
| `src/components/schema/BreadcrumbSchema.tsx` | **New**: reusable BreadcrumbList |
| `src/components/schema/ProfilePageSchema.tsx` | **New**: ProfilePage → Person (same `@id` as the site-wide Person) |
| `src/app/services/page.tsx` | Breadcrumb: Home › Services |
| `src/app/services/web-development/page.tsx` | Breadcrumb: Home › Services › Website Development |
| `src/app/services/digital-marketing/page.tsx` | Breadcrumb: Home › Services › Digital Marketing |
| `src/app/about/page.tsx` | ProfilePage schema, plus breadcrumb Home › About |
| `src/app/contact/page.tsx` | Breadcrumb: Home › Contact |
| `src/app/work/page.tsx` | Breadcrumb: Home › Work. Accurate meta description. |
| `src/app/work/[slug]/page.tsx` | Breadcrumb: Home › Work › {project} |
| `src/app/blog/page.tsx` | Breadcrumb: Home › Blog |
| `src/components/blog/ArticleLayout.tsx` | Visible "Written by" author box on every article, linking to /about and /contact |
| `src/components/schema/HomePageSchema.tsx` | Removed `speakable` and the 1-item breadcrumb |
| `src/components/schema/WorkPageSchema.tsx` | Accurate description ("websites, web applications and digital marketing work") |
| `src/app/layout.tsx` | Removed the root `alternates.canonical: "/"` fallback |
| `next.config.ts` | Security headers, with CSP in report-only mode |

## Validation (local production build, `next start`)

| Check | Result |
|---|---|
| `npm run typecheck` | ✅ Passes |
| ESLint on all changed files | ✅ 0 problems |
| `npm run build` | ✅ All 111 pages generated. The command then exits 1 on the Next.js security advisory, which predates this change (see the upgrade plan below). |
| JSON-LD parses on 12 tested pages | ✅ All blocks parse |
| BreadcrumbList on /services, both service pages, /about, /contact, /work, /work/clinicqueue, /work/jio-store-ved-road, /blog | ✅ Present, with correct trails and absolute URLs |
| Article breadcrumb (existing) | ✅ Unchanged: Home › Blog › title |
| ProfilePage on /about | ✅ Present, `mainEntity` → Person `#person` |
| Homepage: no `speakable`, no breadcrumb | ✅ Confirmed |
| Self-referencing canonical on every tested page | ✅ |
| 404 page canonical | ✅ **None** (it used to inherit `/`) and status 404 |
| Exactly one H1 per page | ✅ All 12 pages |
| /work meta description | ✅ "Websites, web apps and a SaaS product I've built or worked on, plus Google Ads I manage for a store in Surat. Open the live projects and try them yourself." |
| Author box | ✅ Rendered and screenshotted at mobile (375px), tablet (800px) and desktop (1366px). It uses the existing card style. |
| Security headers on responses | ✅ X-Content-Type-Options, Referrer-Policy, X-Frame-Options, Permissions-Policy and CSP-Report-Only are all present |
| CSP violations in the console (home, work, case study, contact, about, blog, article) | ✅ None reported |
| Contact form submission | ⚠️ **Not tested**: it would send a real email. The CSP allows `api.web3forms.com`, and since it's report-only, nothing can be blocked yet. |
| Vercel Analytics under the headers | ⚠️ Only verifiable after deploy. The script 404s locally, as always. |

## Live site baseline (tested before this change)

| Check | Result |
|---|---|
| `http://` → `https://` | ✅ 308 to https |
| Trailing slash `/about/` | ✅ 308 to `/about` |
| Unknown URL | ✅ 404 |
| Merged and renamed URLs | ✅ 3 × 308 to the correct pages |
| `/.env`, `/.env.local`, `/.git/config`, `/api` | ✅ All 404 |
| robots.txt | ✅ 200, 17 user-agent groups, sitemap listed |
| sitemap.xml | ✅ 200, 102 URLs |
| Key pages indexable | ✅ The 10 tested pages have no `noindex` and a self-canonical |
| Crawler access (15 bot user agents, including Googlebot, bingbot, OAI-SearchBot, GPTBot, ClaudeBot, Claude-SearchBot, PerplexityBot and CCBot) | ✅ All 200 |
| HSTS | ✅ Already sent by Vercel (`max-age=63072000; includeSubDomains; preload`), so it isn't duplicated |
| Other security headers | Missing before this change. Added now. |

⚠️ The crawler test spoofs the user-agent string only. It shows Vercel doesn't block those names, not how each real bot behaves.

## Next.js security advisory: verified, upgrade plan (not applied)

**Source:** `npm audit` (GitHub Advisory Database), run on this project.

- **Installed:** `next@16.4.1`
- **Affected range:** 16.0.0–16.4.4
- **First patched release in your current minor version:** **16.4.5** (16.4.6 is also available)
- **Latest:** 16.5.0

**Advisories affecting 16.4.1 (7, all rated moderate):**

| Advisory | Relevance to this site |
|---|---|
| GHSA-vvgp-ww4w-46vf: cache poisoning of fallback shells in Cache Components | **Relevant**: `cacheComponents: true` is on |
| GHSA-rhh4-g77r-r9qj: cross-user cache disclosure with `use cache` binary arguments | Possibly relevant (Cache Components) |
| GHSA-mfr8-8qww-v76h, GHSA-vc7v-qv4w-wrv8: cache leaks across root params | Low: no root params are used |
| GHSA-7qx7-33qx-rqx2: SVG bypass in image optimisation | Low: images use a custom Cloudinary loader, not Next's optimiser |
| GHSA-f3mh-rxg3-f5g2: HttpOnly cookie exposure on Edge routes | Low: no Edge routes and no cookies |
| GHSA-pc58-hwjq-p385: cross-client response injection when self-hosted | Low: hosted on Vercel |

**Proposed upgrade plan (awaiting approval):**
1. `npm install next@16.4.6`. This is a patch release in the same minor version, so I'd expect no API changes. I'll check its release notes and the bundled docs for deprecations first.
2. If the build's advisory check also passes, the build will exit 0 instead of 1.
3. Run typecheck, a full build, the same validation script, and a click-through of the main pages and the contact form (with your OK to send one test email).
4. Deploy, then re-run the live checks.
5. **16.5.0** (minor version) is a separate later step, after reading its upgrade notes.

### Upgrade applied: next@16.4.6 (8 December 2026, local build)

- **Changes:** `next` and `eslint-config-next` moved from 16.4.1 to 16.4.6 (pinned exactly). No source code changes.
- **Release notes 16.4.2–16.4.6:** I read all of them. They contain only bug fixes and backports, plus the 7 security fixes in 16.4.5. There are no API changes or deprecations.

| Check | Result |
|---|---|
| `npm audit --omit=dev` | ✅ No Next.js advisories left. The remaining 2 moderate warnings are `postcss-selector-parser` via `@tailwindcss/typography`, which runs at build time only. |
| `npm run typecheck` | ✅ Passes |
| `npm run build` | ✅ All 111 pages generated, and it now **exits 0**. The security-advisory failure is gone. |
| Schema, breadcrumbs, canonicals, H1s on 12 pages | ✅ Same as before the upgrade |
| Author box, /work description, security headers, robots.txt (24 tokens), sitemap, 404 page | ✅ Unchanged |
| Console on home, case study, contact and article | ✅ No errors except the Vercel Analytics script, which always 404s locally |
| ESLint on `src` | ⚠️ 29 errors and 4 warnings, all inside 12 older blog article bodies: unescaped quote marks in code examples, unused variables, and `//` text in JSX. They're unrelated to the upgrade, and they don't affect the build or the pages. I left them alone because the blog articles are frozen for now. |
| Contact form submission | ⚠️ Not tested, because it would send a real email |

`npm audit` also flags development-only packages: `cross-spawn` (critical, Windows command injection in build tooling), `minimatch`, typescript-eslint and `@tailwindcss/typography`. They don't ship to the website, but they're worth updating in the same maintenance pass.

## Deployed and checked live (commit `5b50c80`)

| Check on https://utsavkalathiya-freelance.vercel.app | Result |
|---|---|
| Vercel deployment | ✅ Success |
| Breadcrumbs, ProfilePage, homepage schema, canonicals, H1s (same 12 pages as the local check) | ✅ All match the local results |
| 404 page canonical | ✅ None |
| Author box on articles | ✅ Live |
| /work meta description | ✅ New text live |
| Security headers | ✅ All 5 present, plus Vercel's HSTS |
| CSP report-only violations on home, work, case study, contact and article | ✅ None. The console is completely empty. |
| Vercel Analytics | ✅ Script and page-view beacon both 200 (same-origin path) |
| Cloudinary images | ✅ Load and render |

**CSP enforced (8 December 2026):** the header is now `Content-Security-Policy`, with the policy unchanged.

Tested on a local production build:
- **Console:** no CSP violations on home, work, case study, about, web development service, contact and the blog with a topic filter.
- **Scripts:** the topic filter works, which shows scripts run.
- **Images:** Cloudinary images load, and none are broken.
- **Contact form:** a bare request (no form data) to `api.web3forms.com` is allowed. A request to an unlisted origin was blocked with a `connect-src` violation, which shows the policy is enforced.
- ⚠️ **Not tested:** a real contact form submission.

**Development dependencies (8 December 2026):**
- `npm audit fix` updated cross-spawn and minimatch.
- An npm `overrides` entry moves `postcss-selector-parser` to 6.1.x. It was pinned to 6.0.10 by `@tailwindcss/typography` 0.5.20, which is already the latest version.
- `npm audit` now reports **0 vulnerabilities**.
- ESLint on `src` now reports **0 problems**.

## Performance and accessibility measurements (tested)

- **Tool:** PageSpeed Insights' public API returned HTTP 429 (shared daily quota exceeded), so I ran **Lighthouse 13.7.0** locally instead. That's the engine PageSpeed Insights uses, with headless Chrome, against the **live** site after the Stage 1 deploy.
- **Mobile:** uses Lighthouse's default simulated mobile throttling. **Desktop:** uses `--preset=desktop`.
- **Caveat:** these are lab results from this machine and network. They vary between runs and aren't Google's field data (Core Web Vitals from real users, shown in Search Console).

| Page | Device | Perf | A11y | Best practices | SEO | FCP | LCP | TBT | CLS |
|---|---|---|---|---|---|---|---|---|---|
| `/` | Mobile | 76 | 96 | 100 | 100 | 3.7 s | 3.7 s | 170 ms | 0 |
| `/` | Desktop | 81 | 96 | 100 | 100 | 1.8 s | 1.8 s | 0 ms | 0.002 |
| `/work` | Mobile | 86 | 96 | 100 | 100 | 2.6 s | 2.6 s | 270 ms | 0 |
| `/work` | Desktop | 90 | 96 | 100 | 100 | 1.3 s | 1.3 s | 10 ms | 0 |
| `/services/web-development` | Mobile | 84 | 100 | 100 | 100 | 2.2 s | 2.2 s | 400 ms | 0 |
| `/services/web-development` | Desktop | 75 | 100 | 100 | 100 | 2.2 s | 2.2 s | 30 ms | 0 |
| `/blog/website-traffic-no-leads` | Mobile | 94 | 100 | 100 | 100 | 1.5 s | 1.5 s | 230 ms | 0 |
| `/blog/website-traffic-no-leads` | Desktop | 97 | 100 | 100 | 100 | 0.5 s | 0.5 s | 20 ms | 0 |

**What the numbers show:**
- **SEO 100 and Best Practices 100** on every page. **CLS is effectively 0** everywhere, so layouts don't jump.
- **The main performance limit is server response time** (~700–800 ms, flagged on every page). I measured time to first byte separately: **0.79–0.98 s even on Vercel cache HITs**. That points to network latency between this machine and Vercel's edge, not slow page generation.
  - It can't be fixed in code. Real-user data in Search Console → Core Web Vitals is the reliable measure.
  - The desktop scores for `/services/web-development` (75) and `/` (81) are dominated by this, which is why desktop can score below mobile on one run.
- **Accessibility 96 on `/` and `/work`:** one issue, `color-contrast`.
  - Small labels styled `text-ink/60` on the coloured cards (lime, lavender, pink) reach contrast ratios of 4.08–4.4, against the WCAG AA requirement of 4.5.
  - **Proposed fix (not applied, it changes the design slightly):** use `text-ink/70` for those labels. That would pass with a barely visible difference.
- **No PageSpeed Insights field data** was retrieved because of the quota error. Retry it from https://pagespeed.web.dev, or check Search Console → Core Web Vitals.
