import type { NextConfig } from "next";

// Fully static site: `next build` writes plain HTML to ./out, which deploys to Netlify as-is.
// Redirects for the old URLs live in public/_redirects (Netlify reads it from the deploy folder).
const nextConfig: NextConfig = {
  output: "export",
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
