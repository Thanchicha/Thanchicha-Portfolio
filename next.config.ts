import type { NextConfig } from "next";

// Absolute URLs in the sitemap, canonical links and Open Graph tags come from this.
if (process.env.NODE_ENV === "production" && !process.env.NEXT_PUBLIC_SITE_URL) {
  console.warn(
    "\n⚠ NEXT_PUBLIC_SITE_URL is not set — sitemap, canonical and Open Graph URLs will use http://localhost:3000.\n" +
      "  Set it to the production domain before deploying (see .env.example).\n",
  );
}

const nextConfig: NextConfig = {
  // Static export → `npm run build` writes a deployable site to /out.
  // Cache Components and Partial Prefetching are not supported with static export.
  output: "export",
  images: {
    // No image optimization server in a static export — pre-size images (WebP/AVIF).
    unoptimized: true,
  },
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
