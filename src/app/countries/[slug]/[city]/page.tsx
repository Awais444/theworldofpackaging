import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CityBoxes, CityFaq, CityGuides, CityHero, CityRules, CitySectors, CityWorking } from "@/components/cities/CitySections";
import { FinalCta } from "@/components/home/HomeStory";
import { JsonLd } from "@/components/seo/JsonLd";
import { cities, cityHref, getCity } from "@/content/cities";
import { getCountry } from "@/content/countries";
import { faqPage, service } from "@/lib/schema";
import { metaDescription, ogFor } from "@/lib/seo";

type Props = { params: Promise<{ slug: string; city: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return cities.map((c) => ({ slug: c.country, city: c.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const p = await params;
  const city = getCity(p.slug, p.city);
  if (!city) return {};
  const path = cityHref(city);
  return { title: `Packaging Design ${city.name}`, description: metaDescription(city.description), alternates: { canonical: path }, openGraph: ogFor(path) };
}

export default async function CityPage({ params }: Props) {
  const p = await params;
  const city = getCity(p.slug, p.city);
  const country = getCountry(p.slug);
  if (!city || !country) notFound();
  return (
    <>
      <JsonLd
        data={[
          service({
            name: `Packaging design and custom boxes in ${city.name}`,
            description: city.lead,
            path: cityHref(city),
            category: "Packaging design and manufacturing",
            areaServed: { "@type": "City", name: city.name },
          }),
          faqPage(city.faqs),
        ]}
      />
      <CityHero city={city} country={country} />
      <CitySectors city={city} />
      <CityRules city={city} />
      <CityWorking city={city} />
      <CityBoxes city={city} />
      <CityFaq city={city} country={country} />
      <CityGuides city={city} />
      <FinalCta title={`Ready to pack your ${city.name} brand?`} whatsapp={`packaging in ${city.name}`} />
    </>
  );
}
