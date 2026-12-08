import type { NextConfig } from "next";

// Enforced since 8 December 2026, after running report-only on the live site with no violations.
// Anything a new feature loads from another origin (scripts, images, iframes, API calls) must be
// added here first, or the browser will block it.
// 'unsafe-inline' is needed for Next.js's inline scripts and the JSON-LD blocks; a nonce-based
// policy would force every page to render dynamically and lose static generation.
const contentSecurityPolicy = [
  "default-src 'self'",
  "script-src 'self' 'unsafe-inline' https://va.vercel-scripts.com",
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob: https://res.cloudinary.com",
  "font-src 'self'",
  "connect-src 'self' https://api.web3forms.com https://vitals.vercel-insights.com",
  "form-action 'self' https://api.web3forms.com",
  "frame-ancestors 'none'",
  "base-uri 'self'",
  "object-src 'none'",
].join("; ");

// HSTS isn't set here: Vercel already sends Strict-Transport-Security on its domains.
const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), browsing-topics=()" },
  { key: "Content-Security-Policy", value: contentSecurityPolicy },
];

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },
  async redirects() {
    return [
      // The Google Ads page became the broader Digital Marketing page.
      { source: "/services/google-ads", destination: "/services/digital-marketing", permanent: true },
      // Duplicate articles merged into the stronger guide on the same topic.
      { source: "/blog/why-website-not-getting-customers", destination: "/blog/website-traffic-no-leads", permanent: true },
      { source: "/blog/ai-search-optimization-small-business", destination: "/blog/ai-search-visibility-2026", permanent: true },
    ];
  },
  images: {
    // Project screenshots are served from Cloudinary, which handles resizing and formats.
    loader: "custom",
    loaderFile: "./src/lib/cloudinary-loader.ts",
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
