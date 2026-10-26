import type { NextConfig } from "next";
const config: NextConfig = {
  distDir: process.env.E2E === "1" ? ".next-e2e" : ".next",
  poweredByHeader: false,
  devIndicators: process.env.E2E === "1" ? false : { position: "bottom-right" },
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "DENY" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=()",
          },
        ],
      },
    ];
  },
};
export default config;
