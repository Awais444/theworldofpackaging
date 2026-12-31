import { ArrowRight, ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { Fragment, type CSSProperties, type ReactNode } from "react";
import { BlogCard } from "@/components/blog/BlogCard";
import { ProductIndex } from "@/components/home/ProductIndex";
import { ScrollRail } from "@/components/home/ScrollRail";
import { Media } from "@/components/media/Media";
import { FadeIn } from "@/components/motion/FadeIn";
import { RevealText } from "@/components/motion/RevealText";
import { ScrollStage } from "@/components/motion/ScrollStage";
import { Button } from "@/components/ui/Button";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";
import { proofItems, site } from "@/config/site";
import { posts } from "@/content/blog/posts";
import { caseStudies } from "@/content/caseStudies";
import { getDesignService, homeDesignSlugs, type DesignService } from "@/content/designServices";
import hero from "@/content/heroImage.json";
import { industries } from "@/content/industries";
import { designHref, quoteHref } from "@/content/links";
import { getMedia } from "@/content/media";
import { PHOTOS, type Photo, type PhotoKey } from "@/content/photos";
import { printedStyles } from "@/content/printedStyles";
import { rigidStyles } from "@/content/rigidStyles";
import { printedCard, rigidCard, type BoxCard } from "@/lib/boxView";
import { cn } from "@/lib/utils";

const vars = (v: Record<string, string | number>) => v as CSSProperties;

/** Who we are in one sentence, then the confirmed facts as large numbers. */
export function Statement() {
  return (
    <section className="bg-white py-20 lg:py-32">
      <div className="container-x">
        <RevealText as="h2" text="We design your packaging and make it in our own factory. One team, from the first sketch to the box at your door." className="font-heading text-[30px] font-semibold leading-[1.15] tracking-[-0.02em] lg:text-[60px] lg:leading-[1.08]" />
        <ul className="mt-14 grid grid-cols-2 gap-x-6 gap-y-10 lg:mt-24 lg:grid-cols-4">
          {proofItems().map((f) => (
            <li key={f.label} className="border-t-2 border-ink-900 pt-4">
              <p className="font-heading text-[34px] font-bold leading-none tracking-[-0.02em] text-blue-600 lg:text-[56px]">
                {"number" in f ? `${f.number}${f.unit ?? ""}` : f.text}
              </p>
              <p className="mt-3 text-ink-500">{f.label}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

const WALL_COLORS = ["bg-orange-500 text-ink-900", "bg-ink-900 text-white", "bg-blue-100 text-ink-900", "bg-blue-900 text-white", "bg-silver-100 text-ink-900"];
/** Order in which the photos are pasted over the colour cards, so they do not run left to right. */
const WALL_ORDER = [2, 6, 0, 8, 4, 7, 1, 9, 3, 5];

/** Work wall: each project starts as a coloured name card and its photo is pasted over it on scroll. */
export function WorkWall() {
  return (
    <ScrollStage className="wall" desktopOnly>
      <section aria-labelledby="wall-title" className="wall-pin bg-blue-600">
        <div className="wall-head flex flex-col justify-between gap-6 p-6 text-white lg:p-8">
          <div>
            <h2 id="wall-title" className="font-heading text-[34px] font-bold leading-[1.05] tracking-[-0.02em] lg:text-[clamp(30px,3vw,52px)]">Packaging we have made</h2>
            <p className="mt-3 max-w-[40ch] text-white/90">Boxes, pouches, labels and cartons we designed and printed for brands like yours.</p>
          </div>
          <Button href="/work" variant="white" arrow className="self-start">
            View all work
          </Button>
        </div>
        {caseStudies.slice(0, 10).map((c, i) => {
          const photo: Photo = PHOTOS[c.photos.cover as PhotoKey];
          return (
            <Link key={c.slug} href={`/work/${c.slug}`} className={cn("wall-tile group", WALL_COLORS[i % WALL_COLORS.length])}>
              <span className="absolute inset-0 flex flex-col justify-between p-4 lg:p-5">
                <span className="font-heading text-[clamp(20px,2.1vw,34px)] font-bold leading-[1.02] tracking-[-0.02em]">{c.client}</span>
                <span className="text-sm font-semibold">{c.project}</span>
              </span>
              <span className="wall-photo" style={vars({ "--n": WALL_ORDER.indexOf(i) })}>
                <Image src={`${photo.file}-1200.webp`} alt={photo.alt} fill sizes="(min-width: 1024px) 17vw, 50vw" style={{ objectPosition: photo.position }} className="object-cover" />
                <span className="wall-name">
                  {c.client} <ArrowUpRight aria-hidden="true" className="h-4 w-4 shrink-0" />
                </span>
              </span>
            </Link>
          );
        })}
      </section>
    </ScrollStage>
  );
}

const panels = [
  { title: "Brand identity", text: "Logo, colour and type built to work on packaging first.", href: "/services/brand-identity", slot: "home-service-brand", color: "bg-white text-ink-900" },
  { title: "Packaging design", text: "Structure and artwork designed together, ready for print.", href: "/packaging-design", slot: "home-service-design", color: "bg-ink-900 text-white" },
  { title: "Label design", text: "Labels for bottles, jars and pouches, sized to the pack.", href: "/packaging-design/label-design", slot: "home-design-bottle-label-design", color: "bg-white text-ink-900" },
  { title: "Rigid boxes", text: `Made in our own factory, from ${site.facts.rigidMoq} boxes.`, href: "/rigid-boxes", slot: "home-service-boxes", color: "bg-blue-600 text-white" },
  { title: "Printed boxes", text: "Mailers, cartons and sleeves, printed inside and out.", href: "/printed-boxes", slot: "home-industry-apparel", color: "bg-white text-ink-900" },
];

/** Each panel hangs from the right edge of the one before it, so the row folds like a real leaflet. */
function FoldPanel({ index }: { index: number }) {
  const p = panels[index];
  if (!p) return null;
  return (
    <div className={cn("fold-panel", index > 0 && (index % 2 ? "fold-back" : "fold-front"))}>
      <Link href={p.href} className={cn("fold-face group", p.color)}>
        <span className="relative block h-[46%] min-h-44 overflow-hidden">
          <Media slot={p.slot} fill card sizes="(min-width: 1024px) 20vw, 100vw" />
        </span>
        <span className="flex flex-1 flex-col p-5 lg:p-6">
          <span className="font-heading text-[24px] font-bold leading-tight tracking-[-0.02em]">{p.title}</span>
          <span className="mt-2 text-[15px] opacity-80">{p.text}</span>
          <ArrowRight aria-hidden="true" className="mt-auto h-6 w-6 shrink-0 transition-transform group-hover:translate-x-1.5" />
        </span>
        <span aria-hidden="true" className="fold-shade" />
      </Link>
      <FoldPanel index={index + 1} />
    </div>
  );
}

/** Services as a folded leaflet that opens flat on scroll. */
export function ServicesFold() {
  return (
    <ScrollStage className="fold bg-orange-500" desktopOnly>
      <section aria-labelledby="fold-title" className="fold-pin">
        <div className="container-x">
          <h2 id="fold-title" className="max-w-[18ch] font-heading text-[34px] font-bold leading-[1.05] tracking-[-0.02em] text-ink-900 lg:text-[clamp(40px,4.4vw,64px)]">Design, branding and production</h2>
          <div className="fold-sheet">
            <FoldPanel index={0} />
          </div>
        </div>
      </section>
    </ScrollStage>
  );
}

/** "Packaging design for every product": twelve services as a large list. */
export function Products() {
  const rows = homeDesignSlugs
    .map(getDesignService)
    .filter((s): s is DesignService => Boolean(s))
    .map((s) => {
      const m = getMedia(`home-design-${s.slug}`);
      return { href: designHref(s.slug), name: s.name, text: s.short, image: m.srcCard ?? m.src!, alt: m.alt, position: m.position };
    });
  return (
    <section className="bg-white py-20 lg:py-32">
      <div className="container-x">
        <SectionHeader
          title="Packaging design for every product"
          highlight="every"
          lead="Pick your product. We design the box, label or pouch, then make it in our own factory if you want us to."
          action={
            <Button href="/packaging-design" variant="ghost" arrow>
              View all packaging design services
            </Button>
          }
        />
        <div className="mt-12 lg:mt-16">
          <ProductIndex rows={rows} />
        </div>
      </div>
    </section>
  );
}

const problems = [
  { problem: "It disappears on the shelf", why: "Too many messages, weak contrast and no clear focal point, so shoppers walk past.", fix: "One hero message, a strong colour block and a front panel tested from two metres away.", href: "/packaging-design/packaging-redesign", cta: "Packaging redesign", color: "bg-ink-900 text-white", slot: "home-industry-cbd" },
  { problem: "It arrives damaged or crushed", why: "Boxes designed without the right board, insert or shipping test fail in the post.", fix: "Structure, board and insert chosen for your product, checked on a 3D mockup and digital proof.", href: "/packaging-design/structural-dieline-design", cta: "Structural design", color: "bg-blue-600 text-white", slot: "home-industry-electronics" },
  { problem: "The print does not match the design", why: "Files made without knowing the press, paper or finish come out dull, misaligned or off-colour.", fix: "Artwork made for our own presses and finishes, proofed before production.", href: "/how-it-works", cta: "How we work", color: "bg-orange-500 text-ink-900", slot: "home-industry-chocolates" },
];

/** Three problems as full-width cards that stack on top of each other. */
export function ProblemStack() {
  return (
    <section className="bg-silver-100 py-20 lg:py-32">
      <div className="container-x">
        <SectionHeader title="Why packaging fails on shelf, and how we fix it" highlight="fix" />
        <ul className="mt-12 lg:mt-16">
          {problems.map((p, i) => (
            <li key={p.problem} className="stack-card" style={vars({ "--i": i })}>
              <div className={cn("grid overflow-hidden lg:min-h-[500px] lg:grid-cols-2", p.color)}>
                <div className="flex flex-col p-6 lg:p-12">
                  <h3 className="font-heading text-[30px] font-bold leading-[1.05] tracking-[-0.02em] lg:text-[52px]">{p.problem}</h3>
                  <p className="mt-4 max-w-[46ch] opacity-85 lg:text-lg">{p.why}</p>
                  <div className="mt-8 border-t border-current/30 pt-5 lg:mt-auto">
                    <p className="font-semibold">Our fix</p>
                    <p className="mt-1 max-w-[46ch] lg:text-lg">{p.fix}</p>
                    <Link href={p.href} className="mt-5 inline-flex items-center gap-2 font-semibold underline underline-offset-4">
                      {p.cta} <ArrowRight aria-hidden="true" className="h-4 w-4" />
                    </Link>
                  </div>
                </div>
                <div className="relative min-h-60">
                  <Media slot={p.slot} fill card sizes="(min-width: 1024px) 45vw, 100vw" />
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/** Box photos that already appear in the slider or the wall use a gallery photo instead. */
const HOME_BOX_SLOT: Record<string, string> = {
  "rigid-magnetic-closure-hero": "rigid-magnetic-closure-gallery-1",
  "printed-folding-carton-hero": "printed-folding-carton-gallery-2",
};

export function RailCard({ c }: { c: BoxCard }) {
  return (
    <li className="w-[64vw] shrink-0 snap-start sm:w-[38vw] lg:w-[25vw] lg:max-w-[400px]">
      <Link href={c.href} className="group block">
        <span className="relative block aspect-square overflow-hidden bg-silver-100">
          <Media slot={HOME_BOX_SLOT[c.slot] ?? c.slot} fill card className="transition-transform duration-700 group-hover:scale-105" sizes="(min-width: 1024px) 25vw, 64vw" />
        </span>
        <span className="mt-3 flex items-baseline justify-between gap-3">
          <span className="font-heading text-lg font-semibold group-hover:text-blue-600">{c.name}</span>
          <span className="shrink-0 text-sm text-ink-500">{c.tags[0]}</span>
        </span>
      </Link>
    </li>
  );
}

/** Sixteen box styles in two rows that slide in opposite directions. */
export function BoxRails() {
  const row = (title: string, href: string, cards: BoxCard[], reverse?: boolean) => (
    <div className="mt-12">
      <div className="container-x mb-4 flex items-baseline justify-between gap-4">
        <h3 className="text-h3">{title}</h3>
        <Link href={href} className="font-semibold text-blue-600 hover:underline">
          See all <span className="sr-only">{title.toLowerCase()}</span>
        </Link>
      </div>
      <ScrollRail label={title} reverse={reverse}>
        {cards.map((c) => (
          <RailCard key={c.href} c={c} />
        ))}
      </ScrollRail>
    </div>
  );
  return (
    <section className="overflow-hidden bg-white py-20 lg:py-32">
      <div className="container-x">
        <SectionHeader
          title="Boxes for every product"
          highlight="product"
          lead="Rigid boxes made in our factory, and printed boxes in any size."
          action={
            <Button href="/boxes" variant="ghost" arrow>
              View all boxes
            </Button>
          }
        />
      </div>
      {row("Rigid boxes", "/rigid-boxes", rigidStyles.slice(0, 8).map(rigidCard))}
      {row("Printed boxes", "/printed-boxes", printedStyles.filter((s) => s.slug !== "window").slice(0, 8).map(printedCard), true)}
    </section>
  );
}

const benefits = [
  { title: "Less freight volume", text: "Flat boxes take a fraction of the carton space of assembled rigid boxes." },
  { title: "Cheaper storage", text: "More boxes per shelf and per pallet in your warehouse." },
  { title: "Assembles in seconds", text: "Unfold the walls and they lock into a rigid box. No glue, no tools." },
];

/** One board of the 3D box: white inside, coloured outside. */
function Board({ name, children, label }: { name: string; children?: ReactNode; label?: string }) {
  return (
    <span className={`board board-${name}`}>
      <span className="board-in" />
      <span className="board-out">{label}</span>
      {children}
    </span>
  );
}

/** Collapsible box: a flat sheet that folds itself into a closed box as the section scrolls. */
export function BoxBuild() {
  return (
    <ScrollStage className="build bg-blue-900 text-white" steps={3}>
      <section aria-labelledby="build-title" className="build-pin">
        <div className="build-grid container-x">
          <div>
            <h2 id="build-title" className="font-heading text-[34px] font-bold leading-[1.05] tracking-[-0.02em] lg:text-[clamp(40px,4.4vw,64px)]">Rigid when it arrives. Flat when it ships.</h2>
            <ul className="mt-8 space-y-5 lg:mt-10">
              {benefits.map((b, i) => (
                <li key={b.title} className="build-step" data-i={i}>
                  <p className="font-heading text-xl font-bold lg:text-2xl">{b.title}</p>
                  <p className="mt-1 max-w-[44ch] text-white/85">{b.text}</p>
                </li>
              ))}
            </ul>
            <div className="mt-10 flex flex-wrap gap-3">
              <Button href="/collapsible-rigid-boxes" variant="accent" arrow>
                See collapsible boxes
              </Button>
              <Button href={quoteHref} variant="white">
                Get a quote
              </Button>
            </div>
          </div>
          <div aria-hidden="true" className="build-scene">
            <span className="build-box">
              <span className="build-shadow" />
              <Board name="base">
                <Board name="front" />
                <Board name="left" />
                <Board name="right" />
                <Board name="back">
                  <Board name="lid" label={site.shortName}>
                    <Board name="flap" />
                  </Board>
                </Board>
              </Board>
            </span>
          </div>
        </div>
      </section>
    </ScrollStage>
  );
}

const reasons = [
  { title: `${site.facts.yearsExperience}+ years`, text: "Designing, printing and making boxes for brands at home and abroad." },
  { title: "Own factory", text: "Rigid boxes are made and printed in-house, not outsourced." },
  { title: `MOQ ${site.facts.rigidMoq}`, text: `Rigid and collapsible rigid boxes from ${site.facts.rigidMoq} units.` },
  { title: "Digital proof", text: "A PDF proof and 3D mockup. Nothing is printed until you approve." },
  { title: "Premium finishes", text: "Foil, embossing, spot UV, soft-touch and custom inserts." },
  { title: "Ships worldwide", text: "By air or sea to the USA, UK, Canada, Australia, UAE and EU." },
];

/** Photo that grows from a small frame to the full width of the screen, then six reasons. */
export function FactoryStory() {
  return (
    <section className="bg-white pb-20 lg:pb-32">
      <ScrollStage mode="enter">
        <div className="grow">
          <div className="grow-frame">
            <Media slot="home-factory" fill sizes="100vw" />
          </div>
        </div>
      </ScrollStage>
      <div className="container-x mt-12 lg:mt-20">
        <SectionHeader title="One team from sketch to delivered box" highlight="delivered" />
        <ul className="mt-10 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:mt-14 lg:grid-cols-3">
          {reasons.map((r) => (
            <li key={r.title} className="border-t border-ink-900 pt-4">
              <h3 className="text-h3">{r.title}</h3>
              <p className="mt-2 max-w-[38ch] text-ink-500">{r.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

// The printing time shows only once a real lead time is confirmed in config/site.ts.
const printTime = site.facts.printedLeadTime === "TODO" ? "Timeline in your quote" : site.facts.printedLeadTime;
const steps = [
  { title: "Share your brief", body: "Tell us the product, size, quantity and where it ships.", time: "Day 1", color: "bg-blue-100 text-ink-900" },
  { title: "Design & proof", body: "Concepts, dieline, 3D mockup and a digital proof for your approval.", time: `Concepts in ${site.facts.firstConceptHours} hrs`, color: "bg-blue-600 text-white" },
  { title: "Printing", body: "Your packaging is printed, finished and checked at our press.", time: printTime, color: "bg-blue-900 text-white" },
  { title: "Delivery", body: "Packed for export and shipped by air or sea to your door.", time: "Air or sea, tracked", color: "bg-orange-500 text-ink-900" },
];

/** Four colour columns that climb into place one after another. */
export function HowItWorks() {
  return (
    <section className="overflow-hidden bg-silver-50 pt-20 lg:pt-32">
      <div className="container-x">
        <SectionHeader
          title="Four steps to your packaging"
          highlight="packaging"
          lead={`We reply to every brief ${site.facts.quoteReply}.`}
          action={
            <Button href="/how-it-works" variant="ghost" arrow>
              See full process
            </Button>
          }
        />
      </div>
      <ScrollStage mode="enter" desktopOnly>
        <ol className="mt-12 grid sm:grid-cols-2 lg:mt-16 lg:grid-cols-4">
          {steps.map((s, i) => (
            <li key={s.title} className={cn("climb flex min-h-64 flex-col p-6 lg:min-h-[440px] lg:p-8", s.color)} style={vars({ "--i": i })}>
              <span aria-hidden="true" className="font-heading text-[72px] font-bold leading-none tracking-[-0.04em] lg:text-[128px]">
                {i + 1}
              </span>
              <h3 className="mt-auto pt-8 font-heading text-[26px] font-bold leading-tight tracking-[-0.02em]">
                <span className="sr-only">Step {i + 1}: </span>
                {s.title}
              </h3>
              <p className="mt-2 opacity-90">{s.body}</p>
              <p className="mt-4 text-sm font-semibold">{s.time}</p>
            </li>
          ))}
        </ol>
      </ScrollStage>
    </section>
  );
}

/** Industries as one large running sentence of links, with small photos between the names. */
export function Industries() {
  const list = industries.slice(0, 12);
  return (
    <section className="bg-white py-20 lg:py-32">
      <div className="container-x">
        <SectionHeader
          title="Packaging for your industry"
          highlight="industry"
          action={
            <Button href="/industries" variant="ghost" arrow>
              All industries
            </Button>
          }
        />
        <ul className="mt-10 flex flex-wrap items-center gap-x-4 gap-y-3 font-heading text-[28px] font-semibold leading-[1.15] tracking-[-0.02em] lg:mt-14 lg:gap-x-7 lg:gap-y-5 lg:text-[60px]">
          {list.map((ind, i) => (
            <Fragment key={ind.slug}>
              <li>
                <Link href={`/industries/${ind.slug}`} className="group inline-flex items-center gap-3 transition-colors hover:text-blue-600 lg:gap-5">
                  <span className={cn("industry-pill relative shrink-0 overflow-hidden rounded-full bg-silver-100", i % 2 === 1 && "lg:!w-[1.1em]")}>
                    <Media slot={`home-industry-${ind.slug}`} fill card sizes="(min-width: 1024px) 160px, 80px" />
                  </span>
                  {ind.name}
                </Link>
              </li>
            </Fragment>
          ))}
        </ul>
      </div>
    </section>
  );
}

/** Latest three guides. */
export function BlogTeaser() {
  const latest = [...posts].sort((a, b) => b.date.localeCompare(a.date)).slice(0, 3);
  return (
    <section className="bg-silver-50 py-20 lg:py-32">
      <div className="container-x">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <RevealText by="letter" text="Packaging guides from our studio" className="max-w-[16ch] font-heading text-[34px] font-semibold leading-[1.05] tracking-[-0.02em] lg:text-[60px]" />
          <Button href="/blog" arrow>
            Read all guides
          </Button>
        </div>
        <ul className="mt-10 grid gap-4 md:grid-cols-3 lg:mt-14">
          {latest.map((p, i) => (
            <li key={p.slug}>
              <FadeIn delay={i * 0.08} className="h-full">
                <BlogCard post={p} tone="white" sizes="(min-width: 768px) 33vw, 100vw" />
              </FadeIn>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/** Closing block: the question in very large type with the pouch photo beside it. */
export function FinalCta({ title = "Ready to create your packaging?", whatsapp = "packaging design and boxes" }: { title?: string; whatsapp?: string }) {
  return (
    <section className="home-cta overflow-hidden bg-blue-600 text-white">
      <div className="container-x grid items-center gap-6 py-16 lg:grid-cols-12 lg:py-10">
        <div className="relative z-10 lg:col-span-7">
          <h2 className="font-heading text-[42px] font-bold leading-[0.98] tracking-[-0.03em] lg:text-[clamp(64px,7vw,104px)]">{title}</h2>
          <p className="mt-5 text-lg text-white/90">Packaging design and printing from one team.</p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button href={quoteHref} variant="accent" size="lg" arrow>
              Get a Quote
            </Button>
            <WhatsAppButton topic={whatsapp} label="WhatsApp" variant="white" />
          </div>
        </div>
        <ScrollStage mode="pass" className="lg:col-span-5">
          <picture>
            <source type="image/avif" srcSet={hero.avif} sizes="(min-width: 1024px) 45vw, 92vw" />
            <img src={hero.fallback} alt="Stand-up pouch packaging design with orange splash, granola and orange slices" width={hero.width} height={hero.height} loading="lazy" decoding="async" className="cta-pouch h-auto w-full" />
          </picture>
        </ScrollStage>
      </div>
    </section>
  );
}
