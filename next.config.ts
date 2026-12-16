import type { NextConfig } from "next";

// Runs on Vercel as a Next.js server app: the marketing pages are still prerendered as static HTML;
// only /admin, /teacher and /api run on the server. Old-URL redirects live in vercel.json (scripts/redirects.mjs).
const nextConfig: NextConfig = {
  images: { unoptimized: true },
  trailingSlash: false,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
