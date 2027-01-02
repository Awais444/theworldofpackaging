# Topical map: The World of Packaging

Date: 2026-12-08, updated 2026-12-29. Full page list: `topical-map.csv` (177 rows: 122 core, 55 outer), checked with the agency `map_check.py`: 0 errors. Built from `strategy/keyword-clusters.md` and the site as built.

## The three sentences

- **Source context:** a packaging design studio and printing press in Toronto that designs packaging and makes rigid and printed boxes, labels and pouches, from 500 units.
- **Central entity:** custom packaging (boxes, labels, pouches) for consumer-product brands.
- **Central search intent:** a brand owner wants packaging designed and made, and needs to know what to order, what it costs and who can make it.

## Border list (topics we stay out of)

Industrial and bulk corrugated shipping supplies; packaging machinery; plastic and glass containers (we design labels for them, we don't make them); food-safety and regulatory consulting (we lay out the text the client supplies); generic marketing and web design; packaging industry news.

## Core section (money pages: what the business sells)

| Entity | Main attribute or angle | Main query | URL | Status |
|---|---|---|---|---|
| Rigid box | definition, styles, MOQ, Canada ordering | custom rigid boxes | `/rigid-boxes` | live |
| Collapsible rigid box | ships flat, freight saving | collapsible rigid boxes | `/collapsible-rigid-boxes` | live |
| Rigid box styles (8) | each style | custom magnetic closure boxes, etc. | `/rigid-boxes/*` | live |
| Printed box | materials, print, styles | custom printed boxes | `/printed-boxes` | live |
| Printed box styles (8) | each style | custom mailer boxes, etc. | `/printed-boxes/*` | live |
| Packaging design service | what's included, process | packaging design services | `/packaging-design` | live |
| Design by product / format (40+) | product-specific design | X packaging design | `/packaging-design/*` | live |
| Brand identity, logo | design service | brand identity design | `/services/*` | live |
| Industry packaging (13) | recommended boxes per industry | custom X boxes | `/industries/*` | live |
| Price and MOQ | design fees, box pricing logic | packaging cost / minimum order | `/pricing`, `/packages` | live |
| Materials, finishes, inserts | options and when to use them | box finishes, EVA insert | `/materials`, `/finishes`, `/inserts` | live |
| Canada (home market) | bilingual, delivery, Toronto | custom packaging canada / toronto | `/countries/canada` | live |
| Key export markets (26) | local labelling, shipping | packaging design USA, UK… | `/countries/*` (indexable set) | live |

## Outer section (supporting guides: each links to a core page)

| Topic | Links to core page | Why | URL | Status |
|---|---|---|---|---|
| Canadian labelling rules | `/countries/canada`, `/packaging-design/label-design` | Bilingual layout is a design job we do | blog | live |
| Choosing a supplier in Canada | `/rigid-boxes`, `/get-a-quote` | Buyer at decision stage | blog | live |
| Collapsible rigid boxes explained | `/collapsible-rigid-boxes` | Explains the core difference | blog | live |
| Rigid vs folding carton | `/rigid-boxes`, `/printed-boxes` | Choice between the two families | blog | live |
| Board thickness, finishes, inserts guides | `/materials`, `/finishes`, `/inserts` | Option decisions | blog | live |
| Packaging cost, design cost | `/pricing` | Price questions before a quote | blog | live |
| Label rules: US, UK, EU, cosmetics, supplements, CBD, alcohol | label design, industry pages | Compliance layout | blog | live |
| Dieline, box size, print-ready files, Pantone vs CMYK | `/packaging-design/structural-dieline-design` | Artwork preparation | blog | live |

## Clusters: core page and its supporting guides

| Core page | Guides that support it |
|---|---|
| `/rigid-boxes` and styles | types of rigid boxes, rigid box cost, how rigid boxes are made, rigid vs folding carton, board thickness, EVA vs card inserts, luxury packaging |
| `/collapsible-rigid-boxes` | collapsible explained, shipping rigid boxes internationally, rigid box cost |
| `/printed-boxes` and styles | E-flute vs B-flute, box size, dieline, print-ready files, Pantone vs CMYK, Amazon FBA, unboxing |
| `/packaging-design` and services | design process, brief, design cost, ideas, mistakes, typography, colour, redesign, shelf impact |
| `/packaging-design/label-design`, industries | label rules (Canada, US, UK, EU), bilingual design, INCI, SPF, supplement facts, CBD, alcohol, barcodes, net weight |
| `/pricing` | packaging cost guide, rigid box cost, MOQ explained, custom vs stock |
| `/countries/canada` | Canadian labelling rules, bilingual design, choosing a supplier in Canada |

## Gaps closed on 2026-12-29

| Page | Main query | Core page it supports |
|---|---|---|
| `/blog/rigid-box-cost` | rigid box cost | `/rigid-boxes`, `/pricing` |
| `/blog/types-of-rigid-boxes` | types of rigid boxes | `/rigid-boxes/*` |
| `/blog/how-rigid-boxes-are-made` | how rigid boxes are made | `/factory`, `/rigid-boxes` |
| `/blog/packaging-moq-explained` | packaging MOQ | `/pricing` |
| `/blog/e-flute-vs-b-flute` | e flute vs b flute | `/printed-boxes/mailer`, `/printed-boxes/shipping` |
| `/blog/bilingual-packaging-design-canada` | bilingual packaging design | `/countries/canada`, label design |

Demand evidence: competitors have dedicated pages for each (`research/serp/2026-12-29-outer-gaps.md`). Volumes are unavailable.

## Gaps left open

| Topic | Why it waits |
|---|---|
| Custom gift boxes Canada | Strengthen `/industries/gifts-pr-kits`; a new URL would compete with it |
| Shipping boxes from Canada to the US | Needs confirmed duty and transit facts, and Search Console demand |
| Real price examples | Needs the client's prices |
| Factory proof: photos, machine list, capacity, named people | Needs the client. This is the strongest thing competitors cannot copy |

## Content architecture (2027-01-02)

One query and one intent per URL: `strategy/keywords.tsv` (written by hand). `node scripts/topical-map.mjs` reads the last build and writes `strategy/page-map.csv`: cluster, pillar, query, intent, title, H1 and real contextual links for every indexable page. It fails when two pages share a query, title or H1, when a pillar and its page do not link to each other, when a page has no contextual link in, or when a header menu link has no page.

| Pillar | Angle that no other page repeats | Guides that go deeper |
|---|---|---|
| `/boxes` | Choosing between box families | packaging-cost-guide, glossary |
| `/rigid-boxes` | Specifying a rigid box: weight, sizing sum, spec sheet, artwork, arrival check | types, cost, how they are made |
| `/printed-boxes` | Paperboard or corrugated, strength ratings, order size | e-flute-vs-b-flute, MOQ, print-ready files |
| `/collapsible-rigid-boxes` | Worked freight sum, landed cost, assembly | collapsible explained |
| `/materials` | Board by weight, grain, how wraps wear | choosing-board-thickness |
| `/finishes` | File limits, finish by purpose, board compatibility | box-finishes-explained |
| `/inserts` | The insert's job, measuring, worked inserts | eva-vs-card-inserts |
| `/packaging-design` | Which service, brief, who does what, judging a concept | process, cost, brief |

Box style pages cover one structure: how it is made, fit, sizing, artwork, limits. Industry pages cover the box for one product: format table, protection, transport and text space. How the pack should look belongs to `/packaging-design/*`, so the two never answer the same query.

### Page length

The owner asked for 2,000+ words on every page. Google states that it has no preferred word count `[G]`, and the toolkit treats length as a result of covering the topic. Working rule: pages that answer a buying decision are written to 2,000+ words of their own material, in waves. Form, contact and legal pages stay short.

| Wave | Pages | Status |
|---|---|---|
| 1 | 8 pillars above | written 2027-01-02 |
| 2 | 16 box style pages (the collapsible style points to its landing page), 13 industry pages | written 2027-01-02 |
| 3a | 12 design services by format (boxes, labels, pouches, tubes, cans, bags, sleeves, displays, shoe boxes) | written 2027-01-02 |
| 3b | 38 design services by product and by service | next, starting with the short pages that resemble each other most |
| 4 | Guides under 2,000 words, company pages | |
| 5 | 101 country and city pages | only with new local facts per page `[RISK]` scaled content |

## Limits of this map

- 147 rows have no recorded search demand. They are live pages, so they stay; Search Console should decide which to improve, merge or drop.
- Topical authority is a practitioner model `[F]`. Google does not confirm a score for it. No ranking is promised.

## Wave plan

- **Wave 1 (Nov 2026):** core rigid pages, Canada page, two Canada guides. Done.
- **Wave 2 (Dec 2026):** cannibalisation fixes, ideas guide, the six guides above, on-page fixes. Written; live after the next upload to GoDaddy.
- **Wave 3 (4 to 6 weeks after that upload):** export Search Console queries, then improve pages at positions 5 to 20 before writing anything new.
