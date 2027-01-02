// Builds the topical map from the last production build and checks it.
// Reads .next/server/app (run `npm run build` first) and seo-research/theworldofpackaging/strategy/keywords.tsv.
// Writes seo-research/theworldofpackaging/strategy/page-map.csv: one row per indexable URL with cluster, pillar, keyword, intent and real links.
// Errors (exit 1): two pages with the same primary query, title or H1; a page with no query; a page its pillar never links
// to; a page that never links back to its pillar; a page with no contextual link in.
import fs from "node:fs";

const root = ".next/server/app/";
const text = (s = "") => s.replace(/<[^>]+>/g, "").replace(/&amp;/g, "&").replace(/&#x27;|&#39;/g, "'").replace(/&quot;/g, '"').replace(/\s+/g, " ").trim();
const SKIP = /^\/(_|design-system|configure|get-a-quote|start-a-project|contact|privacy|terms|index)|\/page\/\d+$/;

const words = Object.fromEntries(
  fs.readFileSync("seo-research/theworldofpackaging/strategy/keywords.tsv", "utf8").split(/\r?\n/).filter((l) => l && !l.startsWith("#")).map((l) => {
    const [url, primary, supporting = "", intent = ""] = l.split("\t");
    return [url, { primary, supporting, intent }];
  }),
);
// Design services keep their query next to their copy.
for (const f of ["a", "b", "c"]) {
  const src = fs.readFileSync(`src/content/designServices.longform.${f}.ts`, "utf8");
  for (const m of src.matchAll(/^ {2}"?([a-z0-9-]+)"?: \{\s*keyword: "([^"]+)"/gm)) words[`/packaging-design/${m[1]}`] ??= { primary: m[2], supporting: "", intent: "" };
}

const html = (f) => fs.readFileSync(root + f, "utf8");
const pages = new Map();
for (const f of fs.readdirSync(root, { recursive: true }).map(String)) {
  if (!f.endsWith(".html")) continue;
  const url = f === "index.html" ? "/" : "/" + f.replace(/\\/g, "/").slice(0, -5);
  if (url !== "/" && SKIP.test(url)) continue;
  const h = html(f);
  if (/<meta name="robots" content="[^"]*noindex/.test(h)) continue;
  const canonical = h.match(/rel="canonical" href="https?:\/\/[^/"]+([^"]*)"/)?.[1].replace(/\/$/, "") || "/";
  if (canonical !== url) continue;
  const main = h.slice(h.indexOf("<main"), h.lastIndexOf("</main>"));
  pages.set(url, {
    title: text(h.match(/<title>(.*?)<\/title>/)?.[1]).replace(" | The World of Packaging", ""),
    h1: text(main.match(/<h1[^>]*>([\s\S]*?)<\/h1>/)?.[1]),
    links: new Set([...main.matchAll(/href="(\/[^"#?]*)/g)].map((m) => m[1].replace(/(.)\/$/, "$1"))),
  });
}

/** cluster, pillar (parent that must link down and be linked back), section, page kind */
function place(u) {
  const p = u.split("/");
  if (u === "/") return ["Brand", "", "core", "root"];
  if (p[1] === "packaging-design") return ["Packaging design", p[2] ? "/packaging-design" : "/", "core", p[2] ? "service" : "pillar"];
  if (["boxes", "collapsible-rigid-boxes", "rigid-boxes", "printed-boxes"].includes(p[1])) return ["Boxes", u === "/boxes" ? "/" : p[2] ? `/${p[1]}` : "/boxes", "core", p[2] ? "product" : "pillar"];
  if (["materials", "finishes", "inserts"].includes(p[1])) return ["Box specification", "/boxes", "core", "pillar"];
  if (p[1] === "industries") return ["Packaging by industry", p[2] ? "/industries" : "/", "core", p[2] ? "industry" : "pillar"];
  if (["services", "packages"].includes(p[1])) return ["Branding", p[1] === "services" && !p[2] ? "/" : "/services", "core", p[2] ? "service" : "pillar"];
  if (p[1] === "countries") return ["Countries and cities", p[3] ? `/countries/${p[2]}` : p[2] ? "/countries" : "/", "core", p[3] ? "city" : p[2] ? "country" : "pillar"];
  if (p[1] === "blog") return [p[2] === "category" ? "Guides" : "Guides", p[2] ? "/blog" : "/", "outer", p[2] === "category" ? "category" : p[2] ? "guide" : "pillar"];
  if (p[1] === "work") return ["Work", p[2] ? "/work" : "/", "core", p[2] ? "case study" : "pillar"];
  return ["Company and trust", "/", "core", "trust"];
}
const INTENT = { service: "commercial", product: "commercial", pillar: "commercial", industry: "commercial", country: "commercial, local", city: "commercial, local", guide: "informational", category: "navigational", "case study": "proof", trust: "trust", root: "commercial, brand" };

const errors = [];
const inbound = (u) => [...pages].filter(([v, p]) => v !== u && p.links.has(u)).length;
const rows = [...pages].sort(([a], [b]) => a.localeCompare(b)).map(([url, p]) => {
  const [cluster, pillar, section, kind] = place(url);
  const name = p.h1.replace(/^Custom /, "");
  const k = words[url] ?? (kind === "country" || kind === "city"
    ? { primary: `custom packaging ${p.title.split(/ in | for |:|,/).at(-1).trim()} (${url.split("/").slice(2).join(", ")})`, supporting: "packaging design + place; custom boxes + place", intent: "Can this supplier serve my brand here, and what changes locally?" }
    : { primary: p.title.toLowerCase(), supporting: "", intent: name });
  const row = { url, section, cluster, pillar, kind, intent: INTENT[kind], primary: k.primary, supporting: k.supporting, question: k.intent || p.h1, title: p.title, h1: p.h1, linksIn: inbound(url), linksOut: p.links.size };
  if (pillar && pages.has(pillar) && kind !== "category") {
    const up = pages.get(pillar);
    if (pillar !== "/" && !up.links.has(url) && kind !== "guide") errors.push(`${url}: pillar ${pillar} has no contextual link to it`);
    if (pillar !== "/" && !p.links.has(pillar)) errors.push(`${url}: no link back to ${pillar}`);
  }
  if (url !== "/" && row.linksIn < 1) errors.push(`${url}: no contextual link in`);
  return row;
});
for (const field of ["primary", "title", "h1"]) {
  const seen = new Map();
  for (const r of rows) {
    const key = r[field].toLowerCase();
    if (!key) errors.push(`${r.url}: empty ${field}`);
    if (seen.has(key)) errors.push(`${r.url}: same ${field} as ${seen.get(key)} ("${r[field]}")`);
    seen.set(key, r.url);
  }
}
for (const u of Object.keys(words)) if (!pages.has(u)) errors.push(`${u}: in the keyword list but not an indexable page`);

// Header menus are data that loads on demand, so a crawl of the HTML never sees their links.
const menu = fs.readFileSync("src/content/menu.ts", "utf8");
const menuLinks = new Set([...menu.matchAll(/"(\/[a-z][a-z0-9/-]*)"/g)].map((m) => m[1]).filter((u) => !/^\/(images|blog\/category)/.test(u)));
for (const m of menu.matchAll(/\bd\("([^"]+)"\)/g)) menuLinks.add(`/packaging-design/${m[1]}`);
for (const m of menu.matchAll(/\bb\("([^"]+)"\)/g)) menuLinks.add(`/blog/${m[1]}`);
for (const u of menuLinks) if (!fs.existsSync(`${root}${u.slice(1)}.html`)) errors.push(`menu link ${u} has no page`);
console.log(menuLinks.size, "menu links checked");

const cols = Object.keys(rows[0]);
fs.writeFileSync("seo-research/theworldofpackaging/strategy/page-map.csv", [cols.join(","), ...rows.map((r) => cols.map((c) => `"${String(r[c]).replace(/"/g, '""')}"`).join(","))].join("\n") + "\n");
const count = {};
for (const r of rows) count[r.cluster] = (count[r.cluster] ?? 0) + 1;
console.log(rows.length, "pages", JSON.stringify(count));
console.log("fewest contextual links in:", rows.filter((r) => r.linksIn < 3).map((r) => `${r.url} (${r.linksIn})`).join(", ") || "none below 3");
errors.forEach((e) => console.log("ERROR", e));
console.log(errors.length, "errors");
process.exitCode = errors.length ? 1 : 0;
