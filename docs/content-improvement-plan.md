# Content Improvement Plan

Prepared 7 December 2026 (Phase 3). This is a plan only: **no files have been changed yet.** It goes with `seo-preservation-report.md` (what must not break) and `keyword-content-map.md` (which page targets which keyword).

**Design rule for every change:** reuse the existing components (`Section`, `SectionHeading`, `OfferingGrid`, `ProcessSteps`, `FAQSection`, `ContactCTA`, `Button`, `Tag`), colour tokens and layouts. Add no dependencies, new routes, nav items or Books content.

---

## 0. Facts I need from you before writing (blocking)

These questions decide what the copy is allowed to claim. I won't guess the answers.

| # | Question | Why it matters |
|---|---|---|
| Q1 | **Aarshdeep Dental Clinic** and **Hotel Bhabha** are hosted on `*.lovable.app` and list "Lovable" in their stack. Were they **paid client projects, unpaid work for a real business, or demo/concept sites**? Is the business actually using the site? Did you build them mainly with Lovable (AI builder) and then customise them? | Both are currently labelled "Live business website · Design and development". Your rules say demos must not be presented as client work. |
| Q2 | **Devam Event Studio website**: is it a client project, a family or friend's business, or a personal project? The source is in your own GitHub. | Same labelling rule |
| Q3 | **EasyRentals**: is it a personal or practice project, or was it built for someone? | It's labelled "Full-stack web application" with a Surat address in the footer. That's ambiguous. |
| Q4 | **Devam Event Studio — Meta Ads**: do you actually run its Meta Ads now? Confirm each item: separate FB/IG campaigns, **life-event targeting** (engaged, recently married, expecting), **retargeting** of site visitors, **A/B testing**, reporting. | These are specific claims. If any isn't true, I'll remove it. |
| Q5 | **Jio Store Ved Road**: is it still active? Is "Katargam" correct? | It's shown as "Active" |
| Q6 | **Experience wording.** Your history is: internship Jul–Sep 2025, WRT InfoTech Nov 2025–Apr 2026, Elpiora May 2026–present. Should I say "about one year of professional development experience"? And how long have you been doing Google Ads / Meta Ads? | You asked for about one year, with no exaggeration |
| Q7 | **Skills.** Your list adds **Next.js, HTML, CSS** and doesn't include **Angular** or **React Native**. The About page lists Angular (from the v11→v19 upgrade at WRT) and React Native. Should I keep Angular and React Native, since they're real experience, or remove them? Should I **add Next.js**? It's used on ClinicQueue and on this site. | Accuracy of the skills list and the Person `knowsAbout` schema, which also lists TypeScript |
| Q8 | **Timelines.** The Web Dev FAQ currently says "most landing pages complete within one to two weeks; larger projects three to six weeks". Do you stand by that, or should I remove the numbers? | Your rule is no timeline promises unless they're genuinely offered |
| Q9 | **Pricing.** Do you want any "starting from" price on the site, in ₹ and/or USD? The reference site does this, and it filters enquiries well. Or should pricing stay quote-only? | It decides whether the service pages and FAQ show prices |
| Q10 | **Post-launch support and maintenance.** Do you offer any (a bug-fix window, paid maintenance, hosting setup)? | Your rule is not to promise maintenance unless it's offered |
| Q11 | **Reply time.** Should I state a reply-time commitment (e.g. "within one working day")? | Currently only "quick, honest replies" |
| Q12 | **Languages.** `ServiceSchema` says English, Gujarati and Hindi. Is that correct? | It goes into the schema and the About page |
| Q13 | **Availability.** Freelance alongside a full-time job: how many projects a month can you take, and do you work with international clients in their time zones? | For an honest "availability" line on About and Contact |

---

## A. Homepage `/`

**Current issues**
- The hero does say who you are and what you do, but every line is "Surat". International and India-wide clients get no signal that you work remotely.
- There's no "who I help / problems I solve" section. Services are listed as categories, not as the problems they fix.
- There's no FAQ on the home page, so answer engines have nothing to extract there.
- The process section has 4 one-line generic steps.
- There are no links to the guides (the blog). The home page is the strongest page and passes no authority to cornerstone articles.
- `HomePageSchema` has `speakable` (Google supports it only for news publishers) and a one-item BreadcrumbList. Neither is useful.

**Proposed changes**
1. **Hero (copy only, same layout).**
   - H1 stays close to the current one, for example: "Freelance web developer in Surat — websites & digital marketing for growing businesses."
   - The supporting paragraph adds "…in Surat and across India, and remotely for clients abroad".
   - The trust ticks change to facts you confirm, such as "Written scope before work starts", "React & Next.js", "You own your accounts".
2. **New "Problems I help with" section.** It reuses the `OfferingGrid` look and has 4–6 cards, each linking to the matching service page. Examples:
   - "Your business has no website, or one that doesn't bring enquiries"
   - "People visit but don't contact you"
   - "Customers can't find you on Google or Maps"
   - "You're spending on ads without knowing what works"
   - "You need a landing page for a campaign"
3. **Selected work:** keep it, and add a project-type label to each card (client, team, personal) after Q1–Q4.
4. **Process:** reuse `webProcess`-style descriptions (1–2 sentences each) instead of the one-liners.
5. **"Why work with me" (`AboutPreview`):** keep the four principles and tighten the wording. Add one honest line, e.g. "about a year of professional development experience, alongside a full-time developer role", if you approve it in Q6.
6. **New homepage FAQ:** reuse `FAQSection` + `FAQSchema`, 5 questions, none duplicated from the service pages:
   - What services do you offer?
   - Do you work with clients outside Surat or India?
   - What does a website project cost and how is it priced? (Short answer that links to the cost guide.)
   - Do I need a website before running ads?
   - What should I prepare before starting a website project?
7. **"Guides for business owners" strip:** 3 links to pillar articles, as a text list.
8. **Metadata:** new title and description as in `keyword-content-map.md`. In the schema, remove `speakable` and the one-item breadcrumb, and keep `WebPage`.

**Preserve:** layout, the hero service cards, the CTA band, the WhatsApp button and all colours.

## B. About `/about`

**Current issues:** good factual base (real experience, education). It lacks a clear professional summary at the top for answer engines, a "goals" line, remote availability, and Next.js. Possible skills mismatch (Q7).

**Proposed changes**
1. **Header description:** a summary in one sentence that machines and people can quote: name, role, location, the two services, remote availability.
2. **"How I think about projects":** keep it and lightly edit it. Add a short "What I'm working towards" paragraph with professional goals, based on your answer, no invented story.
3. **Skills:** align with Q7. Add HTML, CSS, Next.js and the marketing skills (lead generation, landing page optimisation, technical SEO), as you confirm them.
4. **New small section, "Where I work":** Surat-based, meets local clients in person, works remotely with clients elsewhere in India and abroad, plus languages (Q12) and availability (Q13).
5. **Schema:** add `ProfilePage` with `mainEntity` pointing to the existing Person `@id`, so there's no duplicate Person.
6. **Links:** add text links to both service pages in the body copy.

## C. Website Development `/services/web-development`

**Current issues**
- Heavy "Surat" framing.
- No dedicated React/Next.js copy. Next.js isn't mentioned, even though ClinicQueue and this site use it.
- No "what's included" list (performance, SEO-friendly structure, analytics, contact paths).
- The related-work description says "a dental clinic, a hotel and an event planning studio", but the list also shows ClinicQueue and EasyRentals.
- The FAQ cost question competes with the blog cost guides, and the timeline promise is unconfirmed (Q8).
- `ServiceSchema` uses `availableLanguage`, which is invalid on `Service`, and pads `areaServed` with 4 neighbourhoods.
- The breadcrumb is visible on the page but has no BreadcrumbList JSON-LD.

**Proposed changes**
1. **Hero copy:** business value first, for example: "A website that explains what you do and makes it easy to contact you — built with React and Next.js." Add "Surat, across India and remote".
2. **Offerings:** keep the 6. Rename "Web applications" to "Custom web applications (React, Next.js, Node.js)" and add "React.js & Next.js development" by expanding the descriptions. The grid stays 6 cards.
3. **New "Included in every website" checklist:** reuse the Check-list pattern from the "Who it's for" section. Items: responsive on phones, tablets and desktops · fast-loading pages and optimised images · SEO-friendly structure (titles, headings, sitemap, schema) · clear contact paths (form, call, WhatsApp) · basic analytics / Search Console setup *(only items you confirm)*.
4. **"Why your website matters" short block (AEO):** a question heading such as "Why does a small business need a website?" with a 2–3 sentence direct answer and a link to `business-website-homepage-checklist`.
5. **Related work:** fix the description and add type labels.
6. **FAQ:**
   - Reword the cost question to "How is the price of a website decided?" and link to `website-development-cost-india-2026`.
   - Timeline per Q8.
   - Keep React vs WordPress and add a link to the article.
   - Add "What should I prepare before a website project?" and "What is a landing page and when do I need one?".
7. **Guides strip:** 4 links to cluster articles.
8. **Schema:** remove `availableLanguage` from `Service`; keep languages on the Person only if Q12 confirms them. Trim `areaServed` to Surat, India and Worldwide. Add `BreadcrumbList` (Home › Services › Website Development).
9. **Metadata** as in the keyword map.

## D. Digital Marketing `/services/digital-marketing`

**Current issues:** strong honest framing, which should stay. It's missing lead generation, landing page optimisation and technical SEO, and has only light reporting detail. "Surat"-only framing. The same schema issues as C.

**Proposed changes**
1. **Hero:** add India and remote. Keep the "no guarantees" tone.
2. **Channels:** keep the 3. Expand the SEO channel's `includes` with technical SEO items: indexing, Search Console, Core Web Vitals, structured data, crawl errors.
3. **New "Lead generation and landing pages" block:** how ads, landing page and tracking work together, with a link to the combined section on `/services` and to the Web Dev page. No result claims.
4. **New "Tracking & reporting" detail:** what's tracked (calls, forms, WhatsApp clicks), how often reviews happen *(per your answer)*, what a report covers.
5. **AEO blocks with question headings and direct answers:** "What is technical SEO?", "Google Ads vs Meta Ads — which should I start with?" (link to the article), "Can Google Ads bring leads for a small business?" (honest answer, no promise).
6. **Client work:** keep it. Edit the Devam Meta Ads case after Q4.
7. **FAQ:** add "What is the difference between SEO and Google Ads?" and "How do you report results?".
8. **Schema** as in C (Home › Services › Digital Marketing).

## E. Work `/work` and case studies

**Current issues:** the type labels are "Live business website" for sites that may be demos (Q1–Q3). There's no consistent case-study shape for website projects (they have goals, approach and features, but no "challenge" or "my contribution"). Ads case studies are strong but need fact checks (Q4–Q5).

**Proposed changes**
1. Add a `projectNature` field to `WebsiteProject`: `"client" | "team" | "personal" | "demo"`. Show it as a `Tag` on cards and case-study heroes. The existing `team` flag stays.
2. Website case-study template, using the existing data fields plus 2 optional new ones:
   - Overview → **The brief / challenge** (new, optional) → Goals → Approach → Features → Tech stack → **My role** (existing `role` + `contributions`) → Live link.
   - A card shows nothing for a missing field. I won't fill gaps with invented content.
3. Every case study ends with a link to the matching service page plus the contact CTA. Ads cases already link back.
4. `/work` description: rewrite after the labels are confirmed.
5. **Missing info to request:** I'll list it per project in `implementation-report.md` (e.g. the client's brief, what changed after launch with the client's OK, testimonials only if real and approved).

## F. Blog `/blog` (92 articles)

**Findings**
- About **52 articles** fit the client-facing clusters in `keyword-content-map.md`.
- About **40 articles** don't match what you sell:
  - **Finance & Technology (11):** stablecoins, credit scoring, embedded finance, UPI MDR, voice-cloning scams, AI personal finance, KYC, real-time payments, agentic payments, AI payment security, fraud detection.
  - **Tech News (6):** dated "October 2026" roundups that are already going stale.
  - **AI & Security (5), Developer Tools / AI coding (10), AI & Technology (6), SaaS (3).**
- 21 articles were published on one day (25 Oct) and 15 on 16 Nov. That publishing pattern, together with the topic spread, is what Google's helpful-content and scaled-content systems look at.
- There are 6 cannibalisation groups (listed in the keyword map).
- 20 articles have no contextual inbound links. Related posts are picked by "newest in the same tag", so older posts rarely get linked.
- Body CTAs are thin: 35/92 articles link to a service page and 2/92 link to contact.
- The `/blog` title and intro advertise "Finance Technology".

**Options for the ~40 off-topic articles: I need you to choose**

| Option | What happens | URLs | My view |
|---|---|---|---|
| **1. Keep and de-emphasise** (recommended now) | Leave them live and indexable. Remove "Finance" from the blog title and intro. Show client-facing topics first on `/blog`. Don't link to them from service pages. | No change | Safe and reversible. Doesn't fully fix the topical dilution. |
| 2. Noindex the off-topic sets | Add `robots: { index: false }` to those articles and drop them from the sitemap. Readers can still open them. | Still resolve | Strongest signal-cleanup without deleting anything. Reversible. |
| 3. Remove or redirect | 301 them to `/blog` or a related article | Change | Not recommended. Your rules say not to delete unnecessarily. |

The **Tech News** roundups go stale fastest. Whatever you choose, I'd add a visible "Published October 2026 — details may have changed" note to them.

**Improvements to every client-facing cluster article (about 52)**
1. Add pillar ↔ supporting links within each cluster, and one link from each article to its service page, with descriptive anchor text.
2. Change `getRelatedPosts` to prefer posts in the **same cluster** (a `cluster` field in `blog.ts`) instead of the newest posts in the same tag. Same component, better links.
3. **Author box** at the end of `ArticleLayout`: name, one-line role, link to `/about`. It reuses existing styles and supports E-E-A-T and GEO.
4. **AEO check per article:** the first paragraph answers the title question directly. FAQ blocks are kept where they exist. Any figure without a source gets a source or is removed.
5. **Titles and descriptions:** fix only the ones that are too long, duplicated or mismatched to intent. Each change is listed in the implementation report.
6. **Cannibalisation merges:** only with your approval (see the keyword map).

**Scope note:** a full editorial rewrite of 92 articles is far larger than the rest of this plan combined. I propose doing the structural fixes (2, 3, the blog index, links) across the whole blog, and the content edits on the **10 pillar articles** first. The supporting articles would come in a follow-up pass.

## G. Contact `/contact`

**Proposed changes**
1. Intro: who to contact for what (website, landing page, ads, SEO).
2. New "What to include in your message" list (reuses the Check-list style): your business and location · what you need (website, landing page, ads, SEO) · your goal · existing website or accounts · timeline · budget range (optional).
3. New "What happens next" with 3 steps, reusing the `startSteps` pattern from `/services`. Add a reply-time promise only if you confirm one (Q11).
4. "Based in Surat · working with clients across India and abroad".
5. Metadata as in the keyword map. Remove "Quick" from the description unless you confirm a reply time.

## H. Technical SEO, schema, AEO and GEO (site-wide)

| Item | Change | Risk |
|---|---|---|
| `ServiceSchema` | Remove the invalid `availableLanguage`. Trim the neighbourhood Places. Add `"Worldwide"`/`Country` entries only where true. | Low |
| BreadcrumbList | Add to service pages, `/about`, `/contact`, `/work` and case studies, matching the visible trail where there is one | Low |
| `HomePageSchema` | Remove `speakable` and the one-item breadcrumb | Low |
| Person `knowsAbout` | Align with the confirmed skills (Q7) | Low |
| `ProfilePage` on `/about` | Add, referring to the Person `@id` | Low |
| robots.txt | **No change.** Every bot you listed (Googlebot, Bingbot, OAI-SearchBot, PerplexityBot) is allowed, and nothing important is blocked. If you'd rather opt out of **AI training** crawlers (GPTBot, CCBot, Google-Extended, Applebot-Extended, meta-externalagent) while keeping the AI *search* crawlers, that's a policy choice. Your answer search visibility isn't affected either way. | Your call |
| `llms.txt` | **Not recommended now.** No major search or AI engine has confirmed using it, and the site is already crawlable. Adding it would be for appearance. | — |
| Canonical domain | **No change** (see §I) | — |
| Lint baseline | Fix the 29 existing lint errors in blog files (escaping quotes). It's mechanical, with no visible change, so `npm run lint` passes. | Low |
| Next.js advisory | The build reported a known security advisory for Next.js 16.4.1 and exited with code 1. Upgrading is **outside this content task**. I'll flag it but won't do it unless you ask. | — |

## I. Custom domain readiness (documentation only)

The code is already prepared: every URL comes from `siteConfig.url`, which reads `NEXT_PUBLIC_SITE_URL`. When you confirm a domain:
1. Buy the domain and add it in Vercel → Project → Domains. Set it as primary and let Vercel 308/301 the `*.vercel.app` host to it.
2. Set `NEXT_PUBLIC_SITE_URL=https://yourdomain` in Vercel (Production) and redeploy. Canonicals, OG, the sitemap, robots and JSON-LD `@id`s all update automatically.
3. In Search Console, add a **Domain property** for the new domain (DNS verification), submit `/sitemap.xml`, and use **Change of Address** from the old property if it's offered. Keep the old property and its meta tag until the move finishes.
4. Do the same in Bing Webmaster Tools. Update the domain on LinkedIn, GitHub, Google Business Profile and directory listings.
5. Check afterwards: live canonical tags, `robots.txt` sitemap URL, and a few redirected old URLs returning 301/308.

## J. Order of implementation (after your approval)

1. Fact fixes from your answers (Q1–Q13): project labels, skills, experience, claims
2. Homepage copy, new sections and FAQ
3. Both service pages: copy, new blocks, FAQ, schema fixes
4. Work labels and case-study template
5. About and Contact
6. Blog: index title and intro, author box, cluster-based related posts, pillar ↔ service links, pillar article edits
7. Metadata updates on all core pages
8. Schema additions and fixes
9. Lint baseline fix
10. Validation (build, typecheck, lint, live HTML checks for metadata, canonicals, sitemap and JSON-LD, mobile screenshots), then `implementation-report.md`

Not included unless you approve them: blog merges/301s, noindexing the off-topic articles, robots policy changes, the Next.js upgrade, the custom domain.
