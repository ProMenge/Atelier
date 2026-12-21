import type { NextConfig } from "next";
import { publicCsp } from "./lib/csp";

// Static security headers. Public pages get a static CSP here; /admin, /login and /mfa get a
// nonce-based CSP per request from proxy.ts instead (two CSP headers would both apply).
const securityHeaders = [
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), payment=(), usb=()" },
  { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
];

const nextConfig: NextConfig = {
  poweredByHeader: false,
  // Link-preview images read the Figtree file at render time (new projects added in the admin).
  outputFileTracingIncludes: { "/**/opengraph-image*": ["./assets/fonts/**"] },
  reactStrictMode: true,
  images: {
    // Vercel Hobby allows 5K optimisations a month: few widths, one quality, long cache.
    deviceSizes: [640, 960, 1280, 1920, 2400],
    imageSizes: [160, 320],
    qualities: [75],
    formats: ["image/avif", "image/webp"],
    minimumCacheTTL: 31536000,
    // Uploaded images live in the public "media" bucket of the Supabase project.
    remotePatterns: process.env.NEXT_PUBLIC_SUPABASE_URL
      ? [new URL(`${process.env.NEXT_PUBLIC_SUPABASE_URL}/storage/v1/object/public/media/**`)]
      : [],
  },
  async headers() {
    return [
      { source: "/:path*", headers: securityHeaders },
      { source: "/((?!admin|login|mfa).*)", headers: [{ key: "Content-Security-Policy", value: publicCsp }] },
    ];
  },
};

export default nextConfig;
