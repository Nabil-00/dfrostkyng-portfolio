import type { NextConfig } from "next";
import path from "path";

const nextConfig: NextConfig = {
  // Silence multiple lockfiles root inference warning and pin workspace tracing
  outputFileTracingRoot: path.resolve(__dirname),

  // Production performance
  compress: true,
  poweredByHeader: false,
  reactStrictMode: true,

  // Modern image formats
  images: {
    formats: ["image/avif", "image/webp"],
  },

  // HTTP caching and security headers
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          {
            key: "X-Content-Type-Options",
            value: "nosniff",
          },
          {
            key: "X-Frame-Options",
            value: "DENY",
          },
          {
            key: "Referrer-Policy",
            value: "strict-origin-when-cross-origin",
          },
        ],
      },
      {
        source: "/_next/static/:path*",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=31536000, immutable",
          },
        ],
      },
    ];
  },
};

export default nextConfig;
