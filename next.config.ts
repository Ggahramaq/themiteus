import type { NextConfig } from "next";
import physicsLegacy from "./app/revision-notes/physics/legacy.json";
import economicsLegacy from "./app/revision-notes/economics/legacy.json";
import dimMathLegacy from "./app/revision-notes/dim/math/legacy.json";
import { enforcedBaselineContentSecurityPolicy, reportOnlyContentSecurityPolicy } from "./app/lib/content-security-policy";
import path from "node:path";

// The npm development command binds to loopback; custom server commands do not
// enable the private collection implicitly.
if (process.env.NODE_ENV === "development" && process.env.npm_lifecycle_event === "dev") {
  process.env.THEMITEUS_PRIVATE_TOPICAL_ROOT ??= path.join(process.cwd(), "private", "topical-0478");
}

const nextConfig: NextConfig = {
  // These locally supplied exam materials are not licensed for deployment.
  outputFileTracingExcludes: { "/**": ["./private/topical-0478/**", "./0478_*.pdf"] },
  headers() {
    return [{ source: "/:path*", headers: [
      { key: "X-Content-Type-Options", value: "nosniff" },
      { key: "X-Frame-Options", value: "SAMEORIGIN" },
      { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
      { key: "Content-Security-Policy", value: enforcedBaselineContentSecurityPolicy },
      { key: "Content-Security-Policy-Report-Only", value: reportOnlyContentSecurityPolicy },
    ] }, ...["/account/:path*", "/dashboard/:path*", "/auth/:path*", "/api/account/:path*", "/api/auth/:path*", "/tools/mark-scheme-tester/:path*"].map(source => ({source, headers:[{key:"Cache-Control",value:"private, no-store, max-age=0"}]}))];
  },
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
