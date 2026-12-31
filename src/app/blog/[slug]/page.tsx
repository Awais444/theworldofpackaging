import type { Metadata } from "next";
import { GuideTerms } from "@/components/blog/GuideTerms";
import { site } from "@/config/site";
import { LastUpdated } from "@/components/seo/LastUpdated";
import { metaDescription, ogFor } from "@/lib/seo";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getPost, posts } from "@/content/blog/posts";
import { designHref, getDesignService, type DesignService } from "@/content/designServices";
import { relatedGuides } from "@/content/linking";
import { quoteHref } from "@/content/navigation";
import { SplitHero } from "@/components/sections/SplitHero";
import { BlogCard, BlogCover, CategoryLabel } from "@/components/blog/BlogCard";
import { JsonLd } from "@/components/seo/JsonLd";
import { Button } from "@/components/ui/Button";
import { CTABand } from "@/components/ui/CTABand";
import { Section } from "@/components/ui/Layout";
import { Accordion } from "@/components/ui/Accordion";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { article, faqPage } from "@/lib/schema";
import { boxRefCard, type BoxCard } from "@/lib/boxView";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const post = getPost((await params).slug);
  if (!post) return {};
  return {
    title: post.seoTitle ?? post.title,
    description: metaDescription(post.description),
    alternates: { canonical: `/blog/${post.slug}` },
    openGraph: ogFor(`/blog/${post.slug}`, { type: "article", publishedTime: post.date }),
  };
}

const dateFmt = new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "long", year: "numeric" });

export default async function PostPage({ params }: Props) {
  const post = getPost((await params).slug);
  if (!post) notFound();
  const { default: Body } = await import(`@/content/blog/${post.slug}.mdx`);
  const others = relatedGuides(post);
  const services = (post.services ?? []).map(getDesignService).filter((s): s is DesignService => Boolean(s));
  const boxes = (services[0]?.recommendedBoxes ?? []).map(boxRefCard).filter((b): b is BoxCard => Boolean(b)).slice(0, 3);

  return (
    <article>
      <JsonLd data={article({ title: post.title, description: post.description, path: `/blog/${post.slug}`, date: post.date, modified: post.reviewed, image: `/blog/${post.slug}/opengraph-image` })} />
      {post.faqs && post.faqs.length > 0 && <JsonLd data={faqPage(post.faqs)} />}
      <SplitHero
        crumbs={[{ label: "Blog", href: "/blog" }, { label: post.title }]}
        title={post.title}
        media={<BlogCover post={post} priority sizes="(min-width: 1024px) 50vw, 100vw" className="!absolute inset-0 !aspect-auto rounded-none" />}
      >
        <p className="text-lead text-ink-500">{post.description}</p>
        <div className="mt-6 border-t border-silver-300 pt-5">
          <CategoryLabel post={post} />
          <LastUpdated date={new Date(post.reviewed ?? post.date)} note={`${post.readingMinutes} min read`} className="mt-3 font-semibold text-ink-900" />
          <p className="mt-1 text-sm text-ink-500">
            Written by the packaging team at {site.name}{post.reviewed ? `; regulatory sections reviewed on ${dateFmt.format(new Date(post.reviewed))}` : ""}.
          </p>
        </div>
      </SplitHero>
      <div className="container-x py-16 lg:py-28">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-16">
          <div className="min-w-0 max-w-3xl lg:col-span-8">
          <Body />
          <GuideTerms slug={post.slug} />

          {post.kind === "compliance" && (
            <aside className="mt-12 border-t border-silver-300 pt-5 text-[15px]">
              <p className="font-bold">Please note</p>
              <p className="mt-1 text-ink-500">
                This guide is general information, not legal or regulatory advice. Rules change and depend on your product and market. We lay out the text you supply; final regulatory review is yours, with your adviser.
              </p>
            </aside>
          )}

          {post.sources && post.sources.length > 0 && (
            <section className="mt-10">
              <h2 className="text-h4">Official sources</h2>
              <ul className="mt-4 space-y-2">
                {post.sources.map((s) => (
                  <li key={s.url}>
                    <a href={s.url} target="_blank" rel="noopener noreferrer" className="font-medium text-blue-600 underline decoration-blue-100 underline-offset-4 hover:decoration-blue-600">
                      {s.label}
                    </a>
                  </li>
                ))}
              </ul>
            </section>
          )}

          {post.faqs && post.faqs.length > 0 && (
            <section className="mt-12">
              <h2 className="section-title">Questions</h2>
              <div className="mt-6">
                <Accordion items={post.faqs} />
              </div>
            </section>
          )}
          </div>
          <aside className="lg:order-first lg:col-span-4">
            <div className="lg:sticky lg:top-[120px]">
              {services.length > 0 && (
                <>
                  <h2 className="font-heading text-[26px] font-bold leading-tight tracking-[-0.02em]">Need this on your packaging?</h2>
                  <ul className="mt-5">
                    {[...services.map((x) => ({ href: designHref(x.slug), name: x.name })), ...boxes].map((l) => (
                      <li key={l.href} className="border-t border-silver-300">
                        <Link href={l.href} className="group flex min-h-12 items-center justify-between gap-3 py-2.5 font-semibold hover:text-blue-600">
                          {l.name} <ArrowUpRight aria-hidden="true" className="h-4 w-4 shrink-0 text-blue-600" />
                        </Link>
                      </li>
                    ))}
                  </ul>
                </>
              )}
              <Button href={quoteHref} variant="accent" arrow className="mt-6">
                Get a Free Quote
              </Button>
            </div>
          </aside>
        </div>
      </div>
      <Section bg="silver-50">
        <h2 className="section-title">Read next</h2>
        <ul className={cn("mt-10 grid gap-4 sm:grid-cols-2", others.length === 3 && "lg:grid-cols-3", others.length > 3 && "lg:grid-cols-4")}>
          {others.map((p) => (
            <li key={p.slug}>
              <BlogCard post={p} tone="white" />
            </li>
          ))}
        </ul>
      </Section>
      <CTABand
          title="Want us to handle it?"
          text="Brief us and we take care of structure, artwork and production."
          primary={{ href: quoteHref, label: "Get a Quote" }}
        />
    </article>
  );
}
