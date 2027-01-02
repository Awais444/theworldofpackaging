import type { Metadata } from "next";
import { guidesForPage } from "@/content/linking";
import { rigidHref } from "@/lib/boxView";
import { rigidStyles } from "@/content/rigidStyles";
import { JsonLd } from "@/components/seo/JsonLd";
import { collectionPage } from "@/lib/schema";
import { metaDescription, ogFor } from "@/lib/seo";
import { site } from "@/config/site";
import { rigidHubFaqs, rigidTabs } from "@/content/hubs";
import { CanadaOrdering } from "@/components/sections/CanadaOrdering";
import { BoxHub, MaterialsTeaser, materialsTeaserItems } from "@/components/boxes/BoxHub";

export const metadata: Metadata = {
  title: "Custom Rigid Boxes",
  description: metaDescription(`Magnetic, lid & base, drawer, book, collapsible, shoulder neck, tube and window rigid boxes. ${site.facts.yearsExperience}+ years, MOQ ${site.facts.rigidMoq}, made in-house, worldwide.`),
  alternates: { canonical: "/rigid-boxes" }, openGraph: ogFor("/rigid-boxes"),
};

export default function RigidHubPage() {
  return (
    <>
      <JsonLd data={collectionPage({ name: "Custom rigid boxes", description: "Custom rigid boxes made by The World of Packaging.", path: "/rigid-boxes", items: rigidStyles.map((s) => ({ name: s.name, path: rigidHref(s.slug) })) })} />
      <BoxHub
      parent={{ label: "Boxes", href: "/boxes" }}
      crumb="Rigid Boxes"
      eyebrow="Made in our factory"
      title="Custom rigid boxes built to be kept"
      highlight="kept"
      intro={`A rigid box (also called a setup box) is made from thick greyboard, usually 1.5 to 3 mm, wrapped in printed or specialty paper. It does not fold, so it feels solid and premium and is often kept after opening. We make eight styles, including magnetic closure, lid and base, drawer and collapsible, wrapped by hand in our own factory from ${site.facts.rigidMoq} boxes per design.`}
      slot="rigid-magnetic-closure-hero"
      benefits={[
        { title: "Own factory", text: "Cut, wrapped and finished in-house, not outsourced." },
        { title: `MOQ ${site.facts.rigidMoq}`, text: "Small enough for launches, ready to scale." },
        { title: "Ships flat option", text: "Collapsible rigid boxes cut freight volume." },
        { title: "Digital proof first", text: "Approve a digital proof and 3D mockup before print." },
      ]}
      gridTitle="Choose your rigid box"
      gridHighlight="rigid"
      tabs={rigidTabs}
      supporting={
        <>
          <MaterialsTeaser items={materialsTeaserItems} />
          <CanadaOrdering />
        </>
      }
      faqs={rigidHubFaqs}
      pillar="rigid-boxes"
      guides={guidesForPage("rigid")}
      cta={{ title: "Not sure which style fits?", highlight: "style", text: "Tell us about your product and we will recommend a box." }}
    />
    </>
  );
}
