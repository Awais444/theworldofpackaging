import { site } from "@/config/site";
import { printedStyles } from "./printedStyles";
import { rigidStyles } from "./rigidStyles";
import { printedCard, rigidCard, type BoxCard } from "@/lib/boxView";
import type { Faq } from "./rigidStyles";

const rigidBy = (slugs: string[]): BoxCard[] => slugs.map((s) => rigidCard(rigidStyles.find((r) => r.slug === s)!));
const printedBy = (slugs: string[]): BoxCard[] => slugs.map((s) => printedCard(printedStyles.find((p) => p.slug === s)!));

export const allRigidCards = rigidStyles.map(rigidCard);
export const allPrintedCards = printedStyles.map(printedCard);

export const rigidTabs = [
  { id: "all", label: "All rigid", cards: allRigidCards },
  { id: "gift", label: "Gift boxes", cards: rigidBy(["magnetic-closure", "lid-and-base", "drawer", "book-style"]) },
  { id: "bottles", label: "Bottles & round", cards: rigidBy(["shoulder-neck", "tube"]) },
  { id: "display", label: "Display & flat-pack", cards: rigidBy(["window", "collapsible"]) },
];

export const printedTabs = [
  { id: "all", label: "All printed", cards: allPrintedCards },
  { id: "ecommerce", label: "E-commerce", cards: printedBy(["mailer", "shipping"]) },
  { id: "retail", label: "Retail", cards: printedBy(["tuck-end", "folding-carton", "display", "sleeve", "window"]) },
  { id: "gift", label: "Gift & carry", cards: printedBy(["pillow", "gable"]) },
];

export const boxesTabs = [
  { id: "all-boxes", label: "All boxes", cards: [...allRigidCards, ...allPrintedCards] },
  { id: "rigid", label: "Rigid", cards: allRigidCards },
  { id: "printed", label: "Printed", cards: allPrintedCards },
];

/** Each hub answers its own questions; none of them repeats another hub's. */
export const boxesHubFaqs: Faq[] = [
  { q: "What is the difference between rigid and printed boxes?", a: "Rigid boxes are made from thick greyboard wrapped in paper and do not fold, unless they are the collapsible type. Printed boxes are folded from paperboard or corrugated board and arrive flat." },
  { q: "Can I order rigid and printed boxes together?", a: "Yes. Many brands order a carton, a gift box and a mailer at once. We match the brand colour across the three and can send them in one shipment." },
  { q: "What is the smallest order?", a: `${site.facts.rigidMoq} boxes per design for rigid and collapsible rigid boxes. Printed boxes depend on the style and size, and we confirm the minimum with your quote.` },
  { q: "Which box is cheapest for a small product?", a: "A tuck end carton in white paperboard. It uses one sheet and one glued seam, it is made by machine, and it ships and stores flat." },
  { q: "Can you make a size that is not listed?", a: "Every box is made to your inside dimensions, so there are no standard sizes to choose from. Send the product's measurements and we work out the box." },
  { q: "Do you design the artwork as well?", a: "Yes. Basic setup and an artwork check come with every order. Full packaging design is a separate service, and its fee is credited when we make the boxes." },
];

export const rigidHubFaqs: Faq[] = [
  { q: "What is a rigid box?", a: "A box made from thick greyboard, usually 1.5 to 3 mm, wrapped in printed or specialty paper. It keeps its shape and is not folded flat. It is also called a setup box." },
  { q: "How thick should the board be?", a: "2 mm suits most gift boxes. Choose 1.5 mm for small, light boxes and 2.5 to 3 mm for heavy products or lids wider than about 300 mm." },
  { q: "How many rigid boxes do I have to order?", a: `${site.facts.rigidMoq} per design. Sizes count as separate designs, because each needs its own cutting tool and its own setup.` },
  { q: "Can rigid boxes be shipped flat?", a: "Only the collapsible type. Its walls are hinged and lie flat for the journey. Fixed rigid boxes travel assembled, so they take more space." },
  { q: "Can I see a rigid box before the full run?", a: "You approve a digital proof and a 3D mockup that shows the board, wrap, finish and insert. We do not make physical samples. Production photos follow before dispatch." },
  { q: "What can be printed inside the box?", a: "The inside is lined with its own paper, so it can carry a colour, a pattern or a message. Text on the inside of the lid is the first thing many customers read." },
];

export const printedHubFaqs: Faq[] = [
  { q: "What is the difference between a mailer and a shipping carton?", a: "A mailer folds from one piece with a tuck-in lid and is made to be opened by your customer. A shipping carton has flaps that are taped, and it is made to carry other boxes." },
  { q: "Do printed boxes arrive assembled?", a: "No. They arrive flat, glued where needed. Tuck end cartons open and fold in a few seconds, and mailers fold without glue or tape." },
  { q: "Can you print inside the box?", a: "Yes, on both paperboard and corrugated board. One colour inside is the economical choice, and it has more effect than a second finish outside." },
  { q: "Will colours look the same on kraft as on white board?", a: "No. Kraft is brown, so every ink looks darker and warmer on it. Use dark inks or white ink on kraft, and choose white board for photos and pastel colours." },
  { q: "What is the minimum for printed boxes?", a: "It depends on the style, the size and the way the box is printed. Send the size and quantity you have in mind and we confirm the minimum and a better price point with your quote." },
  { q: "Which file do you need for printing?", a: "A PDF on our dieline with text converted to outlines, images at 300 dpi at final size, 3 mm of bleed and brand colours named as Pantone. We check it before anything is printed." },
];
