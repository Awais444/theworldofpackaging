import type { MetadataRoute } from "next";
import { abs } from "@/lib/schema";

/** Paths kept out of crawling. A crawler-specific group replaces the general one, so every group repeats this list. */
const DISALLOW = ["/design-system", "/api/", "/cart", "/checkout"];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: "*", allow: "/", disallow: DISALLOW },
      // AI and answer-engine crawlers we want (GEO): same rules, named explicitly.
      {
        userAgent: ["GPTBot", "OAI-SearchBot", "ChatGPT-User", "ClaudeBot", "Claude-User", "PerplexityBot", "Google-Extended", "Applebot-Extended", "Bingbot"],
        allow: "/",
        disallow: DISALLOW,
      },
    ],
    sitemap: abs("/sitemap.xml"),
  };
}
