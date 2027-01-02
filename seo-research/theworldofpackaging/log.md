
- 2026-11-24: Steps 0-3 done (brief, 12 seed queries captured via US-only web search, 22 competitors tiered). Step 4 partial: sitemaps blocked; needs browser crawl or Screaming Frog.
- 2026-11-24: Competitors split by market (Canada, USA): research/competitors/canada-vs-usa.md. QinPrinting is the page benchmark; thepackaging.ca dominates Canada. 19 queries total.

2026-12-29 | step 2 | Six gap queries checked; serp: web search, US only, no positions | research/serp/2026-12-29-outer-gaps.md
2026-12-29 | step 6 | Source context and full topical map in the agency CSV format; map_check.py: 0 errors. Remaining warnings: live URLs over two words per folder and 147 rows without demand evidence; URLs are not changed for form | strategy/source-context.md, strategy/topical-map.csv, strategy/topical-map.md, strategy/url-map.csv
2026-12-29 | step 9 | Topic-based related guides, buyer guides on four hubs, contact link in the footer | strategy/internal-links.md
2026-12-29 | step 10 | On-page audit of 377 URLs, nine issues fixed; crawl: seo-crawl.mjs and crawl_site.py, cap not reached; no Search Console export | audit/on-page-2026-12-29.md
2026-12-29 | decision | Rigid box cost guide gives no price figures | by: agency | why: vendor ranges conflict and the client has supplied no prices | instead of: quoting vendor ranges as typical | review: when the client gives prices
2026-12-29 | step 8 | Six guides written; batch_similarity.py on 12 related guides: 0 near-duplicates. Skipped: separate brief files, so draft_check.py was not run | src/content/blog/*.mdx
2026-12-29 | decision [RISK] | Open 164 country pages to Google (33 with 75%+ shared text, 131 without local labelling or market notes) | policy: Google spam policies, doorway abuse and scaled content | risk told to client: rankings of the whole site can drop, and weak pages compete for crawling with 103 pages still waiting | client chose: accepted | by: client | files: src/content/countries.ts (INDEX_ALL_COUNTRIES)
2026-12-29 | decision | Open the 10 work projects to Google; the "Sample project" badge stays until ownership is confirmed | by: client | why: client wants no page closed | instead of: noindex | files: src/app/work/[slug]/page.tsx, src/content/sitemapSections.ts | review: when clients confirm in writing
2026-12-29 | step 10 | Search Console read (data to 25 Dec): 101 indexed, 168 not indexed; sitemap resubmitted; indexing requested for 7 pages, daily quota reached | log.md
2027-01-02 | step 3 | One query, intent and question per URL; map checked against the build by scripts/topical-map.mjs | strategy/keywords.tsv, strategy/page-map.csv, strategy/topical-map.md
2027-01-02 | step 8 | Wave 1: eight pillar guides with sourced figures and worked examples; each hub has its own FAQs | src/content/pillars/*.mdx, src/content/hubs.ts
2027-01-02 | step 9 | New mega menu and phone menu from one data file; hub pages link up and down in their text | src/content/menu.ts, src/components/layout
2027-01-02 | decision [RISK] | Client wants 2,000+ words on every page | by: client | policy: Google has no preferred length; mass low-value text is scaled content abuse | agency: written in waves, longer only where there is new material; city pages last | strategy/topical-map.md
2027-01-02 | step 8 | Wave 2: 16 box style guides and 13 industry guides with own FAQs; compliance figures linked to FDA, EMA, CPSC, FTC, FAA and CCI pages, read through search extracts because several sites refused automated reading | src/content/pillars/{rigid,printed,industries}, src/content/industryFaqs.ts
2027-01-02 | step 8 | Wave 3a: 12 design service guides by format, 2,063 to 2,258 words, at most 23% shared phrases between any two; 38 design services remain | src/content/pillars/services, src/content/serviceGuides.ts
