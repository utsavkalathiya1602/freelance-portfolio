# Implementation Report

7 December 2026. This covers two rounds of changes:
- **Round 1** (commit `62865ea`, already live): FAQs, quick facts and enquiry guidance on the core pages.
- **Round 2** (this change): factual corrections from your confirmed details, honest project labels, a refocused blog, and two duplicate articles merged.

The design is unchanged. No new routes, no Books page, no new dependencies, and the canonical domain hasn't changed.

## Round 2: what changed

### Project accuracy
| Project | Before | Now |
|---|---|---|
| Aarshdeep Dental Clinic | "Live business website · Design and development" | **Demo project · Built with Lovable**. The copy says it wasn't commissioned by the clinic. Role: "Built with Lovable (AI-assisted) as a practice project". Removed from the homepage. |
| Hotel Bhabha | same as above | Same treatment as Aarshdeep |
| Devam Event Studio website | "Live business website" | **Website for a family business** |
| EasyRentals | "Full-stack web application" | **Personal project · Full-stack web app** |
| Devam Event Studio Meta Ads | "Real client · Active", ongoing management, life-event targeting, retargeting, A/B testing | **Past work** (status Completed), past tense. The unconfirmed tactics are removed. The case study says "I previously managed… I no longer manage it." |
| Jio Store Ved Road Google Ads | "Real client" | **Active**: "I manage it now" |
| ClinicQueue | Team project | Unchanged |

How it works:
- A new `nature` field on website projects (`src/types/project.ts`) drives a label on every card, showcase and case-study hero (`natureLabels` in `src/data/work.ts`).
- Ad entries show "Active" or "Past work" based on `status`.
- The Work page header, meta description and FAQ list each project type explicitly.

### Claims removed or reworded (not confirmed)
- Free first discussion and quote: replaced with an FAQ on international clients
- Domain and hosting ownership and handover: removed. Ad-account ownership stays, since it was an existing claim.
- "Tested on phones, tablets and desktops before launch": now "responsive layouts that adapt to…"
- The FAQ about scope changes being agreed in writing: removed
- "Freelance alongside a full-time role" (About FAQ and the About story): removed. Your Experience list is unchanged.
- "Runs Google Ads and Meta Ads for real clients": now "Currently manages Google Ads for a local business"
- MySQL and Bootstrap: removed. Next.js is now marked "basic" everywhere it describes your skills.
- Fixed timelines (1–2 weeks / 3–6 weeks): now "Timelines are estimated individually for each project"
- No prices, support periods or reply-time promises are published

### About page
- **Skills** match your list, with honest levels: Frontend, Backend, Databases (MongoDB, PostgreSQL), Tools (Git, GitHub, VS Code, Postman), **Also familiar with** (TypeScript, Next.js basic, Angular basic, React Native exposure), and Marketing.
- **Experience:** "1+ year in web development and digital advertising". The wording doesn't imply all of it was full-time employment.
- Added languages (English, Gujarati, Hindi), plus remote and international work.

### Structured data
- Person: added `knowsLanguage` (en, gu, hi).
- Service: removed the invalid `availableLanguage`.
- Case-study schema: fixed a bug that described every ad entry as "Google Ads". It now names Meta or Google and active or previous management. Website entries use the project label.

### Blog
- **Index:** the title is now "Blog — Website, SEO & Digital Marketing Guides". The intro and keywords no longer mention fintech. "Start here" now points to `website-traffic-no-leads`.
- **Order:** core topics (Website Development, Digital Marketing, SEO, Web Development, E-Commerce) are listed first, on the index and in the topic filters. All other articles stay published and indexable, listed after them.
- **Related articles:** client-topic articles no longer suggest off-topic posts. Off-topic posts only suggest posts from their own topic.
- **Merged duplicates** (measured overlap: about 18–20% shared phrasing and 58–65% shared vocabulary, with near-identical headings):

| Removed URL | Merged into (308 permanent redirect) | Content kept |
|---|---|---|
| `/blog/why-website-not-getting-customers` | `/blog/website-traffic-no-leads` | Its only unique point (pricing transparency) was rewritten into reason 1 |
| `/blog/ai-search-optimization-small-business` | `/blog/ai-search-visibility-2026` | Nothing unique. The old cross-link now points to `website-ai-search-engine-visibility`. |

  Internal links were updated, `updatedAt` was set on both kept articles, and the sitemap went from 104 to 102 URLs.
- **Not merged:** these pairs target similar searches but are written differently (under 4% shared phrasing): Google Ads budget, local SEO, tracking, website cost, AI coding tools. `landing-page-vs-website` vs `landing-page-vs-full-website-lead-generation` overlaps somewhat (11%). It's a candidate for differentiating rather than merging.

## Validation (run on this change)
| Check | Result |
|---|---|
| `npm run typecheck` | ✅ passes (after clearing stale dev route types for the deleted pages) |
| ESLint on every changed file | ✅ passes. The 29 existing errors in untouched blog files remain. |
| `npm run build` | All 111 pages compiled and generated. The command then exits 1 on Next.js's security advisory for 16.4.1, as before this change. Vercel built and deployed commit `62865ea` with the same behaviour. |
| Production server (`next start`) | 18 key pages return 200. Both merged URLs return 308 to the right article. The sitemap has 102 URLs. |
| Removed claims | None of them render on any core page |
| Labels on `/work` | Demo, Personal, Family business, Team, Active and Past work all render |
| JSON-LD | Valid on 7 sampled pages. Exactly one H1 per page. |
| Console | No errors except Vercel Analytics' script 404, which is expected outside Vercel |
| Dev server | Turbopack's dev server crashed natively (exit 0xE06D7363) on this machine. That's a local tooling issue, unrelated to these changes. |

## Still to do, or needs you
- **Confirm** before any of these are published: a free first discussion, domain and hosting handover, a device-testing step, written scope changes, pricing, support terms, reply time.
- **Off-topic articles** (about 40: fintech, tech news, AI coding and security, SaaS): they're kept and de-emphasised. Auditing each one before deciding to update, noindex or keep it is the next blog step.
- **Next.js security advisory:** upgrading is a separate task.
- **Off-site:** create a Google Business Profile and directory listings, collect reviews, and consider a custom domain (steps in `content-improvement-plan.md` §I).
- After deploying, use URL Inspection → Request indexing in Search Console for the changed pages and the two kept articles.
