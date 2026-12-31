import fs from "node:fs";
import path from "node:path";
import Link from "next/link";
import { glossary } from "@/content/glossary";

const esc = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

/** "Terms in this guide": glossary entries the guide's text mentions, linked to /glossary anchors. Server-only. */
export function GuideTerms({ slug, max = 10 }: { slug: string; max?: number }) {
  let text = "";
  try {
    text = fs.readFileSync(path.join(process.cwd(), "src/content/blog", `${slug}.mdx`), "utf8");
  } catch {
    return null;
  }
  const found = glossary.filter((t) => [t.term, ...(t.aliases ?? [])].some((w) => new RegExp(`\\b${esc(w)}\\b`, "i").test(text))).slice(0, max);
  if (found.length < 2) return null;
  return (
    <aside aria-labelledby="guide-terms" className="mt-12 border-t border-silver-300 pt-5">
      <h2 id="guide-terms" className="font-heading text-lg font-bold">Terms in this guide</h2>
      <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-1">
        {found.map((t) => (
          <li key={t.id}>
            <Link href={`/glossary#${t.id}`} className="inline-flex min-h-8 items-center font-semibold text-blue-600 underline decoration-blue-100 underline-offset-4 hover:decoration-blue-600">
              {t.term}
            </Link>
          </li>
        ))}
      </ul>
      <p className="mt-3 text-sm text-ink-500">
        See the full <Link href="/glossary" className="font-semibold text-blue-600 hover:underline">packaging glossary</Link>.
      </p>
    </aside>
  );
}
