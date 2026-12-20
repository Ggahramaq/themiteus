import type { NextConfig } from "next";
import physicsLegacy from "./app/revision-notes/physics/legacy.json";
import economicsLegacy from "./app/revision-notes/economics/legacy.json";
import dimMathLegacy from "./app/revision-notes/dim/math/legacy.json";

const nextConfig: NextConfig = {
  redirects() {
    const physicsRedirects = Object.entries(physicsLegacy).map(([slug, target]) => ({
      source: `/physics-pdfs/${slug}.pdf`,
      destination: `/physics-pdfs/${target.topic}.pdf`,
      permanent: false,
    }));
    const economicsRedirects = Object.entries(economicsLegacy).map(([slug, target]) => ({
      source: `/economics-pdfs/${slug}.pdf`,
      destination: `/economics-pdfs/${target.topic}.pdf`,
      permanent: false,
    }));
    const dimMathRedirects = Object.entries(dimMathLegacy).map(([slug, target]) => ({
      source: `/dim-mathematics-pdfs/${slug}.pdf`,
      destination: `/dim-mathematics-pdfs/${target.topic}.pdf`,
      permanent: false,
    }));
    return [...physicsRedirects, ...economicsRedirects, ...dimMathRedirects];
  },
  distDir: process.env.NEXT_BUILD_DIR ?? ".next",
  /* config options here */
  experimental: {
    agentFeedback: true,
  },
  cacheComponents: true,
  partialPrefetching: true,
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
