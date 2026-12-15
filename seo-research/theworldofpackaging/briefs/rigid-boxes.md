# Custom rigid boxes (H1 today: "Rigid boxes built to be kept")

- URL: `/rigid-boxes` (exists; improve)
- Map row: core, cluster 1 "custom rigid boxes", category hub, wave 2
- Canonical query and variants: custom rigid boxes; custom rigid boxes canada; rigid gift boxes ontario; luxury boxes toronto; setup box; what is a rigid box
- Intent and next step: commercial; pick a style, then get a quote
- Source context angle: the studio makes rigid boxes itself and designs them, from 500 units, with a Toronto team
- Reason the page exists: the hub every rigid style page hangs from, and the main page for "custom rigid boxes"

## Title and meta

- Title: `Custom Rigid Boxes, From 500 Units | The World of Packaging` (keep under 60 characters before the brand)
- Meta: `Custom rigid boxes in 8 styles, made in our own factory from 500 units. Magnetic, lid and base, drawer, collapsible. Free design support. Quote in 24 hours.` (check the 24-hour claim with the client)

## Outline

| Level | Heading | Question it answers | First sentence must state |
|---|---|---|---|
| H1 | Custom rigid boxes | What is this page? | (answer intro, live) A rigid box is greyboard 1.5–3 mm wrapped in paper; 8 styles; MOQ 500 |
| H2 | Rigid box styles | Which style fits my product? | The 8 styles and the one-line use of each |
| H2 | What a rigid box is made of | Board, wrap, finishes? | Greyboard thickness range, wrap papers, common finishes |
| H2 | How much rigid boxes cost | What drives price? | The 4 drivers (size, board, finishes, quantity); prices quoted per project |
| H2 | Minimum order and lead time | Can I order 500? How long? | MOQ 500 per design; lead time confirmed with the quote |
| H2 | Ordering from Canada | (live section) | Toronto studio, CAD, delivery anywhere in Canada |
| H2 | Rigid vs folding carton | Do I need rigid? | When a folding carton is the better buy, link to the guide |
| H2 | FAQ | — | — |
| H2 (border) | Next step | — | Get a quote / configurator |

- Reason for this order: buyers choose a style first, then check material, price and MOQ; Canada and comparison are supporting.

## Must cover (table stakes, from `research/competitors/canada-vs-usa.md`)

- One card per style with a link; board and wrap; finishes list; MOQ stated; quote form; sample/proof policy.

## Add (what competitors lack)

- Honest "when not to use a rigid box" section (link to rigid vs folding carton).
- Photo of real rigid boxes from the factory, with permission: **client to supply**.
- Real lead-time range: **client to supply** (today "confirmed with your quote").

## Questions to answer

- What is the difference between a rigid box and a folding carton?
- What thickness of greyboard do you use?
- Can I get a sample before production? (we offer digital proof and 3D mockup, no physical sample)
- Do you ship rigid boxes flat? (only collapsible)

## Entities and attributes

| Entity | Attribute | Value | Source |
|---|---|---|---|
| Rigid box | board | greyboard 1.5–3 mm | site content |
| Rigid box | MOQ | 500 per design | `site.ts` |
| Rigid box | lead time | client to supply | — |
| Rigid box | price | quoted per project | `site.ts` |

## Client inputs needed

- [ ] 3–6 photos of finished rigid boxes (permission to show)
- [ ] Typical lead time range
- [ ] Confirm "reply within 24 hours"

## Internal links

| Direction | Page | Anchor | Placement |
|---|---|---|---|
| In | `/` | custom rigid boxes | Homepage box tabs (exists) |
| In | `/blog/rigid-vs-folding-carton-boxes` | custom rigid boxes | First mention in body |
| Out | `/blog/rigid-vs-folding-carton-boxes` | rigid vs folding carton | New comparison H2 |
| Out | `/pricing` | how we price boxes | Cost H2 |

## Schema

- CollectionPage (live), FAQPage (live), BreadcrumbList (live).

## Quality gates

- [ ] Outline read alone tells the story in order.
- [ ] Every number is from `site.ts` or marked client to supply.
- [ ] No invented prices or lead times.
