import type { NextConfig } from "next";

const securityHeaders = [
  // 1. Enforce HTTPS via HSTS (2 years, preload-ready)
  {
    key: "Strict-Transport-Security",
    value: "max-age=63072000; includeSubDomains; preload",
  },
  // 2. Prevent Clickjacking & Frame embedding
  {
    key: "X-Frame-Options",
    value: "DENY",
  },
  // 3. Prevent MIME-Type Sniffing
  {
    key: "X-Content-Type-Options",
    value: "nosniff",
  },
  // 4. Control Referrer Leakage
  {
    key: "Referrer-Policy",
    value: "strict-origin-when-cross-origin",
  },
  // 5. Disable Unnecessary Hardware Sensors & APIs
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=(), payment=()",
  },
  // 6. Strict Content Security Policy (CSP) with GA4 & WhatsApp allowlist
  {
    key: "Content-Security-Policy",
    value: [
      "default-src 'self';",
      "script-src 'self' 'unsafe-inline' 'unsafe-eval' https://api.whatsapp.com https://www.googletagmanager.com https://www.google-analytics.com;",
      "style-src 'self' 'unsafe-inline';",
      "img-src 'self' data: https: blob: https://www.google-analytics.com https://www.googletagmanager.com;",
      "font-src 'self' data:;",
      "connect-src 'self' https://api.whatsapp.com https://www.google-analytics.com https://analytics.google.com https://*.google-analytics.com;",
      "object-src 'none';",
      "frame-ancestors 'none';",
      "base-uri 'self';",
      "form-action 'self' https://api.whatsapp.com;",
      "upgrade-insecure-requests;",
    ].join(" "),
  },
  // 7. Cross-Domain Policy
  {
    key: "X-Permitted-Cross-Domain-Policies",
    value: "none",
  },
];

const nextConfig: NextConfig = {
  poweredByHeader: false,
  images: {
    formats: ["image/avif", "image/webp"],
  },
  transpilePackages: ["three", "@react-three/fiber", "@react-three/drei"],
  turbopack: {
    root: process.cwd(),
  },
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: securityHeaders,
      },
      {
        source: "/:path*.(webp|jpg|jpeg|png|svg|ico|mp4)",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=2592000, stale-while-revalidate=86400",
          },
        ],
      },
      {
        source: "/(robots.txt|sitemap.xml|llm.txt|llms.txt)",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=3600, s-maxage=3600, stale-while-revalidate=86400",
          },
        ],
      },
    ];
  },
};

export default nextConfig;

