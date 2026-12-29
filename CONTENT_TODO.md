# Content to replace before launch

Everything below is a placeholder, an example figure, or wording that needs checking. Nothing here is shown on the site as a confirmed fact: placeholders are labelled on the page ("Sample project", "Placeholder", "TBC", "Example prices", "Example only", "To verify", "Template · legal review needed").

Find them in code with `grep -rn "TODO" src` and `grep -rn "placeholder: true" src`.

## 1. Company details: `src/config/site.ts`

Changing these updates the header, utility bar, footer, contact page, metadata, OG images and JSON-LD everywhere.

- [ ] `url` (or `NEXT_PUBLIC_SITE_URL` in `.env`): confirm the domain and TLD
- [ ] `address` (street and postal code) and `hours`: confirm. Set: email info@theworldofpackaging.com, WhatsApp and phone +1 (647) 559-3900.
- [ ] `facts.yearsExperience` (15) drives every "15+ years" on the site: confirm.
- [ ] About page timeline (`milestones` in `src/content/company.ts`): five placeholder milestones with no years. Add the real years and wording, then remove `placeholder: true`.
- [ ] `socials`: Instagram, LinkedIn, Facebook, Pinterest, Behance (empty links stay hidden)
- [ ] `facts.printedMoq`: printed box minimum (pages say "On quote" until set; also update `MOQ.printed` in `src/lib/pricing.ts`)
- [ ] `facts.rigidLeadTime`, `facts.printedLeadTime`: e.g. "3–4 weeks" (pages say "Confirmed with your quote" until set)
- [ ] `QUOTE_REPLY_HOURS` (24) and `facts.firstConceptHours` (48): confirm
- [ ] `currency.rates`: display exchange rates for the configurator
- [x] Logo: brand mark in `public/brand/` (logo-mark.svg, icons), used by `src/components/ui/Logo.tsx`, the favicons, manifest and OG images

## 2. Prices and rates

- [ ] `src/content/pricing.ts`: `designTiers` (Basic/Standard/Premium) and `designPricing` (Label, Box, Range, Brand + packaging). All show "Get a quote" while null.
- [ ] `src/content/designServices.*.ts`: optional `priceFrom` and `turnaround` per design service
- [ ] Confirm the wording "Design fee credited when we manufacture your order" (`designFeeNote` in `src/content/pricing.ts`)

- [ ] `src/lib/pricing.ts` → `RATES`: every unit, finish, insert, tooling and freight rate. Set `ratesConfirmed: true` to remove the "Example prices" labels (configurator, pricing).
- [ ] `src/content/rigidStyles.ts` / `printedStyles.ts` → `priceTiers[].unitUsd`
- [ ] `src/content/agencyServices.ts` → `priceFrom` for the 6 service pages (shows "Quoted per project")
- [ ] `src/content/packages.ts` → `priceFrom` for Box Ready, Launch and Full System
- [ ] `src/content/shipping.ts` → freight slider example figures (box size, boxes per carton)
- [ ] `src/lib/schemas.ts` → budget bands in the project form
- [ ] Payment terms (deposit / balance / methods): FAQ "How do I pay?" in `src/content/faqs.ts` and `/packages`

## 3. Placeholder records (`placeholder: true`)

- [ ] `src/content/testimonials.ts`: 3 placeholder quotes, **hidden** until real ones are added (homepage then shows them beside the FAQ). Use real quotes with written permission.
- [ ] Client logos: the homepage strip now lists what we make (`WhatWeMake` in `src/components/home/HomeSections.tsx`). Swap in real client logos with permission.
- [ ] `src/content/company.ts`:
  - [ ] `team`: 4 role placeholders (names, photos, bios)
  - [ ] `machines`: generic machine types; add make, model and format
  - [ ] `companyNumbers`: 4 "TBC" figures on `/about`
  - [ ] `story`: the "Who we are" text on `/about`
  - [ ] `capacityNote`: real capacity on `/factory`

## Confirm ownership before publishing

All 10 case studies are `placeholder: true`: they show a "Sample project" badge, are noindex and stay out of the sitemap. Confirm in writing that each is our project (and the client agrees to be named), then set `placeholder: false` in `src/content/caseStudies.ts`.

- [ ] United Gift Club
- [ ] Springwater Soaps
- [ ] Hip Hip! Coffee
- [ ] Barker's Secret
- [ ] Olivia Boutique
- [ ] Fruits & Berries
- [ ] Crampless Tea
- [ ] Mr. Negative
- [ ] Submersible
- [ ] Wild Flowers

## Case studies – confirm with team

All 10 are live in `src/content/caseStudies.ts` (placeholder: false). For each, confirm: year, services delivered (we design/print/manufacture?), client permission to show the work, a client quote, approved results figures, and 2–4 more gallery photos (most have only one).

- [ ] **United Gift Club** (`/work/united-gift-club-magnetic-gift-box`): year, services, permission, client quote, results, extra photos
- [ ] **Springwater Soaps** (`/work/springwater-soaps-window-cartons`): year, services, permission, client quote, results, extra photos
- [ ] **Hip Hip! Coffee (Radical Toast, Café Fugaz): confirm the brand name** (`/work/hip-hip-coffee-pouches`): year, services, permission, client quote, results, extra photos
- [ ] **Barker's Secret** (`/work/barkers-secret-handmade-soap-packaging`): year, services, permission, client quote, results, extra photos
- [ ] **Olivia Boutique** (`/work/olivia-boutique-kraft-box-sleeve`): year, services, permission, client quote, results, extra photos
- [ ] **Fruits & Berries** (`/work/fruits-and-berries-candle-tube`): year, services, permission, client quote, results, extra photos
- [ ] **Crampless Tea** (`/work/crampless-tea-kraft-packaging`): year, services, permission, client quote, results, extra photos
- [ ] **Mr. Negative** (`/work/mr-negative-film-box-cartons`): year, services, permission, client quote, results, extra photos
- [ ] **Submersible: confirm the brand name and product** (`/work/submersible-mailer-unboxing`): year, services, permission, client quote, results, extra photos
- [ ] **Wild Flowers: confirm the brand name (small logo unreadable)** (`/work/wild-flowers-floral-gift-box`): year, services, permission, client quote, results, extra photos
- [ ] Two more photos are ready to add if approved: the Gruposeripafer shopping bag and the chilli chocolate retail display (skipped for now).
- [ ] No photo yet for: lid-and-base navy/gold box, beverage bottle labels, shopping bag.

## 4. Wording to verify

- [ ] Regulatory notes on the 47 packaging design pages (`categoryNotes` marked `TODO verify` in `src/content/designServices.*.ts`)
- [ ] Amazon image and packaging rules on `/services/amazon-packaging-and-listing-images` and `/packaging-design/amazon-ecommerce-packaging-design`

- [ ] Sustainability: `sustainability` in `src/content/company.ts` (`/factory`), recycled/FSC card and FAQ in `src/content/optionPages.ts` (`/materials`), FAQ in `src/content/faqs.ts`
- [ ] Industry compliance notes: `COMPLIANCE_NOTE` in `src/content/industries.ts` (dashed "To verify" card on every industry page)
- [ ] CBD: "Child-resistant options on request" in `src/content/industryDetails.ts`. Remove if not offered.
- [ ] Shipping and customs: delivered-duty-paid availability (`/shipping` FAQs). Have a customs broker review.
- [ ] Production lead time FAQs in `src/content/boxDetails.ts`
- [ ] Privacy policy and terms (`/privacy`, `/terms`): template text, needs legal review; set the "Last updated" date
- [ ] Blog publish dates for all 9 articles in `src/content/blog/posts.ts`

## 4b. Compliance guides (verify before launch)

- [ ] Have a qualified regulatory adviser review all 13 compliance guides in `src/content/blog/` (listed in `src/content/blog/compliancePosts.ts`). Each shows "Last reviewed: 28 October 2026"; update `REVIEWED` after the check.
- [ ] Re-check fast-moving topics every 6 months: CBD (US/UK/EU), MoCRA fragrance allergens, EU fragrance allergen list, sunscreen rules, EU green claims and packaging regulation, UK EPR.
- [ ] Confirm source links still work.

## 4c. Country pages (verify before launch)

- [ ] `src/content/countries.tier1.ts`: have a local adviser check the labelling summary, key points and authority for each of the 20 Tier 1 countries (all marked "Last reviewed: 28 October 2026"). Gulf pages (Kuwait, Qatar, Oman, Bahrain) cite only the GSO site; add each country's own authority link once confirmed.
- [ ] Confirm every official source link opens.
- [ ] Confirm region shipping ranges with shipping agent (`shippingByRegion` in `src/config/site.ts`). Per-country `shipping.air` / `shipping.sea` override them when added.
- [ ] `shipping.incoterms` per country (e.g. EXW, FOB, DDP): confirm which terms we offer.
- [ ] City notes: confirm the port and hub notes.
- [ ] City pages (`/countries/[slug]/[city]`, plan phase 2) are not built. Tier 1 city cards have no links for now; add pages only with genuinely local content.
- [ ] `src/content/countries.tier2.ts`: 40 Tier 2 countries. Have a local adviser check each labelling summary and key points, especially fast-changing rules: front-of-pack warnings (Mexico, Chile, Colombia, Argentina, Peru, Brazil, Israel, Sri Lanka), halal phase-in (Indonesia), China import labelling, India Legal Metrology.
- [ ] Tier 2 source links point to each authority's home page; confirm they open and add deeper guidance links where useful.
- [ ] `src/content/countries.tier3.ts`: 131 Tier 3 countries are live but **noindex, follow** and out of the sitemap, by design. A page becomes indexable once its labelling authority, an editorial market note and an air or sea shipping time are filled in (see `isIndexable` in `src/content/countries.ts`). Fill those per country, with a local adviser for the authority.
- [ ] Tier 3 currencies and official languages: spot-check before launch (e.g. Bulgaria now uses the euro; Zimbabwe uses ZiG).
- [ ] Excluded countries: North Korea, Iran, Syria, Cuba, Russia and Belarus have no page, pending an export and sanctions check. Add them only if you can legally ship there.

## 5. Media

- [ ] Confirm licence (e.g. Unsplash free licence) for all stock photos in public/images. Stock files are listed as `STOCK` in `src/content/photos.ts`: generic category visuals, never shown as our work, never on /work or testimonials. Blog covers use `STOCK` only.
  - Batch 1 (images.rar): 22 photos plus 3 extras (serum pump bottle, dropper bottle + carton, gel cleanser tube).
  - Batch 2 (Images 2.rar): 15 main photos (`STOCK`, "Batch 2") and 7 secondary photos (`SECONDARY`).
  - Batch 3 (portfolio images.rar): 33 main photos (`STOCK`, "Batch 3") and 3 secondary photos. Not used: 25c36eaa and its duplicate 6cf25526 (MISSHA, a well-known retail brand).
  - Batch 4 (Unsplash licence, 2026-12-29): `rigid/kraft-drawer-box-tea-open` https://unsplash.com/photos/olOpCuDgWm0, `rigid/kraft-drawer-box-tea-sachet` https://unsplash.com/photos/8yiBxsbTbDE, `rigid/round-drawer-box-top-window` https://unsplash.com/photos/iBjjuCzCOlQ, `rigid/book-style-chocolate-box` https://unsplash.com/photos/2TN8bSoWWeA, `rigid/book-style-box-opening` https://unsplash.com/photos/zFQsYBQDXM8, `rigid/shoulder-neck-box-black-gold` https://unsplash.com/photos/cx1ZhZ-T3Uw, `rigid/shoulder-neck-box-white-gold` https://unsplash.com/photos/G4Ozv0yB2KY, `rigid/shoulder-neck-perfume-box-open` https://unsplash.com/photos/7RFCZTuZDSI, `printed/white-pillow-boxes` https://unsplash.com/photos/txp3QmEfIMI, `printed/pillow-box-ribbon` https://unsplash.com/photos/e-tX3uIby-g, `printed/shipping-box-orange-tape` https://unsplash.com/photos/_My6Tbu09ks, `printed/shipping-box-open-flaps` https://unsplash.com/photos/HSxsGeMLlO4, `printed/shipping-boxes-blank-labels` https://unsplash.com/photos/jpQs15STZZ4, `printed/gable-box-mooncake` https://unsplash.com/photos/esYD6Fi3exY, `design/embossed-white-cover` https://unsplash.com/photos/6cfzNWD_KUo, `industries/black-watch-gift-box` https://unsplash.com/photos/FheUCRSbizY, `industries/gold-watch-blue-box` https://unsplash.com/photos/nJaRLGPIQu4, `industries/heart-necklace-gift-box` https://unsplash.com/photos/RgHogkW83sI, `industries/origami-earrings-gift-box` https://unsplash.com/photos/O9L3JP4IwUU, `industries/kraft-shoe-box-loafers` https://unsplash.com/photos/ByzXiwjy-XY, `industries/dog-treat-pouch` https://unsplash.com/photos/vYdNB9hatHo, `industries/baby-care-packs-toys` https://unsplash.com/photos/KhSEPeCd9v4. Small brand names are legible on some (tea drawer box, perfume box, book cover, dog treats, mooncake box, earrings).

### Third-party brands visible — review before launch

Secondary gallery images (`SECONDARY` in `src/content/photos.ts`, 1200px only, late gallery positions). Replace or remove before launch if the brands are a concern:

- Not used: 3840d29d (near-duplicate of 33c82016; looked like a repeat in the same gallery).
- [ ] 860ab0b4 red retail wall of coffee bags → `design-retail-packaging-design-6`, `printed-display-gallery-6`
- [ ] 2c7f42b7 pickle jars on a shelf → `design-food-packaging-design-6`, `design-jar-label-design-6`
- [ ] 94fc47a0 coffee bags at a café → `design-retail-packaging-design-4`
- [ ] a22a7b83 board game boxes → `rigid-lid-and-base-gallery-6`, `design-toy-game-packaging-design-6`
- [ ] e034a499 tech product box → `design-electronics-packaging-design-6`
- [ ] 3a1564f5 models holding hair products → `design-hair-care-packaging-design-6`
- [ ] cfbee137 perfume bottle (Chloé, famous brand) → `design-perfume-fragrance-packaging-design-6`
- [ ] 46c18189 printed gift tag (advertises another packaging company, customerbox.ir) → `design-gift-box-pr-kit-design-6`
- [ ] 9b03e0d8 cream tubes + carton (Huxley): original file needed again; planned for tube packaging and cosmetic packaging galleries
- [ ] 5c978555 pink cookie box (retail bakery brand) → `design-bakery-confectionery-packaging-design-6`
- [ ] f1b3bdff row of coconut water cartons (beverage brand) → `design-beverage-packaging-design-6`
- [ ] 8fa2bed0 pile of sweet wrappers (confectionery brand) → `design-bakery-confectionery-packaging-design-5`
- [ ] df2d0b72 CBD tinctures and cartons (a real CBD brand is legible) → `design-cbd-packaging-design-4` (main batch, but please review)

- [ ] Real photos still needed (these places show an illustration, no fitting photo exists): collapsible rigid box (flat, walls up, assembled; until then a magnetic rigid box photo stands in for the assembled box, and the step-by-step diagram on `/collapsible-rigid-boxes` stays) and a spot UV close-up (plain blue card on the homepage). A clearer rigid window box photo would also help.
- [ ] Real factory photos (cutting, printing press, wrapping, corners, inserts, QC). The gallery on `/factory` stays hidden until `factory-*` slots have photos.
- [ ] Closer category photos: pharmaceutical, household and toy pages show the same packaging format from other categories.
- [ ] Optional: a 5–8 s muted video loop for the homepage hero (`home-hero` supports `video`)

## 6. Integrations (not connected yet)

- [x] Form delivery: Resend email + Google Sheet via `src/lib/leads.ts` (setup in `docs/LEADS_SETUP.md`). Optional later: a CRM.
- [ ] Artwork uploads in the quote builder record file names only. Real uploads need storage (e.g. Vercel Blob or S3).
- [ ] Rate limiting in `src/lib/rateLimit.ts` is in-memory per server instance. Move to a shared store (e.g. Upstash Redis) if spam appears.
- [ ] Newsletter: connect an email list provider.
- [ ] Checkout (`/checkout`) records an order request only; no payment provider is connected.
- [ ] GA4: set `NEXT_PUBLIC_GA4_ID` in `.env` (loads only after the visitor clicks Accept).
- [ ] Optional chat widget: set `NEXT_PUBLIC_CHAT_WIDGET_SRC` (also loads only after Accept).
- [ ] OG images use a system sans-serif. Optionally load the Space Grotesk TTF in `src/lib/og.tsx`.

## Company history and clients

- [ ] Get logo permission from Hansol Pharmaceutical and Royal Laboratories (then add the logo file and set `logoApproved: true` in `site.clients`)
- [ ] Add more client names to `site.clients` in `src/config/site.ts`

## SEO, GEO and AEO work (2026-10-30): facts to confirm

These appear on the site, in schema and in `/llms.txt`. Each comes from `src/config/site.ts` or a content file, so one edit updates everywhere.

- [ ] **"Ships to 190+ countries":** used in the company facts, `/llms.txt`, the footer and the utility bar. Confirm you're happy to state it.
- [ ] **"First concepts usually within 48 hours":** `facts.firstConceptHours`. Used in answer paragraphs, key facts and `/llms-full.txt`.
- [ ] **Factory address:** `site.address` is empty, so Organization schema has country only. Add it for Google Business Profile and NAP consistency (see `GEO_CHECKLIST.md`).
- [ ] **Social profile URLs:** `site.socials` are empty, so there's no `sameAs` in schema. Fill them in once the profiles exist.
- [ ] **Search engine verification codes:** set `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION`, `NEXT_PUBLIC_BING_SITE_VERIFICATION` and `INDEXNOW_KEY` on Vercel.
- [ ] **Named author for guides (optional):** guides credit "the packaging team at The World of Packaging". Give a name and role if you want a named expert in Article schema and on the page.
- [ ] **Glossary wording** (`src/content/glossary.ts`, 48 terms): general industry definitions. Review the shipping terms (DDP, FOB, EXW) and the "MOQ 500" line.
- [ ] **Answer paragraphs** (`src/content/answers.ts`): built from each page's own copy plus `site.ts` facts. Spot-check a few box, industry and country pages.
- [ ] **Shared FAQs:** box, industry and design pages share some FAQs from common lists. Making every page's FAQs unique is a later content task (see `audit/PHASE2_REPORT.md`).
