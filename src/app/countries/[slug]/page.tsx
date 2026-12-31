import type { Metadata } from "next";
import { metaDescription, ogFor } from "@/lib/seo";
import { notFound } from "next/navigation";
import { countries, countryHref, countryName, countryShippingFaqs, getCountry, isIndexable, type Country } from "@/content/countries";
import { JsonLd } from "@/components/seo/JsonLd";
import { CountryBoxes, CountryCities, CountryFacts, CountryFaq, CountryGuides, CountryHero, CountryLabelling, CountryLinks, CountryShipping } from "@/components/countries/CountrySections";
import { FinalCta } from "@/components/home/HomeStory";
import { faqPage, service as serviceSchema } from "@/lib/schema";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return countries.map((c) => ({ slug: c.slug }));
}

/** "A and B", or "A, B and C". */
const languageList = (c: Country) => new Intl.ListFormat("en-GB", { type: "conjunction" }).format(c.languages);
/** Short name for titles, so "United Arab Emirates" fits the 60-character limit. */
const titleName = (c: Country) => (c.slug === "uae" ? "UAE" : (c.short ?? c.name));
/** "Packaging Design X", or "Packaging: X" when that would push the full title past 60 characters. */
const pageTitle = (c: Country) => (`Packaging Design ${titleName(c)}`.length > 35 ? `Packaging: ${titleName(c)}` : `Packaging Design ${titleName(c)}`);

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const c = getCountry((await params).slug);
  if (!c) return {};
  const name = countryName(c);
  const description = `Packaging design and custom boxes for brands in ${name}: ${languageList(c)} labels, ${c.currency.code} quotes, made in our own factory. Get a free quote.`;
  return {
    title: pageTitle(c),
    description: metaDescription(description),
    alternates: { canonical: countryHref(c.slug) }, openGraph: ogFor(countryHref(c.slug)),
    robots: isIndexable(c) ? undefined : { index: false, follow: true },
  };
}

export default async function CountryPage({ params }: Props) {
  const c = getCountry((await params).slug);
  if (!c) notFound();
  // Home market (Canada): no air-or-sea question.
  const faqs = [...c.faqs, ...(c.home ? countryShippingFaqs.filter((q) => !/air or sea/i.test(q.q)) : countryShippingFaqs)];
  return (
    <>
      <JsonLd
        data={[
          serviceSchema({ name: `Packaging design and custom boxes for ${c.name}`, description: c.lead, path: countryHref(c.slug), category: "Packaging design and manufacturing", areaServed: { "@type": "Country", name: c.name } }),
          faqPage(faqs),
        ]}
      />
      <CountryHero c={c} />
      <CountryFacts c={c} />
      <CountryCities c={c} />
      <CountryLabelling c={c} />
      <CountryBoxes c={c} />
      <CountryShipping c={c} />
      <CountryLinks c={c} />
      <CountryFaq c={c} faqs={faqs} />
      <CountryGuides c={c} />
      <FinalCta title={`Ready to pack for ${countryName(c)}?`} whatsapp={`packaging in ${c.name}`} />
    </>
  );
}
