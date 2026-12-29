import type { IllustrationKey } from "@/components/illustrations";
import { designServices } from "./designServices";
import { servicePages } from "./servicePages";
import { caseStudies } from "./caseStudies";
import { PHOTOS, SECONDARY, STOCK, type Photo, type PhotoKey } from "./photos";
import { industries } from "./industries";
import { printedStyles } from "./printedStyles";
import { rigidStyles } from "./rigidStyles";

export type MediaAspect = "16/9" | "4/3" | "1/1" | "3/4";
export type MediaVariant = "blue" | "klein" | "orange" | "white";

export type MediaSlot = {
  /** Matches the record key, e.g. "rigid-magnetic-closure-hero". */
  id: string;
  /** Real, descriptive alt text. Used for the photo and for the illustration fallback. */
  alt: string;
  /** Path under /public, e.g. "/images/rigid/rigid-magnetic-hero.webp". Empty = illustration. */
  src?: string;
  /** 1200px version of the photo for cards. */
  srcCard?: string;
  /** CSS object-position, chosen so the product is not cropped. */
  position?: string;
  /** "contain" for portrait shots (e.g. flat dielines) that must not be cropped. */
  fit?: "cover" | "contain";
  /** Optional short looping video (MP4/WebM under /public). Used where a slot supports motion, e.g. the home hero. */
  video?: string;
  illustration: IllustrationKey;
  /** Colour variant for the illustration body (lids stay orange, inserts white). */
  variant?: MediaVariant;
  aspect: MediaAspect;
  /** Shot list fields (see MEDIA_SLOTS.md). */
  page: string;
  size: string;
  shot: string;
};

/**
 * Central image registry. To swap an illustration for a photo: put the file in
 * /public/images/<section>/<slot-id>.webp and fill `src`. Nothing else changes.
 */
const fixedSlots = {
  "packaging-design-hub": {
    id: "packaging-design-hub",
    alt: "Packaging design services: illustrated folding carton artwork laid out flat on its dieline",
    illustration: "dieline-flat",
    aspect: "4/3",
    page: "/packaging-design",
    size: "2400×1800",
    shot: "Printed carton artwork shown flat on its dieline",
  },
  "home-hero": {
    id: "home-hero",
    alt: "A rigid gift box, a mailer box and a tube, made in our factory",
    illustration: "magnetic-open",
    aspect: "4/3",
    page: "/",
    size: "2400×1800 still, or 1920×1440 video loop (5–8 s, muted)",
    shot: "Three finished boxes (rigid gift box, mailer, tube) on a white or light grey backdrop, soft daylight",
  },
  "mega-menu-feature": {
    id: "mega-menu-feature",
    alt: "Open magnetic rigid box with an EVA foam insert holding a product jar",
    illustration: "magnetic-open",
    aspect: "4/3",
    page: "Header mega-menu",
    size: "1200×900",
    shot: "Magnetic rigid box open, product in insert, dark set, three-quarter view",
  },
  "collapsible-flat": {
    id: "collapsible-flat",
    alt: "Three collapsible rigid boxes packed flat and stacked",
    illustration: "collapsible-flat",
    aspect: "4/3",
    page: "/collapsible-rigid-boxes",
    size: "2400×1800",
    shot: "Stack of flat-packed collapsible boxes on a pallet or table, side light showing thickness",
  },
  "printed-mailer-hero": {
    id: "printed-mailer-hero",
    alt: "Printed corrugated mailer box with a logo on the lid",
    illustration: "mailer-box",
    aspect: "4/3",
    page: "/printed-boxes/mailer",
    size: "2400×1800",
    shot: "Printed mailer box closed on paper-coloured backdrop, logo visible on lid",
  },
  "factory-press": {
    id: "factory-press",
    alt: "Four-colour sheet-fed offset press in the factory",
    illustration: "press-machine",
    aspect: "16/9",
    page: "/about, /factory",
    size: "2400×1350",
    shot: "Offset press running, operator at delivery end, wide shot, motion in sheets",
  },
  "home-factory": {
    id: "home-factory",
    alt: "Rigid boxes being wrapped and finished on our factory floor",
    illustration: "lid-and-base",
    variant: "klein",
    aspect: "3/4",
    page: "/",
    size: "1600×2130",
    shot: "Operator wrapping rigid boxes at a workbench, finished boxes stacked beside, warm daylight",
  },
  // Homepage finishes bento. Embossing and spot UV wait for real macro photos.
  "finish-embossing": {
    id: "finish-embossing",
    alt: "Close-up of a blind-embossed logo raised on a white rigid box lid",
    illustration: "emboss-closeup",
    aspect: "1/1",
    page: "/",
    size: "1600×1600",
    shot: "Macro of a blind-embossed logo on a white or pale lid, raking side light so the relief casts a shadow",
  },
  "finish-spot-uv": {
    id: "finish-spot-uv",
    alt: "Close-up of glossy spot UV pattern on a matte dark blue carton",
    illustration: "spot-uv-closeup",
    aspect: "1/1",
    page: "/",
    size: "1600×1600",
    shot: "Macro of spot UV gloss over matte or soft-touch lamination, angled so the gloss catches the light",
  },
  "finish-foil-stamping": { id: "finish-foil-stamping", alt: "Gold foil stamped logo on a dark rigid box", illustration: "foil-stamping", aspect: "1/1", page: "/", size: "2000×2000", shot: "Close-up of a gold foil logo on a dark rigid box" },
  "finish-soft-touch": { id: "finish-soft-touch", alt: "Soft-touch laminated cosmetic cartons", illustration: "tuck-end", aspect: "1/1", page: "/", size: "1600×1600", shot: "Soft-touch laminated cosmetic cartons, low angle light showing the velvet matte surface" },
  "finish-window-patch": { id: "finish-window-patch", alt: "Folding cartons with die-cut windows", illustration: "window-box", aspect: "1/1", page: "/", size: "1600×1600", shot: "Folding cartons with die-cut windows showing the product inside" },
  "finish-custom-inserts": { id: "finish-custom-inserts", alt: "Open rigid box ready for a fitted insert", illustration: "insert-foam", aspect: "4/3", page: "/", size: "2000×1500", shot: "Open rigid box with a fitted EVA or card insert holding the product" },
} satisfies Record<string, MediaSlot>;


// Factory process steps, shown on every rigid style page and the factory page.
export const factorySteps = [
  { id: "factory-cut", label: "Cut", illustration: "factory-cut", shot: "Die cutter or V-groover cutting greyboard, close on the blade" },
  { id: "factory-wrap", label: "Wrap", illustration: "factory-wrap", shot: "Operator wrapping a tray in printed paper on the gluing machine" },
  { id: "factory-corner", label: "Corners", illustration: "factory-corner", shot: "Corner pasting machine taping a box corner, macro" },
  { id: "factory-insert", label: "Insert", illustration: "factory-insert", shot: "Hands placing an EVA insert into a finished box" },
  { id: "factory-qc", label: "QC", illustration: "factory-qc", shot: "Inspector measuring a box with a caliper, checklist in frame" },
] as const satisfies ReadonlyArray<{ id: string; label: string; illustration: IllustrationKey; shot: string }>;

function generatedSlots(): MediaSlot[] {
  const out: MediaSlot[] = [];
  const rigidAngles = ["three-quarter view, lid closed", "open, product in insert", "detail: corner, wrap and finish close-up", "top view showing the foil logo", "stack of finished boxes", "in a customer's hands"];
  const printedAngles = ["printed detail close-up", "packed with product", "open, inside print visible", "flat sheet before folding", "stack of finished boxes", "in use"];
  const galleryVariants: MediaVariant[] = ["blue", "klein", "orange", "white"];
  for (const s of rigidStyles) {
    const page = `/rigid-boxes/${s.slug}`;
    s.mediaSlots.forEach((id, i) => {
      const angle = rigidAngles[(i - 1) % rigidAngles.length]!;
      out.push({
        id,
        alt: i === 0 ? `${s.name}, made in our factory` : `${s.name}: ${angle}`,
        illustration: s.illustration,
        variant: galleryVariants[i % galleryVariants.length],
        aspect: "4/3",
        page,
        size: "2400×1800",
        shot: i === 0 ? `${s.name} on a Pale Silver background, soft light` : `${s.name}, ${angle}`,
      });
    });
  }
  for (const s of printedStyles) {
    const page = `/printed-boxes/${s.slug}`;
    s.mediaSlots.forEach((id, i) => {
      const angle = printedAngles[(i - 1) % printedAngles.length]!;
      out.push({
        id,
        alt: i === 0 ? `Printed ${s.name.toLowerCase()}` : `${s.name}: ${angle}`,
        illustration: s.illustration,
        variant: galleryVariants[i % galleryVariants.length],
        aspect: "4/3",
        page,
        size: "2400×1800",
        shot: i === 0 ? `${s.name} on a Pale Silver background, soft light` : `${s.name}, ${angle}`,
      });
    });
  }
  for (const f of factorySteps) {
    out.push({
      id: f.id,
      alt: `Factory step: ${f.label.toLowerCase()}`,
      illustration: f.illustration,
      aspect: "4/3",
      page: "/factory",
      size: "1600×1200",
      shot: f.shot,
    });
  }
  for (const ind of industries) {
    out.push({
      id: `industry-${ind.slug}-hero`,
      alt: `${ind.name} packaging made in our factory`,
      illustration: ind.illustration,
      variant: industries.indexOf(ind) % 2 ? "klein" : "blue",
      aspect: "4/3",
      page: `/industries/${ind.slug}`,
      size: "2400×1800",
      shot: `${ind.name} product in its box, styled for the category`,
    });
  }
  for (const s of servicePages) {
    out.push({
      id: `service-${s.slug}-hero`,
      alt: `${s.name}: example deliverable`,
      illustration: s.illustration,
      aspect: "4/3",
      page: `/services/${s.path}`,
      size: "2400×1800",
      shot: `Representative ${s.name.toLowerCase()} work from a real project`,
    });
  }
  const designShots = ["hero pack on a Pale Silver background", "range lined up together", "detail: finish and print close-up", "open, product in pack", "in use or on shelf", "flat dieline and artwork"];
  for (const d of designServices) {
    d.portfolioSlots.forEach((id, i) =>
      out.push({
        id,
        alt: `${d.name}: ${designShots[i]}`,
        illustration: i === 5 ? "dieline-flat" : d.illustration,
        variant: galleryVariants[i % galleryVariants.length],
        aspect: "4/3",
        page: `/packaging-design/${d.slug}`,
        size: "2400×1800",
        shot: `${d.name.replace(/ Design$/, "")}, ${designShots[i]}`,
      }),
    );
  }
  // Case studies: real project photos (see content/photos.ts).
  for (const c of caseStudies) {
    const toSlot = (id: string, key: PhotoKey): MediaSlot => {
      const p = PHOTOS[key] as Photo;
      return {
        id,
        alt: p.alt,
        src: `${p.file}.webp`,
        srcCard: `${p.file}-1200.webp`,
        position: p.position,
        fit: p.fit,
        illustration: c.illustration,
        aspect: "4/3",
        page: `/work/${c.slug}`,
        size: "2400 px long side",
        shot: `${c.client}: ${c.project}`,
      };
    };
    out.push(toSlot(c.coverSlot, c.photos.cover));
    c.photos.gallery.forEach((key, i) => out.push(toSlot(c.gallery[i]!, key)));
  }
  // Homepage cards: their own slots, so homepage photos never change inner-page images.
  const home = (id: string, alt: string, illustration: IllustrationKey): MediaSlot => ({ id, alt, illustration, aspect: "4/3", page: "/", size: "1200×900", shot: alt });
  for (const d of designServices) out.push(home(`home-design-${d.slug}`, `${d.name}: example packaging`, d.illustration));
  for (const [id, label, illo] of [["brand", "Brand identity", "brand-board"], ["design", "Packaging design", "tuck-end"], ["boxes", "Box manufacturing", "lid-and-base"]] as const) out.push(home(`home-service-${id}`, label, illo));
  for (const i of industries) out.push(home(`home-industry-${i.slug}`, `${i.name} packaging`, i.illustration));
  return out;
}

/**
 * Real photos for generated slots (style pages, factory steps). Key = slot id.
 * Example: "rigid-magnetic-closure-hero": "/images/rigid/rigid-magnetic-closure-hero.webp"
 * Fixed slots above take `src` directly.
 */
/**
 * Photos by slot id: first-batch project photos (ownership unconfirmed) and STOCK category visuals. PHOTOS are never used on /blog (posts use STOCK covers).
 * Each file exists at 2400px (`.webp`) and 1200px (`-1200.webp`, used for cards).
 */
const photos: Record<string, Photo> = {
  "home-hero": PHOTOS.magnetic,
  "rigid-magnetic-closure-hero": PHOTOS.magnetic,
  "design-luxury-packaging-design-1": PHOTOS.magnetic,
  "rigid-tube-hero": PHOTOS.tube,
  "design-sustainable-packaging-design-1": PHOTOS.tube,
  "printed-sleeve-hero": PHOTOS.sleeve,
  "design-unboxing-packaging-design-1": PHOTOS.sleeve,
  "printed-folding-carton-hero": PHOTOS.soapCartons,
  "design-soap-bath-packaging-design-1": PHOTOS.soapCartons,
  "industry-gifts-pr-kits-hero": PHOTOS.floral,
  "design-gift-box-pr-kit-design-1": PHOTOS.floral,
  "design-structural-dieline-design-1": PHOTOS.dielineDaylight,
  "packaging-design-hub": PHOTOS.dielineIllustrated,
  "design-soap-bath-packaging-design-2": PHOTOS.soapSet,
  "design-coffee-tea-packaging-design-1": PHOTOS.tea,
  "printed-mailer-hero": PHOTOS.mailer,
  "design-subscription-box-design-1": PHOTOS.mailer,
  "design-pouch-packaging-design-1": PHOTOS.pouch,
  "design-coffee-tea-packaging-design-2": PHOTOS.coffeeRange,
  "service-brand-identity-hero": STOCK.brochure,
  // Stock category visuals (generic, never presented as our work).
  "rigid-tube-gallery-1": STOCK.matchaTubes,
  "design-coffee-tea-packaging-design-3": STOCK.espressoBag,
  "design-coffee-tea-packaging-design-4": STOCK.coffeePouchKraft,
  "design-coffee-tea-packaging-design-5": STOCK.coffeeCup,
  "design-snack-packaging-design-1": STOCK.chipsBag,
  "design-snack-packaging-design-2": STOCK.proteinBars,
  "design-bakery-confectionery-packaging-design-1": STOCK.cookiePouches,
  "printed-display-hero": STOCK.chocDisplay,
  "design-chocolate-packaging-design-1": STOCK.chocolateBird,
  "design-retail-display-design-1": STOCK.chocDisplay,
  "printed-folding-carton-gallery-1": STOCK.waveCartons,
  "design-box-packaging-design-1": STOCK.waveCartons,
  "printed-mailer-gallery-1": STOCK.kraftMailer,
  "design-shopping-bag-design-1": STOCK.shoppingBags,
  "design-apparel-packaging-design-1": STOCK.bowTieBoxes,
  "design-gift-box-pr-kit-design-2": STOCK.bowTieBoxes,
  "printed-tuck-end-hero": STOCK.tuckBoxes,
  "design-bottle-label-design-1": STOCK.faceMist,
  "design-bottle-label-design-2": STOCK.serumBottle,
  "design-skincare-packaging-design-1": STOCK.faceMist,
  "design-skincare-packaging-design-2": STOCK.maskBox,
  "design-skincare-packaging-design-3": STOCK.serumPump,
  "design-skincare-packaging-design-4": STOCK.dropperCarton,
  "design-3d-packaging-mockups-1": STOCK.dropperCarton,
  "design-cbd-packaging-design-1": STOCK.cbdCartonsGrid,
  "design-cbd-packaging-design-2": STOCK.hempBottles,
  "design-jar-label-design-1": STOCK.hempBottles,
  "design-makeup-packaging-design-1": STOCK.cosmeticTubes,
  "design-tube-packaging-design-1": STOCK.gelTube,
  "design-tube-packaging-design-2": STOCK.cosmeticTubes,
  "design-hair-care-packaging-design-1": STOCK.pumpBottle,
  "design-hair-care-packaging-design-2": STOCK.shampooBottles,
  "design-pouch-packaging-design-2": STOCK.maskSachet,
  "design-pouch-packaging-design-3": STOCK.coffeeYellow,
  // Homepage (each photo used once on the page).
  "home-design-cosmetic-packaging-design": STOCK.greenCartonsStack,
  "home-design-skincare-packaging-design": STOCK.tealCartons,
  "home-design-makeup-packaging-design": STOCK.lipstickCartons,
  "home-design-food-packaging-design": STOCK.gummyPouches,
  "home-design-coffee-tea-packaging-design": STOCK.espressoBag,
  "home-design-chocolate-packaging-design": STOCK.chocolateBird,
  "home-design-supplement-label-design": STOCK.capsuleSachets,
  "home-design-cbd-packaging-design": STOCK.cbdCartonsGrid,
  "home-design-candle-packaging-design": STOCK.homeFragrance,
  "home-design-bottle-label-design": STOCK.ginBottle,
  "home-design-pouch-packaging-design": STOCK.coffeePouchesYellow,
  "home-design-rigid-luxury-box-design": STOCK.bowTieBoxes,
  "home-service-brand": STOCK.brochure,
  "home-service-design": STOCK.pinkCartons,
  "home-service-boxes": STOCK.candleLidBox,
  "home-factory": STOCK.coffeeBagSealing,
  "home-industry-pharmaceutical": STOCK.minimalSkincare,
  "home-industry-cosmetics": STOCK.whiteCartonsBasket,
  "home-industry-perfume": STOCK.serumIllustrated,
  "home-industry-jewelry": STOCK.necklaceBox,
  "home-industry-supplements": STOCK.flatBottomPouches,
  "home-industry-food-bakery": STOCK.sweetsBox,
  "home-industry-chocolates": STOCK.chocolateIllustrated,
  "home-industry-cbd": STOCK.salveJars,
  "home-industry-candles": STOCK.minimalCandleCarton,
  "home-industry-apparel": STOCK.floralMailer,
  "home-industry-electronics": STOCK.tealMailer,
  // Stock batch 2.
  "rigid-magnetic-closure-gallery-1": STOCK.navyMagnetic,
  "design-luxury-packaging-design-2": STOCK.navyMagnetic,
  "design-candle-packaging-design-1": STOCK.candleLidBox,
  "rigid-lid-and-base-gallery-1": STOCK.candleLidBox,
  "design-candle-packaging-design-2": STOCK.homeFragrance,
  "rigid-tube-gallery-2": STOCK.homeFragrance,
  "design-bottle-label-design-3": STOCK.amberCartons,
  "printed-folding-carton-gallery-2": STOCK.amberCartons,
  "design-makeup-packaging-design-2": STOCK.pinkCartons,
  "design-cosmetic-packaging-design-1": STOCK.pinkCartons,
  "design-skincare-packaging-design-5": STOCK.serumJar,
  "design-skincare-packaging-design-6": STOCK.tealCartons,
  "design-jar-label-design-2": STOCK.serumJar,
  "printed-tuck-end-gallery-1": STOCK.whiteCarton,
  "design-pouch-packaging-design-4": STOCK.gummyPouches,
  "design-bakery-confectionery-packaging-design-2": STOCK.gummyPouches,
  "design-supplement-label-design-1": STOCK.flatBottomPouches,
  "design-coffee-tea-packaging-design-6": STOCK.coffeeWhite,
  "design-pouch-packaging-design-5": STOCK.coffeeOutdoor,
  "design-unboxing-packaging-design-2": STOCK.mailerBag,
  "design-amazon-packaging-design-1": STOCK.mailerBag,
  "printed-mailer-gallery-2": STOCK.tealMailer,
  "design-retail-packaging-design-2": STOCK.retailShelf,
  // Stock batch 3 (inner pages).
  "design-supplement-label-design-2": STOCK.capsuleSachets,
  "design-pouch-packaging-design-6": STOCK.coffeeBagSealing,
  "design-cbd-packaging-design-3": STOCK.salveJars,
  "design-cbd-packaging-design-4": STOCK.cbdTinctures,
  "design-cbd-packaging-design-5": STOCK.serumBlackYellow,
  "design-cbd-packaging-design-6": STOCK.whiteCartonBotanical,
  "design-jar-label-design-3": STOCK.salveJars,
  "design-bottle-label-design-4": STOCK.ginBottle,
  "design-bottle-label-design-5": STOCK.serumIllustrated,
  "design-wine-spirits-label-design-1": STOCK.ginBottle,
  "design-makeup-packaging-design-3": STOCK.lipstickCartons,
  "design-makeup-packaging-design-4": STOCK.pinkSet,
  "design-cosmetic-packaging-design-2": STOCK.greenCartonsStack,
  "design-cosmetic-packaging-design-3": STOCK.whiteCartonsBasket,
  "design-cosmetic-packaging-design-4": STOCK.minimalSkincare,
  "design-can-tin-design-1": STOCK.coffeeTinDesk,
  "design-can-tin-design-2": STOCK.coffeeTinHand,
  "design-retail-packaging-design-1": STOCK.cartonAtShelf,
  "design-retail-packaging-design-3": STOCK.coffeeShopShelf,
  "design-retail-packaging-design-5": STOCK.coffeeBagsShelf,
  "design-hair-care-packaging-design-3": STOCK.arganCartons,
  "design-chocolate-packaging-design-2": STOCK.chocolateIllustrated,
  "design-chocolate-packaging-design-3": STOCK.chocolateBarsWood,
  "design-soap-bath-packaging-design-3": STOCK.soapBottleGift,
  "design-unboxing-packaging-design-3": STOCK.floralMailer,
  "printed-mailer-gallery-3": STOCK.floralMailer,
  "design-snack-packaging-design-3": STOCK.snackPouchesRed,
  "design-food-packaging-design-1": STOCK.snackPouchesRed,
  "design-candle-packaging-design-3": STOCK.minimalCandleCarton,
  "design-bakery-confectionery-packaging-design-3": STOCK.sweetsBox,
  "design-sustainable-packaging-design-2": STOCK.kraftSachets,
  "design-packaging-range-design-1": STOCK.coffeeBagsBrick,
  "design-private-label-packaging-design-1": STOCK.coffeePouchDesk,
  // Secondary (late gallery positions only).
  "design-bakery-confectionery-packaging-design-5": SECONDARY.candyWrappers,
  "design-bakery-confectionery-packaging-design-6": SECONDARY.pinkCookieBox,
  "design-beverage-packaging-design-6": SECONDARY.beverageCartons,
  // Secondary (third-party brands visible): late gallery positions only.
  "design-retail-packaging-design-4": SECONDARY.coffeeCafe,
  "design-retail-packaging-design-6": SECONDARY.retailWall,
  "printed-display-gallery-6": SECONDARY.retailWall,
  "design-food-packaging-design-6": SECONDARY.foodJars,
  "design-jar-label-design-6": SECONDARY.foodJars,
  "rigid-lid-and-base-gallery-6": SECONDARY.gameBoxes,
  "design-toy-game-packaging-design-6": SECONDARY.gameBoxes,
  "design-electronics-packaging-design-6": SECONDARY.techBox,
  "design-hair-care-packaging-design-6": SECONDARY.hairLifestyle,
  "design-perfume-fragrance-packaging-design-6": SECONDARY.perfumeBw,
  "design-gift-box-pr-kit-design-6": SECONDARY.giftTag,
  // Filled 2026-12-29 so no page falls back to an illustration while a fitting photo exists.
  // Categories without an exact photo show the same packaging format; alt text describes what is in the picture.
  "design-perfume-fragrance-packaging-design-1": STOCK.homeFragrance,
  "design-perfume-fragrance-packaging-design-2": STOCK.serumIllustrated,
  "design-perfume-fragrance-packaging-design-3": STOCK.navyMagnetic,
  "design-beverage-packaging-design-1": STOCK.coffeeCup,
  "design-beverage-packaging-design-2": STOCK.matchaTubes,
  "design-beverage-packaging-design-3": STOCK.ginBottle,
  "design-beverage-packaging-design-4": STOCK.coffeeTinHand,
  "design-pharmaceutical-packaging-design-1": STOCK.minimalSkincare,
  "design-pharmaceutical-packaging-design-2": STOCK.capsuleSachets,
  "design-pharmaceutical-packaging-design-3": STOCK.whiteCarton,
  "design-pharmaceutical-packaging-design-4": STOCK.arganCartons,
  "design-pet-food-packaging-design-1": STOCK.dogTreats,
  "design-pet-food-packaging-design-2": STOCK.gummyPouches,
  "design-pet-food-packaging-design-3": STOCK.snackPouchesRed,
  "design-baby-product-packaging-design-1": STOCK.babyCare,
  "design-baby-product-packaging-design-2": STOCK.shampooBottles,
  "design-baby-product-packaging-design-3": STOCK.whiteCartonsBasket,
  "design-jewelry-packaging-design-1": STOCK.necklaceBox,
  "design-jewelry-packaging-design-2": STOCK.earringsBox,
  "design-jewelry-packaging-design-3": STOCK.navyMagnetic,
  "design-watch-packaging-design-1": STOCK.watchBlack,
  "design-watch-packaging-design-2": STOCK.watchGold,
  "design-watch-packaging-design-3": STOCK.bowTieBoxes,
  "design-shoe-box-design-1": STOCK.shoeBox,
  "design-shoe-box-design-2": STOCK.tealMailer,
  "design-shoe-box-design-3": STOCK.floralMailer,
  "design-electronics-packaging-design-1": STOCK.tuckBoxes,
  "design-electronics-packaging-design-2": STOCK.tealMailer,
  "design-electronics-packaging-design-3": STOCK.serumBlackYellow,
  "design-toy-game-packaging-design-1": STOCK.waveCartons,
  "design-toy-game-packaging-design-2": STOCK.proteinBars,
  "design-toy-game-packaging-design-3": STOCK.floralMailer,
  "design-household-cleaning-packaging-design-1": STOCK.shampooBottles,
  "design-household-cleaning-packaging-design-2": STOCK.homeFragrance,
  "design-household-cleaning-packaging-design-3": STOCK.faceMist,
  "design-rigid-luxury-box-design-1": STOCK.bowTieBoxes,
  "design-rigid-luxury-box-design-2": PHOTOS.magnetic,
  "design-rigid-luxury-box-design-3": STOCK.navyMagnetic,
  "design-rigid-luxury-box-design-4": STOCK.candleLidBox,
  "design-rigid-luxury-box-design-5": STOCK.matchaTubes,
  "design-rigid-luxury-box-design-6": PHOTOS.tube,
  "design-label-design-1": STOCK.serumBottle,
  "design-label-design-2": STOCK.ginBottle,
  "design-label-design-3": STOCK.salveJars,
  "design-label-design-4": STOCK.faceMist,
  "design-label-design-5": STOCK.coffeePouchKraft,
  "design-label-design-6": STOCK.hempBottles,
  "design-sleeve-wrap-design-1": PHOTOS.sleeve,
  "design-sleeve-wrap-design-2": STOCK.chocolateIllustrated,
  "design-sleeve-wrap-design-3": STOCK.proteinBars,
  "design-sleeve-wrap-design-4": STOCK.soapBottleGift,
  "design-sleeve-wrap-design-5": STOCK.chocolateBird,
  "design-packaging-redesign-1": STOCK.amberCartons,
  "design-packaging-redesign-2": STOCK.coffeeBagsBrick,
  "design-packaging-redesign-3": STOCK.greenCartonsStack,
  "design-packaging-brand-strategy-1": PHOTOS.coffeeRange,
  "design-packaging-brand-strategy-2": STOCK.brochure,
  "design-packaging-brand-strategy-3": STOCK.homeFragrance,
  "design-apparel-packaging-design-2": STOCK.shoppingBags,
  "design-apparel-packaging-design-3": STOCK.mailerBag,
  "design-apparel-packaging-design-4": PHOTOS.sleeve,
  "design-gift-box-pr-kit-design-3": PHOTOS.magnetic,
  "design-gift-box-pr-kit-design-4": STOCK.floralMailer,
  "design-gift-box-pr-kit-design-5": STOCK.candleLidBox,
  "design-subscription-box-design-2": STOCK.tealMailer,
  "design-subscription-box-design-3": STOCK.kraftMailer,
  "design-subscription-box-design-4": STOCK.floralMailer,
  "design-box-packaging-design-2": PHOTOS.magnetic,
  "design-box-packaging-design-3": STOCK.tealMailer,
  "design-box-packaging-design-4": STOCK.whiteCarton,
  "design-box-packaging-design-5": STOCK.tuckBoxes,
  "design-box-packaging-design-6": PHOTOS.soapCartons,
  "design-tube-packaging-design-3": STOCK.matchaTubes,
  "design-tube-packaging-design-4": PHOTOS.tube,
  "design-retail-display-design-2": STOCK.coffeeShopShelf,
  "design-retail-display-design-3": STOCK.retailShelf,
  "design-shopping-bag-design-2": PHOTOS.soapSet,
  "design-packaging-range-design-2": STOCK.capsuleSachets,
  "design-packaging-range-design-3": STOCK.gummyPouches,
  "design-packaging-range-design-4": STOCK.flatBottomPouches,
  "design-packaging-range-design-5": STOCK.proteinBars,
  "design-structural-dieline-design-2": PHOTOS.dielineIllustrated,
  "design-structural-dieline-design-3": STOCK.sweetsBox,
  "design-structural-dieline-design-4": PHOTOS.soapCartons,
  "design-sustainable-packaging-design-3": PHOTOS.tea,
  "design-sustainable-packaging-design-4": STOCK.kraftMailer,
  "design-sustainable-packaging-design-5": PHOTOS.sleeve,
  "design-luxury-packaging-design-3": STOCK.bowTieBoxes,
  "design-luxury-packaging-design-4": STOCK.candleLidBox,
  "design-luxury-packaging-design-5": STOCK.chocolateBird,
  "design-amazon-packaging-design-2": STOCK.kraftMailer,
  "design-amazon-packaging-design-3": PHOTOS.mailer,
  "design-3d-packaging-mockups-2": STOCK.gelTube,
  "design-3d-packaging-mockups-3": STOCK.serumPump,
  "design-3d-packaging-mockups-4": STOCK.matchaTubes,
  "design-private-label-packaging-design-2": STOCK.coffeeWhite,
  "design-private-label-packaging-design-3": STOCK.pumpBottle,
  "design-private-label-packaging-design-4": STOCK.shampooBottles,
  "design-food-packaging-design-2": STOCK.cookiePouches,
  "design-food-packaging-design-3": STOCK.sweetsBox,
  "design-food-packaging-design-4": STOCK.kraftSachets,
  "design-food-packaging-design-5": STOCK.chipsBag,
  "design-snack-packaging-design-4": STOCK.gummyPouches,
  "design-snack-packaging-design-5": STOCK.chocDisplay,
  "design-chocolate-packaging-design-4": STOCK.chocDisplay,
  "design-chocolate-packaging-design-5": STOCK.cookiePouches,
  "design-candle-packaging-design-4": PHOTOS.tube,
  "design-cosmetic-packaging-design-5": STOCK.cosmeticTubes,
  "design-cosmetic-packaging-design-6": STOCK.lipstickCartons,
  "rigid-lid-and-base-hero": STOCK.bowTieBoxes,
  "printed-tuck-end-gallery-2": STOCK.tealCartons,
  "printed-tuck-end-gallery-3": STOCK.arganCartons,
  "printed-tuck-end-gallery-4": STOCK.maskBox,
  "printed-tuck-end-gallery-5": STOCK.lipstickCartons,
  "printed-folding-carton-gallery-3": STOCK.pinkCartons,
  "printed-folding-carton-gallery-4": STOCK.greenCartonsStack,
  "printed-folding-carton-gallery-5": STOCK.whiteCartonsBasket,
  "printed-sleeve-gallery-1": STOCK.waveCartons,
  "printed-window-hero": PHOTOS.soapCartons,
  "printed-window-gallery-1": { ...PHOTOS.soapSet, position: "20% 90%" },
  "printed-gable-hero": STOCK.gableMooncake,
  "industry-pharmaceutical-hero": STOCK.whiteCarton,
  "industry-cosmetics-hero": STOCK.pinkCartons,
  "industry-perfume-hero": STOCK.homeFragrance,
  "industry-jewelry-hero": STOCK.necklaceBox,
  "industry-watches-hero": STOCK.watchBlack,
  "industry-supplements-hero": STOCK.capsuleSachets,
  "industry-food-bakery-hero": STOCK.cookiePouches,
  "industry-chocolates-hero": STOCK.chocolateIllustrated,
  "industry-cbd-hero": STOCK.salveJars,
  "industry-candles-hero": STOCK.candleLidBox,
  "industry-apparel-hero": STOCK.bowTieBoxes,
  "industry-electronics-hero": STOCK.tuckBoxes,
  "home-industry-watches": STOCK.watchGold,
  "home-industry-gifts-pr-kits": PHOTOS.sleeve,
  "service-logo-design-hero": STOCK.coffeeOutdoor,
  "mega-menu-feature": PHOTOS.magnetic,
  "rigid-drawer-hero": STOCK.drawerTea,
  "rigid-drawer-gallery-1": STOCK.drawerTeaSachet,
  "rigid-drawer-gallery-2": STOCK.drawerRound,
  "rigid-window-hero": STOCK.drawerRound,
  "rigid-book-style-hero": STOCK.bookChocolates,
  "rigid-book-style-gallery-1": STOCK.bookOpening,
  "rigid-shoulder-neck-hero": STOCK.neckBlack,
  "rigid-shoulder-neck-gallery-1": STOCK.neckWhite,
  "rigid-shoulder-neck-gallery-2": STOCK.neckPerfume,
  "printed-pillow-hero": STOCK.pillowPair,
  "printed-pillow-gallery-1": STOCK.pillowRibbon,
  "printed-shipping-hero": STOCK.shipTape,
  "printed-shipping-gallery-1": STOCK.shipOpen,
  "printed-shipping-gallery-2": STOCK.shipStack,
  "finish-embossing": STOCK.embossCover,
  "printed-gable-gallery-1": { ...PHOTOS.soapSet, position: "0% 20%" },
  "rigid-collapsible-hero": STOCK.navyMagnetic,
  // Homepage finishes bento: close-up crops of existing photos.
  "finish-foil-stamping": { ...STOCK.navyMagnetic, position: "72% 48%" },
  "finish-window-patch": { ...PHOTOS.soapCartons, position: "52% 38%" },
  "finish-custom-inserts": { ...PHOTOS.magnetic, position: "28% 52%" },
  "finish-soft-touch": { ...STOCK.lipstickCartons, position: "62% 74%" },
};

const withPhoto = (s: MediaSlot): MediaSlot => {
  // Service cards without a homepage photo of their own use the service page's first photo.
  const p = photos[s.id] ?? (s.id.startsWith("home-design-") ? photos[`${s.id.replace("home-", "")}-1`] : undefined);
  return p ? { ...s, src: `${p.file}.webp`, srcCard: p.secondary ? `${p.file}.webp` : `${p.file}-1200.webp`, alt: p.alt, position: p.position, fit: p.fit } : s;
};

/** Central image registry: every slot on the site. See MEDIA_SLOTS.md for the shot list. */
export const media: Record<string, MediaSlot> = Object.fromEntries(
  [...generatedSlots(), ...Object.values(fixedSlots)].map((s: MediaSlot) => [s.id, withPhoto(s)]),
);

export type MediaSlotId = string;

/** Only the slots that have a photo: galleries show these, so an empty slot never appears as an illustration. */
export const withPhotos = (ids: readonly MediaSlotId[]): MediaSlotId[] => ids.filter((id) => getMedia(id).src);

export function getMedia(id: MediaSlotId): MediaSlot {
  const slot = media[id];
  if (!slot) throw new Error(`Unknown media slot "${id}". Add it to src/content/media.ts.`);
  return slot;
}
