import { designHref } from "@/content/links";
import { PHOTOS, STOCK, type Photo } from "@/content/photos";

export type WorkItem = { image: string; alt: string; href: string };

/** Homepage curved slider: one bright photo per kind of packaging, linked to the page about it. */
const SLIDER: Array<[Photo, string]> = [
  [STOCK.pinkCartons, designHref("cosmetic-packaging-design")],
  [STOCK.coffeeYellow, designHref("coffee-tea-packaging-design")],
  [PHOTOS.magnetic, "/rigid-boxes/magnetic-closure"],
  [STOCK.gummyPouches, designHref("pouch-packaging-design")],
  [STOCK.serumIllustrated, designHref("skincare-packaging-design")],
  [STOCK.salveJars, designHref("cbd-packaging-design")],
  [PHOTOS.soapCartons, "/printed-boxes/folding-carton"],
  [STOCK.matchaTubes, "/rigid-boxes/tube"],
  [STOCK.proteinBars, designHref("food-packaging-design")],
  [STOCK.waveCartons, designHref("box-packaging-design")],
  [STOCK.cosmeticTubes, designHref("label-design")],
  [STOCK.tealMailer, "/printed-boxes/mailer"],
];

export const sliderItems: WorkItem[] = SLIDER.map(([photo, href]) => ({ image: `${photo.file}-1200.webp`, alt: photo.alt, href }));
