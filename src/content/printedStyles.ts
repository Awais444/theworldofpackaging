import { site } from "@/config/site";
import type { IllustrationKey } from "@/components/illustrations";
import type { Faq, PriceTier } from "./rigidStyles";

export type PrintedStyle = {
  slug: string;
  name: string;
  short: string;
  summary: string;
  description: string;
  /** null until confirmed (site.facts.printedMoq). */
  moq: number | null;
  materials: string[];
  print: string[];
  finishes: string[];
  industries: string[];
  priceTiers: PriceTier[];
  illustration: IllustrationKey;
  mediaSlots: string[];
  faqs: Faq[];
};

const PRINT = ["CMYK", "Pantone spot", "Inside print", "Outside print"];
const FINISHES = ["Matt or gloss lamination", "Spot UV", "Hot foil blocking", "Embossing", "Soft-touch lamination"];
const TIERS: PriceTier[] = [500, 1000, 2500, 5000, 10000].map((qty) => ({ qty, unitUsd: null })); // TODO

const slots = (slug: string) => [`printed-${slug}-hero`, ...Array.from({ length: 6 }, (_, i) => `printed-${slug}-gallery-${i + 1}`)];

export const printedCommonFaqs: Faq[] = [
  {
    q: "What is the minimum order for printed boxes?",
    a: site.facts.printedMoq
      ? `${site.facts.printedMoq} boxes per design.`
      : "It depends on the style and print method. We confirm the minimum with your quote.",
  },
  {
    q: "Do you check my artwork?",
    a: "Every file goes through pre-press: bleed, safe area, fold positions, colour mode and resolution. We flag problems before anything is printed.",
  },
];

export const printedStyles: PrintedStyle[] = [
  {
    slug: "mailer",
    name: "Mailer Box",
    short: "Mailer",
    summary: "Roll-end tuck-front mailer in corrugated board. Ships on its own and opens like a gift.",
    description:
      "The standard e-commerce and subscription box. Double-walled sides and a tuck-in lid make it strong without tape, and printing inside turns the unboxing into part of the brand.",
    moq: site.facts.printedMoq,
    materials: ["E-flute corrugated", "B-flute corrugated", "Kraft board"],
    print: PRINT,
    finishes: FINISHES,
    industries: ["apparel", "cosmetics", "supplements", "cbd", "candles"],
    priceTiers: TIERS,
    illustration: "mailer-box",
    mediaSlots: slots("mailer"),
    faqs: [{ q: "Can mailers go through the post without an outer box?", a: "Yes, in E- or B-flute they are built to ship as they are." },
      { q: "How much weight can a mailer carry?", a: "In E-flute, up to about 2 kg is comfortable for a medium size. For heavier goods, or a box longer than 350 mm, we suggest B-flute. Above 5 kg a shipping carton is the better structure." },
      { q: "Can I post a mailer without tape?", a: "It holds shut by itself, and we still advise one strip of tape or a seal for the journey, because sorting belts can pull at the front flap." }],
  },
  {
    slug: "tuck-end",
    name: "Tuck End Box",
    short: "Tuck end",
    summary: "Folding carton with tuck flaps at each end. The workhorse of retail shelves.",
    description:
      "Reverse tuck or straight tuck, glued on one side and shipped flat. Ideal for cosmetics, supplements and anything sold on a shelf or a peg.",
    moq: site.facts.printedMoq,
    materials: ["SBS board", "Kraft board"],
    print: PRINT,
    finishes: FINISHES,
    industries: ["cosmetics", "supplements", "cbd", "perfume"],
    priceTiers: TIERS,
    illustration: "tuck-end",
    mediaSlots: slots("tuck-end"),
    faqs: [{ q: "Reverse tuck or straight tuck?", a: "Reverse tuck is cheaper to cut; straight tuck puts both flaps at the back for a cleaner front." },
      { q: "How heavy can the product be?", a: "A plain tuck base carries roughly 250 g. Slit locks take it to about 400 g, a snap-lock base to about 1 kg and a glued crash-lock base to about 1.5 kg, for a box of ordinary size." },
      { q: "Can tuck end boxes be packed by machine?", a: "Yes. Tell us the make of the machine first, because it affects the grain of the board, the glue flap, the creases and the corners of the flaps." }],
  },
  {
    slug: "folding-carton",
    name: "Folding Carton",
    short: "Folding carton",
    summary: "Custom-structure paperboard cartons: crash-lock bottoms, sleeves with inserts, multi-packs.",
    description:
      "Any carton that is die-cut from paperboard and folded. We engineer the dieline to your product, then print and cut it in-house.",
    moq: site.facts.printedMoq,
    materials: ["SBS board", "Kraft board"],
    print: PRINT,
    finishes: FINISHES,
    industries: ["food-bakery", "supplements", "chocolates", "cosmetics"],
    priceTiers: TIERS,
    illustration: "tuck-end",
    mediaSlots: slots("folding-carton"),
    faqs: [{ q: "Can you design a new structure?", a: "Yes. Structural design and dieline engineering is one of our studio services." },
      { q: "What is a crash-lock base?", a: "A base that is glued at the factory and springs into place when you open the flat carton. It costs a little more than a base locked by hand, packs in about two seconds and carries heavier products." },
      { q: "Can the insert be part of the carton?", a: "Often, yes. The base or the side flaps can be extended and folded into a platform or a divider. The sheet gets larger, and you save a second die and a second item in stock." }],
  },
  {
    slug: "shipping",
    name: "Shipping Carton",
    short: "Shipping",
    summary: "Regular slotted corrugated cartons for shipping and storage, printed or plain.",
    description:
      "Outer cartons that protect your retail packaging in transit. Branding them is optional but cheap, and it makes your shipments recognisable at the warehouse.",
    moq: site.facts.printedMoq,
    materials: ["B-flute corrugated", "E-flute corrugated", "Kraft board"],
    print: ["One or two Pantone colours", "CMYK", "Outside print"],
    finishes: ["Uncoated", "Matt lamination"],
    industries: ["electronics", "food-bakery", "apparel", "supplements"],
    priceTiers: TIERS,
    illustration: "shipping-carton",
    mediaSlots: slots("shipping"),
    faqs: [{ q: "Do you supply double-wall cartons?", a: "For heavy loads, yes. Tell us the packed weight and we will suggest the flute." },
      { q: "How do I find the right carton size?", a: "Start from the retail box. Arrange 6, 12 or 24 of them in the squarest pattern, add about 5 mm in length and width, then check the weight and how the carton fills a pallet." },
      { q: "Can cartons be printed in full colour?", a: "They can, and one or two inks are usually enough. Flexographic print on brown board suits logos and large type. For photographs, a laminated or digitally printed carton is the better route." }],
  },
  {
    slug: "display",
    name: "Display Box",
    short: "Display",
    summary: "Counter display trays with a printed header card, shipped flat and assembled at the till.",
    description:
      "A tray that holds a row of products with a tall header for your brand. Often packed as the outer of a retail case so it goes straight onto the counter.",
    moq: site.facts.printedMoq,
    materials: ["E-flute corrugated", "SBS board"],
    print: PRINT,
    finishes: FINISHES,
    industries: ["cbd", "supplements", "chocolates", "cosmetics"],
    priceTiers: TIERS,
    illustration: "display-box",
    mediaSlots: slots("display"),
    faqs: [{ q: "Can the display hold product while shipping?", a: "Yes, with a tear-away lid or a separate outer carton." },
      { q: "What size should a counter display be?", a: "A footprint of about 200 × 150 mm has a fair chance of getting a place by the till. Keep the header below about 350 mm, so that customer and cashier can see each other, and ask two or three shops before you decide." },
      { q: "How many units should it hold?", a: "Enough to look full and few enough to sell through quickly. Twelve to eighteen units suit most small products. Count the total weight, since it decides between paperboard and E-flute." }],
  },
  {
    slug: "pillow",
    name: "Pillow Box",
    short: "Pillow",
    summary: "Curved-end carton that folds from one flat piece. Light, quick to pack, good for small items.",
    description: "Popular for jewellery, accessories and gift cards. The curved ends close by pressing in, no glue needed.",
    moq: site.facts.printedMoq,
    materials: ["SBS board", "Kraft board"],
    print: PRINT,
    finishes: FINISHES,
    industries: ["jewelry", "apparel", "gifts-pr-kits"],
    priceTiers: TIERS,
    illustration: "pillow-box",
    mediaSlots: slots("pillow"),
    faqs: [{ q: "How large can a pillow box be?", a: "They work best for light items up to about the size of a hand." },
      { q: "Do pillow boxes need glue or tape?", a: "No. The side seam is glued at the factory, and the curved ends hold each other. A sticker or ribbon is useful if the box will be carried in a bag, where the ends can be pushed open." },
      { q: "Can I send a pillow box by post?", a: "Only inside something else, such as a padded bag or flat mailer. The curved sides collapse under the weight of other parcels." }],
  },
  {
    slug: "sleeve",
    name: "Sleeve Box",
    short: "Sleeve",
    summary: "A printed sleeve over a tray or a plain box. A cheap way to brand stock packaging.",
    description: "The sleeve carries all the print, so the tray can stay plain and stocked in bulk. Swap sleeves for seasonal editions.",
    moq: site.facts.printedMoq,
    materials: ["SBS board", "Kraft board"],
    print: PRINT,
    finishes: FINISHES,
    industries: ["chocolates", "apparel", "food-bakery", "candles"],
    priceTiers: TIERS,
    illustration: "sleeve-box",
    mediaSlots: slots("sleeve"),
    faqs: [{ q: "Can a sleeve go over a rigid box?", a: "Yes. A printed sleeve over a plain rigid box is a common way to keep rigid costs down across a range." },
      { q: "How tight should a sleeve be?", a: "About 1 mm wider than a box with hard sides. Measure five of the filled boxes or trays and work to the largest, because they vary more than the sleeve does." },
      { q: "Can a sleeve be changed for each season?", a: "That is one of its main uses. The box stays the same all year, and only the sleeve is reprinted. Leftover stock goes back to its normal look when the sleeve is taken off." }],
  },
  {
    slug: "gable",
    name: "Gable Box",
    short: "Gable",
    summary: "Carry box with a built-in handle, for bakery, takeaway and gift sets.",
    description: "Folds from one piece with interlocking handle panels. Food-safe board is available for direct contact.",
    moq: site.facts.printedMoq,
    materials: ["SBS board", "Kraft board"],
    print: PRINT,
    finishes: ["Uncoated", "Matt lamination", "Spot UV"],
    industries: ["food-bakery", "chocolates", "gifts-pr-kits"],
    priceTiers: TIERS,
    illustration: "gable-box",
    mediaSlots: slots("gable"),
    faqs: [{ q: "Is the board food safe?", a: "We can supply food-contact grade board and inks. Tell us if the food touches the board directly." },
      { q: "How much can a gable box carry?", a: "Up to about 1 kg in 350 to 400 g/m² board with a crash-lock base, and about 2 kg in the heaviest versions. Load a test box with one and a half times your real weight and carry it up a flight of stairs." },
      { q: "Do gable boxes stack?", a: "Not when they are closed and full, because the roof is in the way. If filled boxes have to wait on a shelf or travel in a delivery bag, a flat-topped carton is easier." }],
  },
  {
    slug: "window",
    name: "Window Box",
    short: "Window",
    summary: "Folding carton with a die-cut window and clear film to show the product.",
    description: "The film is applied inline on the carton before folding. Window shapes can follow the product or the logo.",
    moq: site.facts.printedMoq,
    materials: ["SBS board", "Kraft board"],
    print: PRINT,
    finishes: FINISHES,
    industries: ["food-bakery", "chocolates", "cosmetics", "candles"],
    priceTiers: TIERS,
    illustration: "window-box",
    mediaSlots: slots("window"),
    faqs: [{ q: "Can I skip the film?", a: "Yes, an open window is fine for products that do not need protection from dust." },
      { q: "How big can the window be?", a: "Keep it below half of the panel and leave at least 10 mm of board at every edge. If boxes are stacked in the shop, leave 15 mm at the corners. Larger openings need film or a stronger board to keep the box square." },
      { q: "What does a window add to the price?", a: "An open window adds next to nothing, since it is cut together with the box. Film adds material and one more machine pass. We quote both, so you can compare them." }],
  },
];

export function getPrintedStyle(slug: string) {
  return printedStyles.find((s) => s.slug === slug);
}
