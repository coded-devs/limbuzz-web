import type { NextConfig } from "next";
const config: NextConfig = {
  poweredByHeader: false,
  async redirects() {
    return [
      { source: "/download", destination: "/#download", permanent: true },
      { source: "/releases", destination: "/#download", permanent: true },
      { source: "/privacy", destination: "/#privacy", permanent: true },
      { source: "/terms", destination: "/#faq", permanent: true },
      { source: "/support", destination: "/#faq", permanent: true },
    ];
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-Frame-Options", value: "DENY" },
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
