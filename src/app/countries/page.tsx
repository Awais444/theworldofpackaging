import type { Metadata } from "next";
import { isIndexable } from "@/content/countries";
import { JsonLd } from "@/components/seo/JsonLd";
import { collectionPage } from "@/lib/schema";
import { metaDescription, ogFor } from "@/lib/seo";
import { Plane, Ship } from "lucide-react";
import Link from "next/link";
import { site } from "@/config/site";
import { cities, cityHref } from "@/content/cities";
import { REGIONS, countries, countryHref } from "@/content/countries";
import { quoteHref } from "@/content/navigation";
import { CountryBrowser } from "@/components/countries/CountryBrowser";
import { Flag } from "@/components/countries/Flag";
import { PageHero } from "@/components/sections/PageHero";
import { Button } from "@/components/ui/Button";
import { CTABand } from "@/components/ui/CTABand";
import { Section } from "@/components/ui/Layout";
import { SectionHeader } from "@/components/ui/SectionHeader";

export const metadata: Metadata = {
  title: "Countries We Ship Packaging To",
  description: metaDescription("Packaging design and custom boxes for brands worldwide: local labelling notes, currency and shipping by air or sea from our own factory. Get a free quote."),
  alternates: { canonical: "/countries" }, openGraph: ogFor("/countries"),
};

export default function CountriesHub() {
  const withCities = countries.map((country) => ({ country, list: cities.filter((c) => c.country === country.slug) })).filter((g) => g.list.length > 0);
  return (
    <>
      <JsonLd data={collectionPage({ name: "Countries we ship packaging to", description: "Countries we ship packaging to from The World of Packaging.", path: "/countries", items: countries.filter(isIndexable).map((c) => ({ name: c.name, path: countryHref(c.slug) })) })} />
      <PageHero
        crumbs={[{ label: "Countries" }]}
        title="We design and ship packaging to brands worldwide"
        highlight="worldwide"
        intro={<p>Every country page covers local labelling notes, currency, languages and how we ship there from our own factory, by air or sea.</p>}
        actions={
          <Button href={quoteHref} size="lg" arrow>
            Get a Free Quote
          </Button>
        }
        whatsapp="packaging for my country"
      />

      <Section bg="blue">
        <SectionHeader title="Cities we work with" dark />
        <div className="mt-10 grid gap-x-10 gap-y-12 sm:grid-cols-2 lg:mt-16 lg:grid-cols-3">
          {withCities.map(({ country, list }) => (
            <div key={country.slug} className="border-t border-white/50 pt-5">
              <h3>
                <Link href={countryHref(country.slug)} className="inline-flex min-h-11 items-center gap-2 font-semibold hover:underline">
                  <Flag iso2={country.iso2} /> {country.name}
                </Link>
              </h3>
              <ul>
                {list.map((c) => (
                  <li key={c.slug}>
                    <Link href={cityHref(c)} className="block py-1.5 font-heading text-[34px] font-bold leading-[1.05] tracking-[-0.03em] hover:underline lg:text-[44px]">
                      <span className="sr-only">Packaging design in </span>
                      {c.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Section>

      <Section bg="silver-50">
        <SectionHeader title="Find your country" highlight="your" />
        <div className="mt-10">
          <CountryBrowser items={countries.map(({ slug, name, iso2, region }) => ({ slug, name, region, flag: <Flag iso2={iso2} /> }))} regions={REGIONS} />
        </div>
      </Section>

      <Section>
        <div className="grid gap-6 md:grid-cols-3">
          <div className="rounded-2xl border border-silver-300 p-6">
            <Plane aria-hidden="true" className="h-6 w-6 text-blue-600" />
            <p className="mt-3 font-heading text-h4 font-bold">Air freight</p>
            <p className="mt-2 text-ink-500">Fast, for launches and urgent stock.</p>
          </div>
          <div className="rounded-2xl border border-silver-300 p-6">
            <Ship aria-hidden="true" className="h-6 w-6 text-blue-600" />
            <p className="mt-3 font-heading text-h4 font-bold">Sea freight</p>
            <p className="mt-2 text-ink-500">Economical for production volumes when the timeline allows.</p>
            <p className="mt-3 text-sm text-ink-500">Times shown are approximate, after dispatch. Exact time and cost confirmed with your quote.</p>
          </div>
          <div className="rounded-2xl bg-blue-50 p-6">
            <p className="font-heading text-h4 font-bold">Ship flat, save more</p>
            <p className="mt-2 text-ink-500">Collapsible rigid boxes ship flat, so far more fit per carton and per container.</p>
            <Link href="/collapsible-rigid-boxes" className="mt-3 inline-block font-semibold text-blue-600 hover:underline">
              See collapsible boxes →
            </Link>
          </div>
        </div>
      </Section>

      <CTABand
          title="Packaging for your market"
          text={`Tell us where your products will be sold. We reply ${site.facts.quoteReply} with a design route, a box recommendation and shipping options.`}
          whatsapp="packaging for my country"
          primary={{ href: quoteHref, label: "Get a Free Quote" }}
        />
    </>
  );
}
