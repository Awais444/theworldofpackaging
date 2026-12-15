# Topical map: The World of Packaging

Date: 2026-12-08. Built from `strategy/keyword-clusters.md` and the site as built.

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

## Gaps (new pages worth writing, in order)

| # | Topic | Section | Main query | Links to | Reason |
|---|---|---|---|---|---|
| 1 | Rigid box pricing explained (what drives cost: board, wrap, finishes, quantity) | outer | rigid box price / how much do rigid boxes cost | `/rigid-boxes`, `/pricing` | Price questions sit before every quote; no guide is specific to rigid boxes |
| 2 | Bilingual packaging design (how to lay out English and French) | outer | bilingual packaging design canada | `/countries/canada`, label design | Design-side companion to the labelling rules guide |
| 3 | Gift boxes and PR kits for Canadian brands | core (industry) | custom gift boxes canada | `/industries/gifts-pr-kits` | "Rigid gift boxes Ontario" is in the captures; strengthen the existing page rather than a new URL |
| 4 | Shipping boxes into the US from Canada | outer | — (confirm demand first) | `/shipping`, `/countries/united-states` | Many Canadian brands sell in the US; wait for Search Console |

## Wave plan

- **Wave 1 (done Nov 2026):** core rigid pages, Canada page, two Canada guides, hub answer intros.
- **Wave 2 (now):** content briefs for the 5 priority pages (`briefs/`), cannibalisation fixes from the URL map.
- **Wave 3 (after Search Console, about 4–6 weeks after DNS):** gaps 1–2, then re-rank by impressions.
