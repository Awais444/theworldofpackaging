import { ArrowUpRight, ExternalLink } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";
import { BlogCard } from "@/components/blog/BlogCard";
import { RailCard } from "@/components/home/HomeStory";
import { ScrollRail } from "@/components/home/ScrollRail";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { FadeIn } from "@/components/motion/FadeIn";
import { RevealText } from "@/components/motion/RevealText";
import { ScrollStage } from "@/components/motion/ScrollStage";
import { Accordion } from "@/components/ui/Accordion";
import { Button } from "@/components/ui/Button";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";
import { getPost } from "@/content/blog/posts";
import { cities, cityHref, type City, type CitySector } from "@/content/cities";
import { countryHref, countryName, type Country } from "@/content/countries";
import { getDesignService, type DesignService } from "@/content/designServices";
import { designHref, quoteHref } from "@/content/links";
import { boxRefCard, type BoxCard } from "@/lib/boxView";
import { cn } from "@/lib/utils";

const heading = "font-heading text-[32px] font-bold leading-[1.05] tracking-[-0.03em] lg:text-[60px]";
const dateFmt = new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
const servicesOf = (s: CitySector) => s.services.map(getDesignService).filter((x): x is DesignService => Boolean(x));

/** First screen: the city name in very large type, then one equal photo panel per local industry down to the fold. */
export function CityHero({ city, country }: { city: City; country: Country }) {
  return (
    <section className="hero-in city-hero bg-white text-ink-900">
      <div className="container-x pb-8 pt-6">
        <Breadcrumbs items={[{ label: "Countries", href: "/countries" }, { label: country.name, href: countryHref(country.slug) }, { label: city.name }]} />
        <div className="mt-6 grid gap-6 lg:mt-8 lg:grid-cols-12 lg:items-end">
          <h1 data-hero-line className="font-heading font-bold tracking-[-0.04em] lg:col-span-7">
            <span className="block text-[26px] leading-tight tracking-[-0.02em] lg:text-[36px]">Packaging design and custom boxes in </span>
            <span className="city-name block text-blue-600" style={{ "--n": Math.max(city.name.length, 6) } as CSSProperties}>{city.name}</span>
          </h1>
          <div data-hero-line className="lg:col-span-5">
            <p className="text-[17px] leading-relaxed text-ink-500 lg:text-lg">{city.lead}</p>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row lg:flex-col xl:flex-row">
              <Button href={quoteHref} variant="accent" size="lg" arrow>
                Get a Free Quote
              </Button>
              <WhatsAppButton message={`Hi, I'm in ${city.name} and need packaging.`} label="WhatsApp" variant="secondary" />
            </div>
          </div>
        </div>
      </div>
      <ul className="city-panels">
        {city.sectors.map((s, i) => (
          <li key={s.name} className="relative min-h-0">
            <a href={`#sector-${i + 1}`} className="group block h-full overflow-hidden focus-visible:shadow-[inset_0_0_0_4px_var(--orange-500)]">
              <Image src={`${s.photo.file}-1200.webp`} alt={s.photo.alt} fill preload={i === 0} sizes="(min-width: 640px) 33vw, 100vw" style={{ objectPosition: s.photo.position }} className="-z-0 object-cover" />
              <span className="absolute bottom-0 left-0 bg-white px-4 py-3 font-semibold transition-colors group-hover:bg-blue-600 group-hover:text-white lg:px-6 lg:py-4">{s.name}</span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}

/** One wide row per local industry: the sourced figure, what it means for packaging, and the services for it. */
export function CitySectors({ city }: { city: City }) {
  return (
    <section className="bg-white py-20 lg:py-32">
      <div className="container-x">
        <RevealText as="h2" text={city.sectorsTitle} className={cn(heading, "max-w-[18ch]")} />
        <ul className="mt-12 lg:mt-20">
          {city.sectors.map((s, i) => (
            <li key={s.name} id={`sector-${i + 1}`} className="grid scroll-mt-28 gap-6 border-t border-ink-900 py-8 lg:grid-cols-12 lg:gap-8 lg:py-12">
              <p className="lg:col-span-5">
                <span className="block font-heading text-[56px] font-bold leading-none tracking-[-0.04em] text-blue-600 lg:text-[104px]">{s.figure}</span>
                <span className="mt-3 block text-ink-500">{s.figureLabel}</span>
              </p>
              <div className="lg:col-span-7">
                <h3 className="font-heading text-[26px] font-bold leading-tight tracking-[-0.02em] lg:text-[36px]">{s.name}</h3>
                <p className="mt-3 max-w-[58ch] text-ink-500 lg:text-lg">{s.text}</p>
                <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-1">
                  {servicesOf(s).map((d) => (
                    <li key={d.slug}>
                      <Link href={designHref(d.slug)} className="inline-flex min-h-11 items-center gap-1.5 font-semibold text-blue-600 hover:underline">
                        {d.name} <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

const RULE_COLORS = ["bg-blue-100 text-ink-900", "bg-blue-600 text-white", "bg-blue-900 text-white", "bg-orange-500 text-ink-900"];

/** Local rules as colour columns that climb into place, then the sources. */
export function CityRules({ city }: { city: City }) {
  return (
    <section className="overflow-hidden bg-silver-50 pt-20 lg:pt-32">
      <div className="container-x">
        <h2 className={cn(heading, "max-w-[18ch]")}>{city.rulesTitle}</h2>
      </div>
      <ScrollStage mode="enter" desktopOnly>
        <ol className="mt-12 grid sm:grid-cols-2 lg:mt-16 lg:grid-cols-4">
          {city.rules.map((r, i) => (
            <li key={r.title} className={cn("climb flex min-h-64 flex-col p-6 lg:min-h-[420px] lg:p-8", RULE_COLORS[i % 4])} style={{ "--i": i } as CSSProperties}>
              <p className="font-heading text-[30px] font-bold leading-none tracking-[-0.03em] lg:text-[44px]">{r.scope}</p>
              <h3 className="mt-auto pt-8 font-heading text-[22px] font-bold leading-tight">{r.title}</h3>
              <p className="mt-2">{r.text}</p>
            </li>
          ))}
        </ol>
      </ScrollStage>
      <div className="bg-white">
        <div className="container-x grid gap-6 py-10 lg:grid-cols-12">
          <p className="text-sm text-ink-500 lg:col-span-4">
            Checked against the pages listed here on {dateFmt.format(new Date(city.lastReviewed))}. General information, not legal advice: your adviser confirms the final label text.
          </p>
          <ul className="flex flex-wrap gap-x-6 gap-y-2 lg:col-span-8" aria-label="Sources">
            {city.sources.map((s) => (
              <li key={s.url}>
                <a href={s.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 py-1 text-sm font-medium text-blue-600 hover:underline">
                  {s.label} <ExternalLink aria-hidden="true" className="h-3.5 w-3.5" />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

/** How we work with brands in this city. */
export function CityWorking({ city }: { city: City }) {
  return (
    <section className="bg-blue-600 py-20 text-white lg:py-32">
      <div className="container-x grid gap-12 lg:grid-cols-12">
        <h2 className={cn(heading, "lg:col-span-5")}>{city.workingTitle}</h2>
        <ul className="lg:col-span-7">
          {city.working.map((w) => (
            <li key={w.title} className="border-t border-white/50 py-6 lg:py-8">
              <h3 className="font-heading text-[24px] font-bold tracking-[-0.02em] lg:text-[32px]">{w.title}</h3>
              <p className="mt-2 max-w-[56ch] text-white/90 lg:text-lg">{w.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/** Box styles that suit the local industries, in one sideways row of equal photos. */
export function CityBoxes({ city }: { city: City }) {
  const cards = city.boxes.map(boxRefCard).filter((b): b is BoxCard => Boolean(b));
  return (
    <section className="overflow-hidden bg-white py-20 lg:py-32">
      <div className="container-x mb-8 flex flex-wrap items-end justify-between gap-6 lg:mb-12">
        <div>
          <h2 className={heading}>Boxes for {city.name} brands</h2>
          <p className="mt-4 max-w-[52ch] text-ink-500 lg:text-lg">{city.boxesText}</p>
        </div>
        <Button href="/boxes" variant="ghost" arrow>
          View all boxes
        </Button>
      </div>
      <ScrollRail label={`Boxes for ${city.name} brands`}>
        {cards.map((c) => (
          <RailCard key={c.href} c={c} />
        ))}
      </ScrollRail>
    </section>
  );
}

export function CityFaq({ city, country }: { city: City; country: Country }) {
  const siblings = cities.filter((c) => c.country === city.country && c.slug !== city.slug);
  return (
    <section className="bg-silver-50 py-20 lg:py-32">
      <div className="container-x grid gap-10 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <h2 className={heading}>Asked in {city.name}</h2>
          <ul className="mt-6">
            {[{ href: countryHref(country.slug), label: `Packaging in ${countryName(country)}` }, ...siblings.map((s) => ({ href: cityHref(s), label: `Packaging design in ${s.name}` }))].map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="inline-flex min-h-11 items-center gap-1.5 font-semibold text-blue-600 hover:underline">
                  {l.label} <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div className="lg:col-span-8">
          <Accordion items={city.faqs} />
        </div>
      </div>
    </section>
  );
}

/** Three guides for this city. */
export function CityGuides({ city }: { city: City }) {
  const guides = city.guideSlugs.map(getPost).filter((p): p is NonNullable<ReturnType<typeof getPost>> => Boolean(p));
  return (
    <section className="bg-white py-20 lg:py-32">
      <div className="container-x">
        <h2 className={heading}>Read before you print</h2>
        <ul className="mt-10 grid gap-4 md:grid-cols-3 lg:mt-14">
          {guides.map((p, i) => (
            <li key={p.slug}>
              <FadeIn delay={i * 0.08} className="h-full">
                <BlogCard post={p} sizes="(min-width: 768px) 33vw, 100vw" />
              </FadeIn>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
