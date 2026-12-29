# Internal link plan

- Date: 2026-12-29. Built from a crawl of 377 pages (cap not reached) and `strategy/topical-map.csv`.
- Rule labels: `[G]` Google, `[F]` practitioner model. "Three clicks" is a working limit, not a Google figure.

## Hub rules (built into the code)

| From | To | Where in the code |
|---|---|---|
| Home, header, footer | Hubs: design, boxes, rigid, printed, collapsible, industries, pricing, contact | `content/navigation.ts` |
| `/rigid-boxes`, `/printed-boxes`, `/pricing`, `/factory` | Three buyer guides each | `PAGE_GUIDES` in `content/linking.ts` |
| Box style page | Three guides, four related boxes, industries, services | `BOX_GUIDES`, `guidesForBox` |
| Design service | Guides, boxes, industry page, regions | `guidesForService` |
| Industry | Boxes, design service, guides | `guidesForIndustry` |
| Guide | Four related guides, its services, box styles, contextual links in the text | `relatedGuides`, the `.mdx` file |

## Anchor register (new cluster)

| Target | Main anchor | Variants |
|---|---|---|
| `/rigid-boxes` | custom rigid boxes | rigid boxes |
| `/blog/rigid-box-cost` | what a rigid box costs | rigid box cost, what sets the cost |
| `/blog/types-of-rigid-boxes` | types of rigid boxes | |
| `/blog/how-rigid-boxes-are-made` | how rigid boxes are made | |
| `/blog/packaging-moq-explained` | packaging MOQs | packaging minimums, minimum order |
| `/blog/e-flute-vs-b-flute` | E-flute vs B-flute | E-flute or B-flute board |
| `/blog/bilingual-packaging-design-canada` | bilingual packaging design | |

## Links added from existing guides

| Source | Target |
|---|---|
| packaging-cost-guide | rigid-box-cost, packaging-moq-explained |
| rigid-vs-folding-carton-boxes | types-of-rigid-boxes, how-rigid-boxes-are-made |
| choosing-board-thickness, unboxing-experience-design | e-flute-vs-b-flute |
| canadian-packaging-labelling-requirements, /countries/canada | bilingual-packaging-design-canada |
| choosing-custom-packaging-supplier-canada, custom-vs-stock-packaging | packaging-moq-explained |
| what-is-a-dieline | how-rigid-boxes-are-made |
| luxury-packaging-what-makes-premium-work | types-of-rigid-boxes |
