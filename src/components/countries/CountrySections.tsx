import { ArrowUpRight, ExternalLink } from "lucide-react";
import Link from "next/link";
import type { CSSProperties } from "react";
import { BlogCard } from "@/components/blog/BlogCard";
import { RailCard } from "@/components/home/HomeStory";
import { ScrollRail } from "@/components/home/ScrollRail";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { Media } from "@/components/media/Media";
import { RevealText } from "@/components/motion/RevealText";
import { Accordion } from "@/components/ui/Accordion";
import { Button } from "@/components/ui/Button";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";
import { shippingNote, site } from "@/config/site";
import { getPost } from "@/content/blog/posts";
import { cityHref, getCity } from "@/content/cities";
import { countryHref, countryName, formatTime, nearbyCountries, shippingTimes, type Country } from "@/content/countries";
import { getDesignService, industryDesignService, type DesignService } from "@/content/designServices";
import { industries, type Industry } from "@/content/industries";
import { designHref, quoteHref } from "@/content/links";
import type { Faq } from "@/content/rigidStyles";
import { boxRefCard, type BoxCard } from "@/lib/boxView";
import { cn } from "@/lib/utils";
import { Flag } from "./Flag";

const heading = "font-heading text-[32px] font-bold leading-[1.05] tracking-[-0.03em] lg:text-[60px]";
const dateFmt = new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
const industriesOf = (c: Country) => c.topIndustries.map((slug) => industries.find((i) => i.slug === slug)).filter((i): i is Industry => Boolean(i));
const industryHref = (slug: string) => (industryDesignService[slug] ? designHref(industryDesignService[slug]!) : `/industries/${slug}`);

/** First screen: the country name in very large type, then photos of its three main industries down to the fold. */
export function CountryHero({ c }: { c: Country }) {
  return (
    <section className="hero-in city-hero bg-white text-ink-900">
      <div className="container-x pb-8 pt-6">
        <Breadcrumbs items={[{ label: "Countries", href: "/countries" }, { label: c.name }]} />
        <div className="mt-6 grid gap-6 lg:mt-8 lg:grid-cols-12 lg:items-end">
          <h1 data-hero-line className="font-heading font-bold tracking-[-0.04em] lg:col-span-7">
            <span className="block text-[26px] leading-tight tracking-[-0.02em] lg:text-[36px]">Packaging design and custom boxes in </span>
            <span className="city-name block text-blue-600" style={{ "--n": Math.max(c.name.length, 6) } as CSSProperties}>
              {c.name}
            </span>
          </h1>
          <div data-hero-line className="lg:col-span-5">
            <p className="text-[17px] leading-relaxed text-ink-500 lg:text-lg">{c.lead}</p>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row lg:flex-col xl:flex-row">
              <Button href={quoteHref} variant="accent" size="lg" arrow>
                Get a Free Quote
              </Button>
              <WhatsAppButton message={`Hi, I'm in ${c.name} and need packaging.`} label="WhatsApp" variant="secondary" />
            </div>
          </div>
        </div>
      </div>
      <ul className="city-panels">
        {industriesOf(c)
          .slice(0, 3)
          .map((ind, i) => (
            <li key={ind.slug} className="relative min-h-0">
              <Link href={industryHref(ind.slug)} className="group block h-full overflow-hidden focus-visible:shadow-[inset_0_0_0_4px_var(--orange-500)]">
                <Media slot={`industry-${ind.slug}-hero`} fill priority={i === 0} sizes="(min-width: 640px) 33vw, 100vw" />
                <span className="absolute bottom-0 left-0 bg-white px-4 py-3 font-semibold transition-colors group-hover:bg-blue-600 group-hover:text-white lg:px-6 lg:py-4">{ind.name}</span>
              </Link>
            </li>
          ))}
      </ul>
    </section>
  );
}

/** What is particular about this market, beside the practical facts. */
export function CountryFacts({ c }: { c: Country }) {
  const facts = [
    { label: "Quoted in", value: `${c.currency.name} (${c.currency.code})` },
    { label: "Label language", value: c.languages.join(", ") },
    { label: "Units on pack", value: c.measurement === "both" ? "Metric and US customary" : c.measurement === "metric" ? "Metric" : "Imperial" },
    { label: "Smallest rigid order", value: `${site.facts.rigidMoq} boxes` },
  ];
  const [first, ...rest] = c.marketNotes;
  return (
    <section className="bg-white py-20 lg:py-32">
      <div className="container-x">
        <RevealText as="h2" text={first ?? c.lead} className="max-w-[30ch] font-heading text-[28px] font-bold leading-[1.12] tracking-[-0.03em] lg:text-[48px]" />
        <div className="mt-12 grid gap-10 lg:mt-20 lg:grid-cols-12">
          <div className="space-y-5 text-ink-500 lg:col-span-5 lg:text-lg">
            {rest.map((p) => (
              <p key={p.slice(0, 40)}>{p}</p>
            ))}
            {c.seasons && c.seasons.length > 0 && (
              <div className="text-ink-900">
                <h3 className="font-heading text-[24px] font-bold tracking-[-0.02em]">Busy seasons to plan for</h3>
                <ul className="mt-3 text-base">
                  {c.seasons.map((s) => (
                    <li key={s} className="border-t border-silver-300 py-3">
                      {s}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
          <dl className="lg:col-span-6 lg:col-start-7">
            {facts.map((f) => (
              <div key={f.label} className="grid gap-1 border-t border-ink-900 py-5 sm:grid-cols-[11rem_1fr] sm:items-baseline">
                <dt className="text-ink-500">{f.label}</dt>
                <dd className="font-heading text-[22px] font-bold leading-tight tracking-[-0.02em] lg:text-[28px]">{f.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}

/** Cities as large rows; a city with its own page is a link. */
export function CountryCities({ c }: { c: Country }) {
  if (!c.cities?.length) return null;
  return (
    <section className="bg-blue-600 py-20 text-white lg:py-32">
      <div className="container-x">
        <h2 className={heading}>Cities we work with</h2>
        <ul className="mt-10 lg:mt-16">
          {c.cities.map((city) => {
            const linked = Boolean(getCity(c.slug, city.slug));
            const row = (
              <span className="grid gap-2 py-6 lg:grid-cols-12 lg:items-baseline lg:py-8">
                <span className="flex items-center gap-3 font-heading text-[34px] font-bold leading-none tracking-[-0.03em] lg:col-span-6 lg:text-[64px]">
                  {linked && <span className="sr-only">Packaging design in </span>}
                  {city.name}
                  {linked && <ArrowUpRight aria-hidden="true" className="h-7 w-7 transition-transform group-hover:-translate-y-1 group-hover:translate-x-1 lg:h-11 lg:w-11" />}
                </span>
                <span className="max-w-[52ch] text-white/90 lg:col-span-6 lg:text-lg">{city.note}</span>
              </span>
            );
            return (
              <li key={city.slug} className="border-t border-white/50">
                {linked ? (
                  <Link href={cityHref({ country: c.slug, slug: city.slug })} className="group block focus-visible:shadow-[inset_0_0_0_3px_#fff]">
                    {row}
                  </Link>
                ) : (
                  row
                )}
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

/** Labelling rules with their official sources, or a short note where no verified summary exists yet. */
export function CountryLabelling({ c }: { c: Country }) {
  const name = countryName(c);
  const { summary, keyPoints, sources, lastReviewed, authority } = c.labelling;
  return (
    <section className="bg-silver-50 py-20 lg:py-32">
      <div className="container-x grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-[120px]">
            <h2 className={cn(heading, "lg:text-[52px]")}>Labels in {name}</h2>
            <p className="mt-5 text-ink-500 lg:text-lg">
              {summary || `Rules in ${name} depend on your product. Confirm the language, text and any registration with your importer or adviser before the artwork is final.`}
            </p>
            {sources.length > 0 && (
              <>
                <p className="mt-6 text-sm text-ink-500">
                  {authority && `${authority}. `}Last reviewed {dateFmt.format(new Date(lastReviewed))}. General information, not legal advice.
                </p>
                <ul className="mt-3">
                  {sources.map((s) => (
                    <li key={s.url}>
                      <a href={s.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 py-1 text-sm font-medium text-blue-600 hover:underline">
                        {s.label} <ExternalLink aria-hidden="true" className="h-3.5 w-3.5 shrink-0" />
                      </a>
                    </li>
                  ))}
                </ul>
              </>
            )}
          </div>
        </div>
        {keyPoints.length > 0 && (
          <ol className="lg:col-span-7">
            {keyPoints.map((k, i) => (
              <li key={k} className="grid grid-cols-[3rem_1fr] gap-4 border-t border-ink-900 py-6 lg:grid-cols-[6rem_1fr] lg:py-8">
                <span aria-hidden="true" className="font-heading text-[32px] font-bold leading-none tracking-[-0.03em] text-blue-600 lg:text-[52px]">
                  {i + 1}
                </span>
                <span className="font-medium lg:text-xl lg:leading-snug">{k}</span>
              </li>
            ))}
          </ol>
        )}
      </div>
    </section>
  );
}

export function CountryBoxes({ c }: { c: Country }) {
  const cards = c.recommendedBoxes.map(boxRefCard).filter((b): b is BoxCard => Boolean(b));
  const title = `Boxes for brands in ${countryName(c)}`;
  return (
    <section className="overflow-hidden bg-white py-20 lg:py-32">
      <div className="container-x mb-8 flex flex-wrap items-end justify-between gap-6 lg:mb-12">
        <h2 className={cn(heading, "max-w-[18ch]")}>{title}</h2>
        <Button href="/boxes" variant="ghost" arrow>
          View all boxes
        </Button>
      </div>
      <ScrollRail label={title}>
        {cards.map((b) => (
          <RailCard key={b.href} c={b} />
        ))}
      </ScrollRail>
    </section>
  );
}

export function CountryShipping({ c }: { c: Country }) {
  const name = countryName(c);
  const ship = shippingTimes(c);
  const rows = c.home
    ? [
        { title: "Local delivery", time: "Confirmed with your quote", text: "To your address, warehouse or 3PL, with no import paperwork." },
        { title: "Flat or assembled", time: "Your choice", text: c.shipping.collapsibleTip },
      ]
    : [
        { title: "By air", time: formatTime(ship.air, ship.airApprox), text: "For launches and urgent stock, delivered to your address, warehouse or 3PL." },
        { title: "By sea", time: formatTime(ship.sea, ship.seaApprox), text: "For full production runs, usually to a port and then by road." },
        { title: "Packed flat", time: "Less space, lower freight", text: c.shipping.collapsibleTip },
      ];
  return (
    <section className="bg-orange-500 py-20 text-ink-900 lg:py-32">
      <div className="container-x">
        <h2 className={heading}>{c.home ? `Delivery across ${name}` : `Shipping to ${name}`}</h2>
        <ul className={cn("mt-10 grid gap-8 lg:mt-16", rows.length === 3 ? "lg:grid-cols-3" : "lg:grid-cols-2")}>
          {rows.map((r) => (
            <li key={r.title} className="border-t-2 border-ink-900 pt-5">
              <h3 className="text-lg font-semibold">{r.title}</h3>
              <p className="mt-2 font-heading text-[28px] font-bold leading-[1.05] tracking-[-0.03em] lg:text-[40px]">{r.time}</p>
              <p className="mt-3 max-w-[44ch]">{r.text}</p>
            </li>
          ))}
        </ul>
        {(ship.airApprox || ship.seaApprox) && !c.home && <p className="mt-8 text-sm">{shippingNote}</p>}
        <Link href="/shipping" className="mt-6 inline-flex min-h-11 items-center gap-1.5 font-semibold underline underline-offset-4">
          How shipping works <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
        </Link>
      </div>
    </section>
  );
}

/** Design services and industries for this market, as two plain lists of links. */
export function CountryLinks({ c }: { c: Country }) {
  const services = c.recommendedServices.map(getDesignService).filter((s): s is DesignService => Boolean(s));
  const lists = [
    { title: "Design services", items: services.map((s) => ({ href: designHref(s.slug), label: s.name })) },
    { title: "Industries", items: industriesOf(c).map((i) => ({ href: `/industries/${i.slug}`, label: i.name })) },
  ];
  return (
    <section className="bg-white py-20 lg:py-32">
      <div className="container-x grid gap-14 lg:grid-cols-2 lg:gap-16">
        {lists.map((l) => (
          <div key={l.title}>
            <h2 className={cn(heading, "lg:text-[44px]")}>{l.title}</h2>
            <ul className="mt-6 lg:mt-8">
              {l.items.map((i) => (
                <li key={i.href} className="border-t border-silver-300">
                  <Link href={i.href} className="group flex min-h-14 items-center justify-between gap-4 py-3 font-heading text-[20px] font-semibold tracking-[-0.02em] hover:text-blue-600 lg:text-[24px]">
                    {i.label} <ArrowUpRight aria-hidden="true" className="h-5 w-5 shrink-0 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}

export function CountryFaq({ c, faqs }: { c: Country; faqs: Faq[] }) {
  const nearby = nearbyCountries(c);
  return (
    <section className="bg-silver-50 py-20 lg:py-32">
      <div className="container-x grid gap-10 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <h2 className={cn(heading, "lg:text-[44px]")}>Asked in {countryName(c)}</h2>
          {nearby.length > 0 && (
            <nav aria-label="Nearby countries" className="mt-6">
              <ul>
                {nearby.map((n) => (
                  <li key={n.slug}>
                    <Link href={countryHref(n.slug)} className="inline-flex min-h-11 items-center gap-2 font-semibold text-blue-600 hover:underline">
                      <Flag iso2={n.iso2} /> {n.name}
                    </Link>
                  </li>
                ))}
                <li>
                  <Link href="/countries" className="inline-flex min-h-11 items-center gap-1.5 font-semibold text-blue-600 hover:underline">
                    All countries <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
                  </Link>
                </li>
              </ul>
            </nav>
          )}
        </div>
        <div className="lg:col-span-8">
          <Accordion items={faqs} />
        </div>
      </div>
    </section>
  );
}

export function CountryGuides({ c }: { c: Country }) {
  const guides = (c.guideSlugs ?? []).map(getPost).filter((p): p is NonNullable<ReturnType<typeof getPost>> => Boolean(p));
  if (!guides.length) return null;
  return (
    <section className="bg-white py-20 lg:py-32">
      <div className="container-x">
        <h2 className={heading}>Read before you print</h2>
        <ul className={cn("mt-10 grid gap-4 md:grid-cols-2 lg:mt-14", guides.length === 3 && "lg:grid-cols-3", guides.length > 3 && "lg:grid-cols-4")}>
          {guides.map((p) => (
            <li key={p.slug}>
              <BlogCard post={p} sizes="(min-width: 768px) 33vw, 100vw" />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
