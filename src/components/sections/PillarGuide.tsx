import fs from "node:fs";
import path from "node:path";
import Link from "next/link";
import type { ComponentPropsWithoutRef, ReactNode } from "react";
import { Section } from "@/components/ui/Layout";
import { slugify } from "@/lib/utils";

export type PillarName = "boxes" | "rigid-boxes" | "printed-boxes" | "collapsible-rigid-boxes" | "materials" | "finishes" | "inserts" | "packaging-design";

const textOf = (n: ReactNode): string => (typeof n === "string" ? n : Array.isArray(n) ? n.map(textOf).join("") : "");
const H2 = ({ children, ...p }: ComponentPropsWithoutRef<"h2">) => (
  <h2 id={slugify(textOf(children))} className="text-h2 mb-5 mt-16 scroll-mt-28 first:mt-0 lg:mt-20" {...p}>
    {children}
  </h2>
);

type Props = {
  name: PillarName;
  /** Sections that come before the guide body, from typed content. */
  before?: Array<{ h2: string; paragraphs: string[] }>;
  guides?: Array<{ href: string; label: string }>;
};

/** The long read of a pillar page: an MDX body with its contents list beside it. */
export async function PillarGuide({ name, before = [], guides }: Props) {
  const { default: Body } = await import(`@/content/pillars/${name}.mdx`);
  const source = fs.readFileSync(path.join(process.cwd(), "src/content/pillars", `${name}.mdx`), "utf8");
  const headings = [...before.map((s) => s.h2), ...[...source.matchAll(/^## (.+?)\r?$/gm)].map((m) => m[1]!)];
  const toc = (
    <ol className="space-y-2.5">
      {headings.map((h) => (
        <li key={h}>
          <a href={`#${slugify(h)}`} className="block text-[15px] leading-snug text-ink-500 hover:text-blue-600">
            {h}
          </a>
        </li>
      ))}
    </ol>
  );
  return (
    <Section>
      <div className="grid gap-10 lg:grid-cols-[15rem_minmax(0,1fr)] lg:gap-16 xl:gap-24">
        <nav aria-label="On this page">
          <details className="border-y border-silver-300 lg:hidden">
            <summary className="flex min-h-14 cursor-pointer items-center font-heading text-lg font-bold">On this page</summary>
            <div className="pb-5">{toc}</div>
          </details>
          <div className="hidden lg:sticky lg:top-28 lg:block lg:max-h-[calc(100svh-9rem)] lg:overflow-y-auto">
            <p className="mb-4 font-heading text-lg font-bold">On this page</p>
            {toc}
            {guides && (
              <>
                <p className="mb-4 mt-8 font-heading text-lg font-bold">Related guides</p>
                <ul className="space-y-2.5">
                  {guides.map((g) => (
                    <li key={g.href}>
                      <Link href={g.href} className="block text-[15px] leading-snug text-blue-600 hover:underline">
                        {g.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </>
            )}
          </div>
        </nav>
        <article className="min-w-0 max-w-[50rem]">
          {before.map((s) => (
            <section key={s.h2} className="mb-16 lg:mb-20">
              <H2>{s.h2}</H2>
              {s.paragraphs.map((p) => (
                <p key={p.slice(0, 40)} className="my-5 text-lg leading-relaxed">
                  {p}
                </p>
              ))}
            </section>
          ))}
          <Body components={{ h2: H2 }} />
        </article>
      </div>
    </Section>
  );
}
