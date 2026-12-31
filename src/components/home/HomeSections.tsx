import { Boxes, Droplet, Feather, Sparkles, SquareDashed, Stamp, type LucideIcon } from "lucide-react";
import Link from "next/link";
import { site, whatsappUrl } from "@/config/site";
import { Media } from "@/components/media/Media";
import { FadeIn } from "@/components/motion/FadeIn";
import { JsonLd } from "@/components/seo/JsonLd";
import { Accordion } from "@/components/ui/Accordion";
import { Button } from "@/components/ui/Button";
import { TestimonialCard } from "@/components/ui/Cards";
import { CopyButton } from "@/components/ui/CopyButton";
import { Section } from "@/components/ui/Layout";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { TestimonialSlider } from "@/components/ui/TestimonialSlider";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";
import { faqGroups } from "@/content/faqs";
import { getMedia, type MediaSlotId } from "@/content/media";
import { publicTestimonials } from "@/content/testimonials";
import { faqPage } from "@/lib/schema";
import { cn } from "@/lib/utils";

/** zoom: close-up crop, scaled from the slot's object-position (the full-size photo is used so it stays sharp). */
type Finish = { icon: LucideIcon; slot: MediaSlotId; title: string; text: string; bestFor: string; href: string; zoom?: { scale: number; origin: string } };

// Anchors match the item ids on /finishes (slugify of the item name). Inserts have their own page.
const finishes: Finish[] = [
  { icon: Sparkles, slot: "finish-foil-stamping", title: "Foil stamping", text: "Gold, silver or holographic foil pressed with a heated die.", bestFor: "luxury, cosmetics, gifts", href: "/finishes#foil-stamping", zoom: { scale: 1.7, origin: "72% 50%" } },
  { icon: Stamp, slot: "finish-embossing", title: "Embossing", text: "Raised or debossed logos you can feel.", bestFor: "logos, rigid boxes, stationery", href: "/finishes#embossing-and-debossing", zoom: { scale: 1.6, origin: "48% 90%" } },
  { icon: Droplet, slot: "finish-spot-uv", title: "Spot UV", text: "Gloss highlights on a matte surface.", bestFor: "patterns, logos, tech", href: "/finishes#spot-uv" },
  { icon: Feather, slot: "finish-soft-touch", title: "Soft-touch", text: "Velvety lamination that resists scuffs.", bestFor: "cosmetics, skincare, retail", href: "/finishes#soft-touch-lamination", zoom: { scale: 2.2, origin: "62% 74%" } },
  { icon: SquareDashed, slot: "finish-window-patch", title: "Window patch", text: "Clear PET window to show the product.", bestFor: "food, soap, toys", href: "/finishes#window-patch", zoom: { scale: 1.25, origin: "52% 38%" } },
  { icon: Boxes, slot: "finish-custom-inserts", title: "Custom inserts", text: "EVA, card or pulp inserts cut to fit your product.", bestFor: "electronics, gift sets, PR kits", href: "/inserts", zoom: { scale: 1.5, origin: "26% 52%" } },
];

/** The slot image, optionally zoomed into a close-up. */
function Zoomed({ f, sizes }: { f: Finish; sizes: string }) {
  // No photo yet: the card stays a plain brand panel instead of an illustration.
  if (!getMedia(f.slot).src) return null;
  if (!f.zoom) return <Media slot={f.slot} fill panel="blue" sizes={sizes} card />;
  return (
    <div className="absolute inset-0" style={{ transform: `scale(${f.zoom.scale})`, transformOrigin: f.zoom.origin }}>
      <Media slot={f.slot} fill panel="blue" sizes={sizes} />
    </div>
  );
}

/** Bento card: photo or illustration fills the card; title and line sit on a bottom gradient. */
function FinishCard({ f, className, sizes, wide = false }: { f: Finish; className?: string; sizes: string; wide?: boolean }) {
  const label = (
    <>
      <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-orange-600">
        <f.icon aria-hidden="true" className="h-[18px] w-[18px]" />
      </span>
      <h3 className="mt-3 font-heading text-[20px] font-semibold leading-tight">{f.title}</h3>
      <p className="mt-1 text-sm text-white/85">{f.text}</p>
      {/* Revealed on hover/focus; always shown on touch and with reduced motion (see .finish-card in globals.css). */}
      <p className="finish-best mt-2 text-[13px] font-semibold text-orange-50">Best for: {f.bestFor}</p>
    </>
  );
  return (
    <Link
      href={f.href}
      className={cn(
        "finish-card group relative isolate block overflow-hidden bg-blue-900 focus-visible:shadow-[inset_0_0_0_4px_var(--orange-500)]",
        className,
      )}
    >
      {wide ? (
        <div className="grid h-full md:grid-cols-[2fr_3fr]">
          <div className="relative min-h-56 overflow-hidden">
            <div className="finish-img absolute inset-0">
              <Zoomed f={f} sizes={sizes} />
            </div>
          </div>
          <div className="flex flex-col justify-center bg-blue-900 p-7 text-white md:p-10">{label}</div>
        </div>
      ) : (
        <>
          <div className="finish-img absolute inset-0 -z-10">
            <Zoomed f={f} sizes={sizes} />
          </div>
          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink-900/70 via-ink-900/40 to-transparent p-5 pt-14 text-white">{label}</div>
        </>
      )}
    </Link>
  );
}

export function Finishes() {
  const [foil, embossing, spotUv, softTouch, windowPatch, inserts] = finishes as [Finish, Finish, Finish, Finish, Finish, Finish];
  const small = [embossing, spotUv, softTouch, windowPatch];
  return (
    <section className="bg-white pt-20 lg:pt-32">
      <div className="container-x">
        <SectionHeader
          title="Details people notice"
          highlight="notice"
          action={
            <Button href="/finishes" variant="ghost" arrow>
              See all finishes
            </Button>
          }
        />
      </div>
      {/* Desktop: 4 columns, foil 2×2, four 1×1, inserts full width. Tablet: 2 columns. Mobile: 1 column. */}
      <ul className="mt-10 grid md:grid-cols-2 lg:mt-14 lg:auto-rows-[24vw] lg:grid-cols-4">
        <li className="aspect-square md:col-span-2 md:aspect-[2/1] lg:row-span-2 lg:aspect-auto">
          <FinishCard f={foil} className="h-full" sizes="(min-width: 1024px) 1040px, (min-width: 768px) 100vw, 170vw" />
        </li>
        {small.map((f) => (
          <li key={f.title} className="aspect-[4/3] md:aspect-square lg:aspect-auto">
            <FinishCard f={f} className="h-full" sizes="(min-width: 1024px) 660px, (min-width: 768px) 100vw, 200vw" />
          </li>
        ))}
        <li className="md:col-span-2 lg:col-span-4">
          <FinishCard f={inserts} wide className="h-full" sizes="(min-width: 1024px) 750px, (min-width: 768px) 60vw, 150vw" />
        </li>
      </ul>
    </section>
  );
}

export function TestimonialsAndFaq() {
  const faqs = faqGroups.flatMap((g) => g.faqs).slice(0, 8);
  // Only real, approved quotes (placeholder: false); the slider stays hidden until there are at least two.
  const quotes = publicTestimonials;
  return (
    <Section>
      {quotes.length >= 2 && (
        <div className="mb-20">
          <FadeIn>
            <SectionHeader title="What clients say" highlight="say" />
          </FadeIn>
          <div className="mt-10 max-w-3xl">
            <TestimonialSlider>
              {quotes.map((t, i) => (
                <TestimonialCard key={i} quote={t.quote} name={t.name} role={t.role} placeholder={t.placeholder} />
              ))}
            </TestimonialSlider>
          </div>
        </div>
      )}
      <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-[120px]">
            <SectionHeader title="Common questions" highlight="questions" lead="Answers to what brands ask before ordering." />
            <div className="mt-8 rounded-2xl border border-silver-300 bg-white p-6">
              <p className="font-heading text-h4 font-bold">Still have questions?</p>
              <p className="mt-2 text-ink-500">Ask us directly. A real person replies, usually the same day.</p>
              <WhatsAppButton message="Hi, I have a question about packaging" size="sm" label="Ask on WhatsApp" className="mt-5" />
              {site.whatsapp && (
                <div className="mt-5 flex flex-wrap items-center gap-3">
                  <a href={whatsappUrl("Hi, I have a question about packaging") ?? undefined} target="_blank" rel="noopener noreferrer" className="select-all font-semibold text-blue-600 hover:underline">
                    {site.whatsapp}
                  </a>
                  <CopyButton value={site.whatsapp} label="WhatsApp number" />
                </div>
              )}
              <div className="mt-3 flex flex-wrap items-center gap-3">
                <a href={`mailto:${site.email}`} className="select-all break-all font-semibold text-blue-600 hover:underline">
                  {site.email}
                </a>
                <CopyButton value={site.email} label="email address" />
              </div>
            </div>
          </div>
        </div>
        <div className="lg:col-span-7">
          <Accordion items={faqs} />
          <JsonLd data={faqPage(faqs)} />
          <Button href="/faq" variant="ghost" arrow className="mt-8">
            View all FAQs
          </Button>
        </div>
      </div>
    </Section>
  );
}
