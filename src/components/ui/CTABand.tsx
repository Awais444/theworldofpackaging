import Image from "next/image";
import { site } from "@/config/site";
import { STOCK, type Photo } from "@/content/photos";
import { Button } from "./Button";
import { WhatsAppButton } from "./WhatsAppButton";

const bandPromises = [`Quote reply ${site.facts.quoteReply}`, `First concepts in ${site.facts.firstConceptHours} hours`, "Digital proof before print"];

const bandPhotos: Photo[] = [STOCK.pinkCartons, STOCK.drawerTea, STOCK.waveCartons, STOCK.pillowRibbon, STOCK.bowTieBoxes];

/** The same title always gets the same photo, and different pages get different ones. */
const photoFor = (title: string): Photo => bandPhotos[[...title].reduce((n, ch) => n + ch.charCodeAt(0), 0) % bandPhotos.length] ?? STOCK.pinkCartons;

/**
 * Closing call to action on inner pages: a packaging photo to the screen edge beside a Vibrant Blue panel that keeps
 * the question, the two buttons and the promises together. The footer hides its own small call to action when this is on the page.
 */
export function CTABand({
  title,
  text,
  primary,
  whatsapp,
  photo,
}: {
  title: string;
  text: string;
  /** The page's main next step, e.g. { href: quoteHref, label: "Get a Quote" }. */
  primary: { href: string; label: string };
  /** Topic for the pre-filled WhatsApp message, e.g. "Magnetic Closure Boxes". */
  whatsapp?: string;
  /** Defaults to a stock packaging photo. Pages about our own projects pass one of our own photos. */
  photo?: Photo;
}) {
  const p = photo ?? photoFor(title);
  return (
    <section className="home-cta grid overflow-hidden bg-blue-600 text-white lg:min-h-[36rem] lg:grid-cols-12">
      <div className="relative aspect-[4/3] sm:aspect-[2/1] lg:col-span-5 lg:aspect-auto">
        <Image src={`${p.file}-1200.webp`} alt={p.alt} fill sizes="(min-width: 1024px) 42vw, 100vw" style={{ objectPosition: p.position }} className="object-cover" />
      </div>
      <div className="flex flex-col justify-center px-[var(--gutter)] py-14 lg:col-span-7 lg:py-20 lg:pl-20 lg:pr-[max(var(--gutter),calc((100vw-77.5rem)/2))]">
        <h2 className="max-w-[14ch] font-heading text-[42px] font-bold leading-none tracking-[-0.03em] lg:text-[clamp(52px,5vw,84px)]">{title}</h2>
        <p className="mt-5 max-w-lg text-lg text-white/90 lg:mt-7">{text}</p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Button href={primary.href} variant="accent" size="lg" arrow>
            {primary.label}
          </Button>
          <WhatsAppButton topic={whatsapp} variant="white" size="lg" label="WhatsApp" />
        </div>
        <ul className="mt-10 grid gap-2 border-t border-white/40 pt-5 text-[15px] font-medium sm:grid-cols-3 sm:gap-6 lg:mt-14">
          {bandPromises.map((b) => (
            <li key={b}>{b}</li>
          ))}
        </ul>
      </div>
    </section>
  );
}
