// Hero check: on every inner page with a full-screen hero, the hero must end at the bottom of the screen
// and its buttons must be visible without scrolling. Usage: node scripts/check-hero.mjs [baseUrl]
import { chromium } from "playwright-core";

const base = (process.argv[2] ?? "http://localhost:3100").replace(/\/$/, "");
const locs = (x) => [...x.matchAll(/<loc>([^<]+)/g)].map((m) => new URL(m[1]).pathname);
const get = async (p) => (await fetch(base + p)).text();
const all = (await Promise.all(locs(await get("/sitemap.xml")).map(get))).flatMap(locs);
const pages = [...new Set(all)].filter((p) => /^\/(packaging-design|industries|services|packages|pricing|about|factory|shipping|collapsible-rigid-boxes)(\/|$)|^\/blog\/(?!category)/.test(p));
const sizes = [[1536, 700], [1280, 720], [1440, 900], [1920, 950]];
const browser = await chromium.launch({ channel: "chrome" });
const rows = [];
let i = 0;
await Promise.all(
  Array.from({ length: 8 }, async () => {
    const page = await browser.newPage();
    while (i < pages.length) {
      const path = pages[i++];
      await page.goto(base + path, { waitUntil: "domcontentloaded", timeout: 60000 });
      for (const [width, height] of sizes) {
        await page.setViewportSize({ width, height });
        const r = await page.evaluate(() => {
          const s = document.querySelector(".hero-screen");
          if (!s) return null;
          const btn = [...s.querySelectorAll("a[href*='quote'],a[href*='project']")].pop();
          return { over: Math.round(s.getBoundingClientRect().bottom - innerHeight), btn: btn ? Math.round(innerHeight - btn.getBoundingClientRect().bottom) : null, words: s.querySelector(".text-lead")?.textContent.trim().split(/\s+/).length };
        });
        if (r) rows.push({ path, size: `${width}x${height}`, ...r });
      }
    }
  }),
);
await browser.close();
const bad = rows.filter((r) => r.over > 1 || (r.btn !== null && r.btn < 0));
const long = [...new Set(rows.filter((r) => r.words > 32).map((r) => `${r.path} (${r.words})`))];
bad.sort((a, b) => b.over - a.over).slice(0, 40).forEach((r) => console.log(`TALL ${r.size} ${r.path} +${r.over}px, button ${r.btn}px above fold`));
if (long.length) console.log("Long hero text:", long.join(", "));
console.log(`${new Set(rows.map((r) => r.path)).size} heroes × ${sizes.length} sizes: ${bad.length} too tall, ${long.length} long`);
process.exit(bad.length ? 1 : 0);
