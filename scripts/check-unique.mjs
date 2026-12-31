// Shared-text check for location pages (CITY_PAGES_PLAN.md §3): compares the body text of every pair of country
// and city pages by five-word phrases. Navigation, scripts and footer are left out.
// Usage: node scripts/check-unique.mjs [baseUrl] [maxPercent]. Exits 1 when a pair is above the limit.
const base = (process.argv[2] ?? "http://localhost:3100").replace(/\/$/, "");
const max = Number(process.argv[3] ?? 60);
const xml = await (await fetch(`${base}/sitemap/countries.xml`)).text();
const paths = [...xml.matchAll(/<loc>([^<]+)/g)].map((m) => new URL(m[1]).pathname.replace(/\/$/, ""));
const cities = paths.filter((p) => p.split("/").length === 4);
const pages = paths.filter((p) => p.split("/").length > 2);

async function phrases(path) {
  const html = await (await fetch(base + path)).text();
  const main = html.slice(html.indexOf("<main"), html.indexOf("</main>")).replace(/<(script|style|nav)\b[\s\S]*?<\/\1>/g, " ").replace(/<[^>]+>/g, " ");
  const words = main.toLowerCase().replace(/&[a-z#0-9]+;/g, " ").match(/[\p{L}\p{N}']+/gu) ?? [];
  return { words: words.length, set: new Set(words.slice(4).map((_, i) => words.slice(i, i + 5).join(" "))) };
}
const text = new Map(await Promise.all(pages.map(async (p) => [p, await phrases(p)])));
const rows = [];
for (const [i, a] of pages.entries()) {
  for (const b of pages.slice(i + 1)) {
    const [x, y] = [text.get(a).set, text.get(b).set];
    const shared = [...x].filter((s) => y.has(s)).length;
    rows.push({ a, b, pct: Math.round((100 * shared) / Math.min(x.size, y.size)) });
  }
}
rows.sort((p, q) => q.pct - p.pct);
rows.slice(0, 12).forEach((r) => console.log(`${r.pct}%  ${r.a}  ${r.b}`));
const words = pages.map((c) => text.get(c).words);
const bad = rows.filter((r) => r.pct > max).length;
console.log(`${pages.length} pages (${cities.length} cities), ${Math.min(...words)}-${Math.max(...words)} words, ${rows.length} pairs: ${bad} above ${max}%`);
process.exit(bad ? 1 : 0);
