import type { MetadataRoute } from "next";
import { SITE } from "@/lib/site";

export const dynamic = "force-static";

// Search engines and AI answer engines (ChatGPT, Perplexity, Claude, Gemini, Copilot) may read every page,
// so the institute can be found and quoted. Named bots get the same rule as "*"; listing them makes it explicit.
const AI_BOTS = ["GPTBot", "OAI-SearchBot", "ChatGPT-User", "PerplexityBot", "Perplexity-User", "ClaudeBot", "Claude-SearchBot", "Claude-User", "Google-Extended", "Applebot-Extended", "Bingbot", "CCBot"];

// The staff portal (logins, dashboards, API) is never crawled; its pages are also noindex.
const PRIVATE = ["/Admin/", "/admin", "/teacher", "/login", "/api/"];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: "*", allow: "/", disallow: PRIVATE },
      { userAgent: AI_BOTS, allow: "/", disallow: PRIVATE },
    ],
    sitemap: `${SITE.url}/sitemap.xml`,
    host: SITE.url,
  };
}
