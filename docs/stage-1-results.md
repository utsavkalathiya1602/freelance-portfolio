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

`npm audit` also flags development-only packages: `cross-spawn` (critical, Windows command injection in build tooling), `minimatch`, typescript-eslint and `@tailwindcss/typography`. They don't ship to the website, but they're worth updating in the same maintenance pass.

## PageSpeed Insights

See the section below (added once the measurement finishes).
