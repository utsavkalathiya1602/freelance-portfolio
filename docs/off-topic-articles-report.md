# Off-topic Articles Report

> **Superseded** by `docs/blog-content-decisions.md` (the article-by-article review). Kept for reference only.

Date: 7 December 2026. **Report only. No article has been changed, merged, deleted or noindexed.** Each recommendation needs your approval, article by article.

## How this was assessed

- **Scope:** every post whose topic tag isn't one of the five core topics (Website Development, Digital Marketing, SEO, Web Development, E-Commerce). That's 38 posts. Three more posts carry a core tag but aren't really about the core topic, which makes 41.
- **Search intent:** inferred from each title and topic. No search volumes are claimed.
- **Cannibalisation:** pairs or groups of posts on this site that answer the same question.
- **Not yet used: Search Console data.** Before you act on any "noindex" or "merge", check Search Console → Performance → Pages for that URL. A post that already earns impressions or clicks should usually be kept and improved, not removed.

### Why this matters

- **Topical focus.** Google and AI systems judge what a site is about from the whole site. Forty-one posts on fintech, AI security and developer news make this portfolio look less clearly like a "web developer and digital marketer for small businesses" site.
- **YMYL.** Google holds finance and money topics ("Your Money or Your Life") to a higher standard of demonstrated expertise. A web developer's portfolio can't show that expertise for credit scoring or financial scams, so those posts are unlikely to rank and may weaken trust signals.
- **Dated news.** "October 2026" roundups go stale quickly, and stale pages add little value.

### What the recommendations mean

| Recommendation | Meaning |
|---|---|
| **Keep** | Supports your services or shows your developer skills. Keep it indexed. |
| **Keep + link** | Keep it, and add a link to a relevant core article or service page |
| **Merge** | Combine into the stronger post on the same question, with a 308 redirect |
| **Noindex** | Stays on the site for visitors, but is removed from search results and the sitemap |
| **Retag** | Wrong topic label. Move it to the correct non-core topic so it isn't promoted as core. |

---

## 1. Finance & Technology (11 posts): highest risk (YMYL, unrelated to your services)

| URL | Topic | Search intent | Possible cannibalisation | Recommendation |
|---|---|---|---|---|
| /blog/ai-financial-fraud-detection | How banks detect fraud | Informational, consumer and finance | ai-voice-cloning-financial-scams | Noindex |
| /blog/upi-merchant-charges-explained | UPI MDR rules | Informational, small business owners | real-time-payment-systems-explained | **Keep + link**: relevant to local businesses taking UPI. Fact-check the rules before keeping it. |
| /blog/ai-personal-finance-tools | AI money apps | Informational, consumer finance | — | Noindex |
| /blog/agentic-payments-explained | AI agents making purchases | Informational, tech and finance | **ai-agent-payment-security** (same topic) | Merge into one post, then noindex |
| /blog/ai-voice-cloning-financial-scams | Scam protection | Informational, consumer safety | ai-financial-fraud-detection | Noindex |
| /blog/ai-agent-payment-security | Stopping unauthorised agent purchases | Informational, tech and finance | **agentic-payments-explained** | Merge (see above) |
| /blog/embedded-finance-explained | Fintech concept | Informational, industry | — | Noindex |
| /blog/stablecoin-payments-vs-bank-transfers | Crypto vs bank | Informational, finance | real-time-payment-systems-explained | Noindex |
| /blog/digital-identity-verification-explained | KYC and biometrics | Informational, fintech | passkeys-vs-passwords-vs-otp (partly) | Noindex |
| /blog/ai-credit-scoring-explained | Lending algorithms | Informational, consumer finance | — | Noindex |
| /blog/real-time-payment-systems-explained | UPI, IMPS, NEFT | Informational, finance | upi-merchant-charges-explained | Noindex (or merge its useful UPI parts into the UPI post) |

## 2. Tech News (6 posts): dated October 2026 roundups

| URL | Topic | Search intent | Possible cannibalisation | Recommendation |
|---|---|---|---|---|
| /blog/tech-news-october-2026 | General roundup | News | **All 5 below** (same month, overlapping items) | Noindex |
| /blog/ai-developer-updates-october-2026 | AI and dev tool news | News | tech-news-october-2026 | Noindex |
| /blog/open-source-ai-tools-october-2026 | Open-source AI tools | News and listicle | tech-news-october-2026 | Noindex |
| /blog/ai-security-updates-october-2026 | AI vulnerabilities | News | how-to-secure-ai-agents | Noindex |
| /blog/ecommerce-platform-updates-october-2026 | E-commerce and payments news | News | international-ecommerce-checkout-guide | Noindex |
| /blog/web-development-updates-october-2026 | Web dev news | News | nextjs-vs-react-2026 (partly) | Noindex |

## 3. AI & Security (5 posts)

| URL | Topic | Search intent | Possible cannibalisation | Recommendation |
|---|---|---|---|---|
| /blog/how-to-secure-ai-agents | Agent permissions | Informational, technical | **mcp-server-security-risks, ai-data-leakage-prevention** | Merge the three into one "AI agent security" guide, or noindex all three |
| /blog/mcp-server-security-risks | MCP risks | Informational, developers | how-to-secure-ai-agents | Merge (see above) |
| /blog/ai-data-leakage-prevention | Sensitive data in AI tools | Informational, business | how-to-secure-ai-agents | Merge (see above) |
| /blog/passkeys-vs-passwords-vs-otp | Login methods | Informational, comparison | digital-identity-verification-explained | **Keep + link**: relevant to the logins you build (you list JWT and Google OAuth). Retag to Web Development. |
| /blog/api-security-best-practices | API security | Informational, developers | website-security-checklist-small-business (different audience) | **Keep**: shows your backend skills. Retag to Web Development. |

## 4. Developer Tools (9 posts)

| URL | Topic | Search intent | Possible cannibalisation | Recommendation |
|---|---|---|---|---|
| /blog/claude-code-vs-cursor-vs-copilot | AI coding tool comparison | Commercial comparison, developers | **ai-coding-tools-developers-2026, ai-coding-agents-vs-traditional-ide** | Merge the three into one comparison (keep this URL, which has the most specific intent) |
| /blog/debug-javascript-errors-with-ai | Debugging | Informational, developers | ai-code-review-testing-guide (partly) | Keep (developer skill) |
| /blog/ai-code-review-testing-guide | Testing AI code | Informational, developers | **ai-software-testing-qa-agents** | Merge the two |
| /blog/ai-coding-agents-vs-traditional-ide | Agents vs IDE | Informational, developers | claude-code-vs-cursor-vs-copilot | Merge (see above) |
| /blog/free-developer-tools-2026 | Tool list | Listicle, developers | — | Keep, or noindex if it gets no impressions |
| /blog/software-supply-chain-security | npm dependency risk | Informational, developers | — | Keep (developer skill) |
| /blog/ai-software-testing-qa-agents | AI testing | Informational, developers | ai-code-review-testing-guide | Merge (see above) |
| /blog/webhooks-vs-apis | Integration concepts | Informational, developers and business | — | **Keep + link**: useful for clients who need integrations. Retag to Web Development. |
| /blog/multi-tenant-saas-architecture | SaaS architecture | Informational, developers | saas-pricing-models-explained (different angle) | **Keep**: supports your ClinicQueue SaaS work. Retag to Web Development. |

## 5. AI & Developer Tools (1 post)

| URL | Topic | Search intent | Possible cannibalisation | Recommendation |
|---|---|---|---|---|
| /blog/ai-coding-tools-developers-2026 | AI coding tools | Commercial comparison | claude-code-vs-cursor-vs-copilot | Merge into claude-code-vs-cursor-vs-copilot |

## 6. AI & Technology (6 posts)

| URL | Topic | Search intent | Possible cannibalisation | Recommendation |
|---|---|---|---|---|
| /blog/ai-agents-vs-chatbots-explained | Concept explainer | Informational, general | **agentic-web-explained, ai-agents-business-automation-limits** | Keep one of the three. Merge the other two or noindex them. |
| /blog/how-to-use-ai-to-build-website | DIY AI website | Informational, small business | **ai-website-builder-vs-custom-website** (core) | **Keep + link** to the core comparison, and make sure each answers a different question (how-to vs which-to-choose) |
| /blog/ai-automations-for-small-business | Automations | Informational, small business | ai-agents-business-automation-limits | **Keep + link**: closest to what your clients ask about |
| /blog/ai-hallucinations-fact-checking | AI accuracy | Informational, general | — | Noindex |
| /blog/agentic-web-explained | How AI agents change websites | Informational | ai-agents-vs-chatbots-explained; website-ai-search-engine-visibility (core) | Keep + link to the AI-search posts (relevant to GEO), or merge |
| /blog/ai-agents-business-automation-limits | Agents vs employees | Informational, business | ai-automations-for-small-business | Merge into ai-automations-for-small-business |

## 7. Core-tagged but off-topic (3 posts)

| URL | Current tag | Search intent | Possible cannibalisation | Recommendation |
|---|---|---|---|---|
| /blog/saas-user-onboarding-best-practices | Digital Marketing | Informational, SaaS founders | — | **Retag** (to a non-core tag). Keep. |
| /blog/saas-pricing-models-explained | Website Development | Informational, SaaS founders | multi-tenant-saas-architecture | **Retag**. Keep. |
| /blog/ai-bots-website-traffic-management | Website Development | Informational, site owners | website-ai-search-engine-visibility, ai-search-visibility-2026 | Keep the tag, and check it doesn't contradict your own robots policy once Stage 2 is decided |

## Summary of proposed actions (none applied)

| Action | Count |
|---|---|
| Keep, Keep + link, or Keep + retag (includes the 2 retag-only posts) | 15 |
| Merge (11 posts combined into 5 destination posts) | 11 |
| Noindex | 15 |
| **Total** | **41** |

Where a row offers an alternative ("or noindex", "or merge"), it's counted under the first option. Final numbers depend on your choices and on Search Console data.

## Suggested order, if you approve

1. Noindex the 6 Tech News roundups (lowest risk, clearest case)
2. Noindex the finance YMYL posts, apart from the UPI post
3. Merge the AI coding tools trio
4. Merge the AI agent security trio
5. Retags, and "keep + link" internal links
