# City Pages Plan

## Status, 31 December 2026

- 41 city pages are built: 13 in wave 1 and 28 for Tier 2 countries.
- All Tier 2 country pages have researched, sourced content. Tier 3 country pages were removed on the owner's decision; their URLs redirect to `/countries`.
- No city page, because local industry facts were too thin: Tel Aviv, Athens, Cairo, Nairobi, Accra. Add one only with new local sources.
- Next: the 37 remaining Tier 1 cities.
- Recheck before a new release: Argentina's bill to repeal the seal law, Colombia's draft ultra-processed label, Chile's review of packaging targets, Peru's small-pack octagon bill, Romania's packaging fees, Jordan's producer-responsibility start.

Goal: rank for searches like "packaging design Toronto" or "custom boxes Dubai" in Tier 1 and Tier 2 countries. Extends COUNTRY_PAGES_PLAN.md §1 and §4.9.

## 1. Scope and order

| Wave | Where | Pages | Start when |
|---|---|---|---|
| 0 | Page design (one sample city) | 1 | Now, after the homepage layout is approved |
| 1 | Main English-speaking markets: Toronto, Vancouver, Montreal, New York, Los Angeles, Miami, London, Manchester, Birmingham, Dubai, Abu Dhabi, Sydney, Melbourne | 13 | The sample design is approved |
| 2 | Remaining Tier 1 cities already listed in `countries.tier1.ts` | 37 | Wave 1 is indexed and gets impressions |
| 3 | Tier 2: one main city for each country that has demand | up to 38 | Wave 2 shows results |

The Tier 1 file already holds 50 cities, so waves 1 and 2 need no new list. City states (Singapore, Hong Kong) keep their country page only: a city page would compete with it.

## 2. URL and links

- `/countries/[country]/[city]`, e.g. `/countries/canada/toronto`.
- Country page links to its cities; each city links to its country, 3 nearby cities, 4 to 6 services and 2 guides.

## 3. Rule for publishing a page

A city page goes live only when all of these are filled with checked facts. Otherwise it is not built.

1. Keyword with real demand for that city (Search Console or a keyword tool).
2. Three local facts that change a packaging decision: main product industries there, nearest port or airport, and rules or language that apply in that state, province or emirate.
3. A local paragraph and 3 questions written for that city only.
4. Less than 60% shared text with any other city page (checked by script before each release).
5. No claim of a local office, address, client or review unless it is true. We say "we ship to {City}", not "located in {City}".

Why: Google treats sets of near-identical location pages as doorway pages, and that can lower the whole site. 33 of our Tier 2 country pages already share 75% or more of their text, so this set must be stronger.

## 3b. Unique content on every page (owner rule, 31 Dec 2026)

Applies to the whole site, not only to city pages. Swapping the place name is not unique content.

| Pages | Today | Work |
|---|---|---|
| 33 Tier 2 country pages | Rewritten with local industries, label rules, sources and own questions | Done |
| 131 Tier 3 country pages | Removed, redirect to /countries | Done |
| City pages | Not built | Only published when §3 is met |
| Everything else | No duplicate titles or descriptions (crawl of 377 pages, 31 Dec 2026) | Add body text to the check below |

Check: a script compares the body text of every pair of pages (header, footer and forms left out) and fails above 60%. It runs before each release. Facts come from official sources with a link and review date; a fact we cannot confirm is left out, not invented.

## 4. Page sections (design brief)

1. Hero: city name in very large type, one line, quote and WhatsApp buttons, photo of packaging for the city's main industry.
2. City facts as large numbers and short lines: currency, label language, port or airport, shipping route.
3. What brands in {City} make: 3 to 4 local industries, each linked to its service.
4. Label rules that apply there, with official source and review date.
5. How boxes get there: air or sea, flat or assembled.
6. Boxes that suit those industries (sideways rows from the homepage).
7. Local questions (3) plus general ones (2).
8. Nearby cities and the country page.
9. Large closing call to action.

Colours and fonts stay the same. Sections reuse the new homepage blocks, so all pages feel like one site.

## 5. Measurement

After each wave wait 4 weeks, then check in Search Console: pages indexed, impressions, clicks, and whether country pages lost traffic. Continue only if at least 70% of the wave is indexed.

## 6. Needed from the owner

- Shipping times by air and sea for wave 1 countries.
- Any real clients in these cities who agree to be named.
- Which of the wave 1 cities matter most for sales.
