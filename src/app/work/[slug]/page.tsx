import { PHOTOS } from "@/content/photos";
import type { Metadata } from "next";
import { metaDescription, ogFor } from "@/lib/seo";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getCaseStudy, publicCaseStudies as caseStudies } from "@/content/caseStudies";
import { SplitHero } from "@/components/sections/SplitHero";
import { JsonLd } from "@/components/seo/JsonLd";
import { getMedia, type MediaSlotId } from "@/content/media";
import { caseStudy } from "@/lib/schema";
import { Media } from "@/components/media/Media";
import { StatCard } from "@/components/ui/Cards";
import { CTABand } from "@/components/ui/CTABand";
import { Section } from "@/components/ui/Layout";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Tag } from "@/components/ui/Tag";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return caseStudies.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const study = getCaseStudy((await params).slug);
  if (!study) return {};
  return {
    title: `${study.client} Packaging`,
    description: metaDescription(study.summary),
    alternates: { canonical: `/work/${study.slug}` },
    openGraph: ogFor(`/work/${study.slug}`),
    // Sample projects stay out of search until replaced with real work.
  };
}

/** Case study (CLAUDE.md §7.5). */
export default async function CaseStudyPage({ params }: Props) {
  const study = getCaseStudy((await params).slug);
  if (!study) notFound();
  const index = caseStudies.findIndex((c) => c.slug === study.slug);
  const next = caseStudies[(index + 1) % caseStudies.length]!;

  const meta = [
    { label: "Client", value: study.client },
    { label: "Industry", value: study.industry },
    { label: "Services", value: study.services.join(", ") },
    ...(study.year ? [{ label: "Year", value: study.year }] : []),
  ];

  return (
    <article>
      <JsonLd data={caseStudy({ name: `${study.client}: ${study.project}`, description: study.summary, path: `/work/${study.slug}`, industry: study.industry, services: study.services, image: getMedia(study.coverSlot as MediaSlotId).src, year: study.year })} />
      <SplitHero
        crumbs={[{ label: "Work", href: "/work" }, { label: study.client }]}
        title={`${study.client}: ${study.project}`}
        media={<Media slot={study.coverSlot} panel="blue" fill priority sizes="(min-width: 1024px) 50vw, 100vw" />}
      >
        <p className="text-lead text-ink-500">{study.summary}</p>
        {study.placeholder && <Tag tone="orange" className="mt-4">Sample project</Tag>}
        <dl className="mt-8 grid gap-x-8 sm:grid-cols-2">
          {meta.map((m) => (
            <div key={m.label} className="border-t border-silver-300 py-3">
              <dt className="text-sm text-ink-500">{m.label}</dt>
              <dd className="font-semibold">{m.value}</dd>
            </div>
          ))}
        </dl>
      </SplitHero>

      <Section>
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionHeader title="The brief" highlight="brief" />
          </div>
          <p className="text-lead lg:col-span-8">{study.challenge}</p>
        </div>
      </Section>

      <Section bg="silver-50">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionHeader title="Our approach" highlight="approach" />
            <div className="mt-6 flex flex-wrap gap-2">
              {study.spec.map((s) => (
                <Tag key={s}>{s}</Tag>
              ))}
            </div>
          </div>
          <ol className="space-y-6 lg:col-span-8">
            {study.solution.map((s, i) => (
              <li key={i} className="flex gap-5 rounded-2xl bg-white p-6">
                <span className="font-heading text-3xl font-bold text-blue-600">0{i + 1}</span>
                <p className="text-lg">{s}</p>
              </li>
            ))}
          </ol>
        </div>
      </Section>

      <Section>
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionHeader title="The finished packaging" highlight="finished" />
          </div>
          <ul className="grid gap-3 sm:grid-cols-2 lg:col-span-8">
            {study.made.map((m) => (
              <li key={m} className="flex gap-3 rounded-2xl border border-silver-300 p-4">
                <CheckCircle2 aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0 text-blue-600" />
                <span>{m}</span>
              </li>
            ))}
          </ul>
        </div>
        {study.gallery.length > 0 && (
          <div className="mt-12 grid gap-4 sm:grid-cols-2 md:gap-6">
            {study.gallery.map((slot) => (
              <Media key={slot} slot={slot} card sizes="(min-width: 640px) 50vw, 100vw" />
            ))}
          </div>
        )}
      </Section>

      <Section bg="blue-50">
        <SectionHeader title="Results" highlight="Results" />
        {study.results.length > 0 ? (
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {study.results.map((r) => (
              <StatCard key={r.label} value={r.value} label={r.label} />
            ))}
          </div>
        ) : (
          <p className="mt-6 max-w-2xl text-ink-500">Results for this project are being confirmed with the client and will be added here.</p>
        )}
      </Section>

      <Link href={`/work/${next.slug}`} className="group block border-t border-silver-300 bg-white">
        <div className="container-x flex flex-wrap items-center justify-between gap-6 py-14 md:py-20">
          <div>
            <p className="text-eyebrow text-blue-600">Next project</p>
            <p className="text-h2 mt-3 transition-colors group-hover:text-blue-600">{next.client}: {next.project}</p>
            <p className="mt-2 text-ink-500">{next.summary}</p>
          </div>
          <span className="inline-flex h-14 w-14 items-center justify-center rounded-full bg-blue-600 text-white transition-transform group-hover:translate-x-1">
            <ArrowRight aria-hidden="true" className="h-6 w-6" />
          </span>
        </div>
      </Link>

      <CTABand
          title="Start your project" photo={PHOTOS.soapSet}
          text="Brand, packaging and production from one team. Tell us what you are launching."
          primary={{ href: "/start-a-project", label: "Start a Project" }}
        />
    </article>
  );
}
