# Stage 1: Exact Proposed Changes (for review, not applied yet)

7 December 2026. Nothing below is in the code yet. After you approve, I'll apply exactly this, run a production build and validate it.

**What stays the same:**
- Design: the only visible addition is the author box at the end of each article. It reuses the existing card style.
- Content, URLs and existing schema, apart from the items listed here.
- Analytics, the contact form, and the Google and Bing verification tags.

**Files:** 2 new, 13 edited.

| # | File | Change |
|---|---|---|
| 1 | `src/app/work/page.tsx` | Accurate meta description |
| 2 | `src/components/schema/WorkPageSchema.tsx` | Accurate schema description and comment |
| 3 | `src/components/schema/BreadcrumbSchema.tsx` (**new**) | Reusable BreadcrumbList |
| 4–11 | `services/page.tsx`, `services/web-development/page.tsx`, `services/digital-marketing/page.tsx`, `about/page.tsx`, `contact/page.tsx`, `work/page.tsx`, `work/[slug]/page.tsx`, `blog/page.tsx` | Add `<BreadcrumbSchema>` |
| 12 | `src/components/schema/ProfilePageSchema.tsx` (**new**), used in `about/page.tsx` | ProfilePage → Person |
| 13 | `src/components/blog/ArticleLayout.tsx` | Visible author box |
| 14 | `src/components/schema/HomePageSchema.tsx` | Remove speakable and the 1-item breadcrumb |
| 15 | `src/app/layout.tsx` | Remove the root `alternates.canonical` |
| 16 | `next.config.ts` | Security headers |

---

## 1. Work page meta description

`src/app/work/page.tsx`
```diff
 const description =
-  "Web projects and ad campaigns, each clearly labelled: the ClinicQueue team product, a family business website, a personal web app, demo sites, and Google Ads for a store in Surat.";
+  "Websites, web apps and a SaaS product I've built or worked on, plus Google Ads I manage for a store in Surat. Open the live projects and try them yourself.";
```
This is 153 characters and matches the current page copy. The labels were removed from the page, so the description no longer mentions them.

## 2. Work page schema description

`src/components/schema/WorkPageSchema.tsx`
```diff
- * Uses CollectionPage + ItemList so Google understands this page as a
- * curated list of real completed projects — not a generated or generic page.
+ * Uses CollectionPage + ItemList so Google understands this page as a
+ * curated list of website projects and digital marketing work.
 ...
     description:
-      "Portfolio of real websites and digital marketing campaigns by Utsav Kalathiya, freelance web developer and digital marketer in Surat, Gujarat, India.",
+      "Websites, web applications and digital marketing work by Utsav Kalathiya, freelance web developer and digital marketer in Surat, Gujarat, India.",
```
Why: "real websites… campaigns" overstated the two demo sites and the past Meta Ads work.

## 3. New `src/components/schema/BreadcrumbSchema.tsx`

```tsx
import { siteConfig } from "@/config/site";

type Crumb = { name: string; path: string };

/**
 * JSON-LD BreadcrumbList. "Home" is added automatically as the first item.
 * Paths are root-relative (e.g. "/services/web-development").
 */
export function BreadcrumbSchema({ items }: { items: Crumb[] }) {
  const trail = [{ name: "Home", path: "/" }, ...items];
  const current = items[items.length - 1]?.path ?? "/";

  const schema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "@id": `${siteConfig.url}${current === "/" ? "" : current}/#breadcrumb`,
    itemListElement: trail.map((crumb, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: crumb.name,
      item: crumb.path === "/" ? `${siteConfig.url}/` : `${siteConfig.url}${crumb.path}`,
    })),
  };

  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />;
}
```

## 4–11. Breadcrumbs per page

Each page gets one import and one element at the top of its returned JSX:

| Page | Element added |
|---|---|
| `/services` | `<BreadcrumbSchema items={[{ name: "Services", path: "/services" }]} />` |
| `/services/web-development` | `items={[{ name: "Services", path: "/services" }, { name: "Website Development", path: "/services/web-development" }]}` |
| `/services/digital-marketing` | `items={[{ name: "Services", path: "/services" }, { name: "Digital Marketing", path: "/services/digital-marketing" }]}` |
| `/about` | `items={[{ name: "About", path: "/about" }]}` |
| `/contact` | `items={[{ name: "Contact", path: "/contact" }]}` |
| `/work` | `items={[{ name: "Work", path: "/work" }]}` |
| `/work/[slug]` | `items={[{ name: "Work", path: "/work" }, { name: item.title, path: \`/work/${item.slug}\` }]}` |
| `/blog` | `items={[{ name: "Blog", path: "/blog" }]}` |

Articles already have a BreadcrumbList (unchanged). The names match the navbar labels.

**Note:** these pages don't show a visible breadcrumb trail. Adding one would change the design, so I've left it out. Google accepts breadcrumb markup that reflects the site's real hierarchy without a visible trail. If you want visible breadcrumbs too, say so as a separate change.

## 12. ProfilePage on /about

New `src/components/schema/ProfilePageSchema.tsx`:
```tsx
import { siteConfig } from "@/config/site";
import { personId, websiteRef } from "@/lib/schema-ids";

/** JSON-LD ProfilePage for /about: the page whose main subject is Utsav Kalathiya. */
export function ProfilePageSchema({ description }: { description: string }) {
  const url = `${siteConfig.url}/about`;
  const schema = {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    "@id": `${url}/#webpage`,
    url,
    name: `About ${siteConfig.name}`,
    description,
    inLanguage: "en-IN",
    isPartOf: websiteRef,
    // Same @id as the Person in SiteSchema, so both describe one entity.
    mainEntity: { "@type": "Person", "@id": personId, name: siteConfig.name, url: siteConfig.url },
  };

  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />;
}
```
In `src/app/about/page.tsx`: `<ProfilePageSchema description={description} />` at the top of the fragment. It reuses the page's existing meta description.

## 13. Visible author box on every article

`src/components/blog/ArticleLayout.tsx`, directly after `<ArticleBody>{children}</ArticleBody>` inside the same `Container`:
```tsx
<aside
  aria-labelledby="author-heading"
  className="mt-14 flex flex-col gap-5 rounded-[var(--radius-card)] border border-line bg-white p-6 sm:flex-row sm:items-start sm:p-8"
>
  <span
    aria-hidden="true"
    className="inline-flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-ink font-display text-xl font-extrabold tracking-[-0.04em] text-lime"
  >
    {siteConfig.brandMark}
  </span>
  <div>
    <p className="text-xs font-semibold uppercase tracking-[0.14em] text-muted">Written by</p>
    <h2 id="author-heading" className="mt-1 font-display text-xl font-bold tracking-[-0.02em] text-ink">
      {siteConfig.name}
    </h2>
    <p className="mt-2 leading-relaxed text-muted">
      Freelance web developer and digital marketer based in {siteConfig.location}, with 1+ year of hands-on
      experience. I build websites and web apps with React.js and Node.js, and currently manage Google Ads for a
      local business.
    </p>
    <div className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-sm font-semibold text-ink">
      <Link href="/about" className="underline decoration-lime decoration-[3px] underline-offset-[6px] hover:decoration-ink">
        More about me
      </Link>
      <Link href="/contact" className="underline decoration-lime decoration-[3px] underline-offset-[6px] hover:decoration-ink">
        Get in touch
      </Link>
    </div>
  </div>
</aside>
```
- The styling copies the existing About hero card (brand-mark tile, card border, lime underline links). No new design elements.
- The bio uses only confirmed facts. The existing "By Utsav Kalathiya" byline in the header stays.

## 14. Homepage schema

`src/components/schema/HomePageSchema.tsx`:
- Remove the `speakable` block. It's a beta feature for news publishers and has no effect on this site.
- Remove the 1-item BreadcrumbList entirely. Google doesn't show breadcrumbs for a homepage, so a trail with only "Home" adds nothing.
- The WebPage schema stays, and the component then renders one `<script>`.
```diff
     mainEntityOfPage: url,
-    speakable: {
-      "@type": "SpeakableSpecification",
-      cssSelector: ["h1", "h2"],
-    },
   };
-
-  const breadcrumbSchema = { ...1 item... };
```

## 15. Root canonical fallback

`src/app/layout.tsx`:
```diff
-  alternates: { canonical: "/" },
   openGraph: {
```
- Every page already sets its own canonical through `pageMetadata()`, so the output doesn't change for them.
- Only pages without their own canonical (such as the 404 page) stop pointing at the homepage.
- I'll verify this in the build output.

## 16. Security headers

`next.config.ts`: add a `headers()` function:
```ts
// Report-only first: the browser logs violations without blocking anything.
// Enforce it once the live site shows no violations.
const contentSecurityPolicy = [
  "default-src 'self'",
  "script-src 'self' 'unsafe-inline' https://va.vercel-scripts.com",
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob: https://res.cloudinary.com",
  "font-src 'self'",
  "connect-src 'self' https://api.web3forms.com https://vitals.vercel-insights.com",
  "form-action 'self' https://api.web3forms.com",
  "frame-ancestors 'none'",
  "base-uri 'self'",
  "object-src 'none'",
].join("; ");

const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), browsing-topics=()" },
  { key: "Content-Security-Policy-Report-Only", value: contentSecurityPolicy },
];

// inside nextConfig:
async headers() {
  return [{ source: "/:path*", headers: securityHeaders }];
},
```

**How I checked compatibility (from the code):**
- **Images:** loaded from `res.cloudinary.com`, which is allowed.
- **Contact form:** `fetch` and form posts go to `api.web3forms.com`, which is allowed.
- **Vercel Analytics:** loads from the same origin on Vercel (`/_vercel/insights`). `va.vercel-scripts.com` is also allowed.
- **Fonts:** self-hosted.
- **Embeds:** none (no iframes).
- **WhatsApp:** `wa.me` is an ordinary link, not a fetch, so it isn't affected.
- **Inline scripts:** Next.js and the JSON-LD blocks use inline scripts, so `'unsafe-inline'` is needed. A nonce-based CSP would force every page to render dynamically and lose static generation, so I'm not proposing it.

**HSTS:** not added. Vercel already sends `Strict-Transport-Security` on its domains. I'll confirm it in the live headers, and only add it if it's missing.

**After deploy:** I'll check the browser console on the home, work, contact (including a form submission) and article pages for CSP reports. When there are none, a follow-up change switches `Content-Security-Policy-Report-Only` to the enforced `Content-Security-Policy`.

## Validation I'll run after applying

1. `npm run typecheck`, then ESLint on the changed files
2. `npm run build`: all pages generated
3. `next start`, then on each core page:
   - JSON-LD parses
   - BreadcrumbList is on the 8 pages, ProfilePage on /about
   - Homepage has no speakable
   - 404 page has no canonical
   - Response headers are present
   - Console shows no CSP reports
   - The contact form still submits (I'll test it only with your OK, since it sends a real email)
4. Screenshot of an article's author box on desktop and mobile
