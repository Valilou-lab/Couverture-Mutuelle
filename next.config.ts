import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Basic hardening headers. No Content-Security-Policy yet: GTM, Meta,
  // TikTok, Clarity, Stape and Google Ads load third-party scripts, so a CSP
  // must first run in Report-Only mode.
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=()",
          },
        ],
      },
    ];
  },
  async redirects() {
    return [
      {
        source: "/devis-economies",
        destination: "/",
        permanent: false,
      },
    ];
  },
};

export default nextConfig;
