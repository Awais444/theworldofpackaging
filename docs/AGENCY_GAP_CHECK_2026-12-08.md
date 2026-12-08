# What's missing: our site vs the agency toolkit

Checked 8 Dec 2026 against AdeelAhmadPK/agency (commit 4fea2f8, 3 Dec 2026). The repo now includes a 40-chapter SEO book; this check uses its collected checklists (`book/appendices/b-checklists.md`), its workflow templates, and a crawl of our production build (371 HTML pages, 194 indexable).

Previous comparison: `docs/SEO_PLAN_AGENCY_TOOLKIT.md` (24 Nov). Since then we did steps 0–4 (brief, search capture, competitors, Canada-first plan) and the doorway clean-up.

## Already passing (from the build crawl)

- 0 duplicate titles, 0 duplicate descriptions, 0 descriptions under 70 characters.
- Every page has exactly one H1.
- 0 internal links pointing at redirected URLs.
- All 1,345 `<img>` tags have width and height (or are fill images in a sized box).
- Sitemap: 193 URLs, all indexable; 0 noindex pages in it. The one indexable page not listed (`/rigid-boxes/collapsible`) canonicals to `/collapsible-rigid-boxes` on purpose.
- Country pages: 164 of 191 noindex, follow; the 27 left have real local content (chapter 34, programmatic SEO).
- robots.txt names the sitemap and allows search and AI crawlers (chapter 37).
- Phone and email are the same in the site, schema and llms.txt (chapter 16).

## Missing: things I can do in the code

| # | Gap | Checklist | Fix | Effort |
|---|---|---|---|---|
| 1 | **No lead tracking in GA4.** The quote, project and contact forms send no `generate_lead` event, so there's no way to count leads from search. | Ch 5, 38 | Fire a GA4 event on successful submit (only after cookie consent). Also WhatsApp click events. | Small |
| 2 | **No author on blog posts.** Guides are credited to the company only. The labelling guides give compliance advice, which the book treats as needing a named author or reviewer and a review date. | Ch 10, 33 | Add "Written by / Reviewed by" with a real person page, once you give a name. Until then, show "The World of Packaging studio team" plus the review date we already store. | Small, needs a name |
| 3 | **FAQ and HowTo markup on 329 + 3 pages.** Google stopped showing FAQ rich results for most sites in 2023 and retired HowTo results. The markup does no harm, but the book says not to expect results from it. | Ch 12 | Keep FAQPage (AI tools still read it); remove the 3 HowTo blocks. | Small |
| 4 | **AI-crawler group in robots.txt doesn't repeat all the general rules** (`/cart`, `/checkout` missing). A crawler-specific group replaces the general one. | Ch 21 | Copy the same disallow list into both groups. | Tiny |
| 5 | **One title over 65 characters:** the Canada buying guide (76). | Ch 8 | Shorten the SEO title. | Tiny |
| 6 | **No URL map file** (`url-map.csv`: every URL, one target query, keep/merge/redirect). The overlap fixes were done by hand. | Ch 14, 20 | Generate it from the sitemap plus the Canada plan. | Medium |
| 7 | **No keyword universe or clusters file.** The Canada plan has 16 keyword groups but no `keyword-universe.csv` with sources. | Ch 14 | Build it from the 19 captured queries and the site's own pages; volumes stay blank until Search Console data arrives. | Medium |
| 8 | **No written topical map** (core vs outer topics, border list of what we don't cover). | Ch 17 | One page in `seo-research/strategy/`. | Medium |
| 9 | **No content briefs** for the priority pages. | Ch 18 | Briefs for the next 5 pages to write or improve. | Medium |
| 10 | **No LocalBusiness markup.** We have Organization with a Toronto address only. | Ch 31 | Add it once the address (or service-area decision) is confirmed, matching the Business Profile exactly. | Small, needs the address |

## Missing: things only you can do

| # | Gap | Checklist | Why it matters |
|---|---|---|---|
| 11 | **Domain still on the old GoDaddy site.** Decide hosting: domain stays at GoDaddy and DNS points to Vercel (recommended), or a GoDaddy plan that can run the site. | Ch 25, 27 | Nothing we've built is on theworldofpackaging.com yet. |
| 12 | **Search Console and Bing Webmaster Tools** not verified; no baseline. | Ch 5, 37, 38 | No data on what ranks; can't measure anything. |
| 13 | **GA4 ID not set** (`NEXT_PUBLIC_GA4_ID` is empty). | Ch 5 | No visitor or lead data. |
| 14 | **Google Business Profile, directories** not created. Text is ready in `seo-research/theworldofpackaging/offpage/directory-profiles.md`. | Ch 31 | Local rankings in Toronto and Canada. |
| 15 | **Real people and proof:** team page is placeholders, 10 case studies are noindex waiting for client approval, no reviews. | Ch 10 | The biggest trust gap for a B2B buyer. |
| 16 | **Street address or service-area decision**, and team size. | Ch 31 | Needed for the Business Profile, citations and LocalBusiness markup. |
| 17 | **Review process:** ask every client for a review after delivery, same request to everyone, nothing in return. | Ch 31 | Clutch and Google reviews. |

## Not relevant to us

Ecommerce feeds, news/Discover, hreflang (one English site), crawl budget and logs (under 400 pages), traffic-drop diagnosis (no traffic yet).

## Suggested order

1. You: hosting decision → DNS → Search Console + Bing → GA4 ID (items 11–13).
2. Me: lead tracking, robots fix, title fix, HowTo removal (items 1, 3, 4, 5). About an hour.
3. You: Business Profile, directories, address (14, 16).
4. Me: URL map, keyword universe, topical map, briefs (6–9), then LocalBusiness markup (10).
5. You + me: team page, case study approvals, author bylines (2, 15).
