import type { Metadata } from "next";
import { DesignCard } from "@/components/design/DesignCard";
import { collectionPage } from "@/lib/schema";
import { metaDescription, ogFor } from "@/lib/seo";
import Link from "next/link";
import { getPost } from "@/content/blog/posts";
import { hubFaqs, hubGuides, hubSections } from "@/content/designHubCopy";
import { CheckCircle2 } from "lucide-react";
import { site } from "@/config/site";
import { designServices } from "@/content/designServices";
import { quoteHref } from "@/content/navigation";
import { designFeeNote } from "@/content/pricing";
import { DesignHubBrowser } from "@/components/design/DesignHubBrowser";
import { PillarGuide } from "@/components/sections/PillarGuide";
import { PageHero } from "@/components/sections/PageHero";
import { JsonLd } from "@/components/seo/JsonLd";
import { Accordion } from "@/components/ui/Accordion";
import { Button } from "@/components/ui/Button";
import { CTABand } from "@/components/ui/CTABand";
import { Section } from "@/components/ui/Layout";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { faqPage } from "@/lib/schema";

export const metadata: Metadata = {
  title: "Packaging Design Services",
  description: metaDescription(`${site.facts.yearsExperience}+ years in packaging. Design for boxes, labels and pouches, made in our own factory from ${site.facts.rigidMoq} units. Concepts in 48 hours. Free quote.`),
  alternates: { canonical: "/packaging-design" }, openGraph: ogFor("/packaging-design"),
};

const reasons = [
  { title: "Designed for print", text: "Every design is drawn for the board, press and finishes it will be made with." },
  { title: "Made in our factory", text: `Rigid and printed boxes from ${site.facts.rigidMoq} units, with a digital proof before print.` },
  { title: "Fee credited", text: designFeeNote },
  { title: "Fast first concepts", text: `First directions usually within ${site.facts.firstConceptHours} hours.` },
];

const groups = [["product", "By product"], ["format", "By format"], ["service", "By goal"]] as const;
const faqs = hubFaqs;
const guides = hubGuides.map(getPost).filter((p): p is NonNullable<ReturnType<typeof getPost>> => Boolean(p));

export default function PackagingDesignHub() {
  return (
    <>
      <JsonLd data={collectionPage({ name: "Packaging design services", description: "Packaging design services from The World of Packaging.", path: "/packaging-design", items: designServices.map((d) => ({ name: d.name, path: `/packaging-design/${d.slug}` })) })} />
      <JsonLd data={faqPage(faqs)} />
      <PageHero
        crumbs={[{ label: "Packaging Design" }]}
        whatsapp="packaging design"
        title="Packaging design services for every product"
        highlight="every"
        intro={<p>Packaging design turns your product and brand into a box, label or pouch that protects, sells and meets the labelling rules.</p>}
        slotId="packaging-design-hub"
        actions={
          <>
            <Button href={quoteHref} size="lg" arrow>
              Get a Free Quote
            </Button>
          </>
        }
      />

      <Section className="!py-12 md:!py-16">
        <p className="mb-10 max-w-3xl text-ink-500">It covers structure and dieline, graphics, mandatory text and print files. Our studio designs boxes, labels, pouches and displays, with a 3D mockup and a digital proof before print, and our own press prints them.</p>
        <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {reasons.map((b) => (
            <li key={b.title} className="flex gap-3">
              <CheckCircle2 aria-hidden="true" className="mt-1 h-5 w-5 shrink-0 text-orange-500" />
              <div>
                <p className="font-heading text-lg font-bold">{b.title}</p>
                <p className="mt-1 text-sm text-ink-500">{b.text}</p>
              </div>
            </li>
          ))}
        </ul>
      </Section>

      <Section>
        <SectionHeader title="Find your packaging design service" highlight="your" />
        <div className="mt-10">
          <DesignHubBrowser items={designServices.map((d) => ({ slug: d.slug, name: d.name, short: d.short, group: d.group, formats: d.formats, card: <DesignCard s={d} /> }))} />
        </div>
      </Section>

      <PillarGuide name="packaging-design" before={hubSections} guides={guides.map((g) => ({ href: `/blog/${g.slug}`, label: g.title }))} />

      <Section>
        <SectionHeader title="Every packaging design service" highlight="Every" />
        <div className="mt-10 grid gap-10 md:grid-cols-3 md:gap-12">
          {groups.map(([id, label]) => (
            <div key={id}>
              <h3 className="border-b border-ink-900 pb-3 font-heading text-lg font-bold">{label}</h3>
              <ul className="mt-3">
                {designServices.filter((d) => d.group === id).map((d) => (
                  <li key={d.slug}>
                    <Link href={`/packaging-design/${d.slug}`} className="block py-1.5 text-ink-800 hover:text-blue-600 hover:underline">
                      {d.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Section>

      <Section bg="silver-50">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionHeader title="Packaging design questions" highlight="questions" />
          </div>
          <div className="lg:col-span-8">
            <Accordion items={faqs} />
          </div>
        </div>
      </Section>

      <CTABand
          title="Tell us what you are packaging"
          text="Send your product details. We recommend a design route and a box, and quote both."
          whatsapp="packaging design"
          primary={{ href: quoteHref, label: "Get a Free Quote" }}
        />
    </>
  );
}
