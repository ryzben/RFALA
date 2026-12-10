import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  allowedDevOrigins: ["127.0.0.1"],
  images: {
    unoptimized: true
  },
  async headers() {
    return [
      // Self-hosted fonts (app/fonts.css): file names change with their content, so they can be cached for a year.
      { source: "/fonts/:file(.*\\.woff2)", headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }] }
    ];
  },
  async redirects() {
    return [
      // Water Intelligence was renamed WaterAgent; keep the old product URLs working.
      { source: "/products/water-intelligence", destination: "/products/wateragent", permanent: true },
      { source: "/fr/products/water-intelligence", destination: "/fr/products/wateragent", permanent: true },
      // CareerAI was withdrawn; send its old pages to the products overview.
      { source: "/products/careerai", destination: "/products", permanent: true },
      { source: "/fr/products/careerai", destination: "/fr/products", permanent: true },
      // The About page was replaced by the Leadership page.
      { source: "/about", destination: "/leadership", permanent: true },
      { source: "/fr/about", destination: "/fr/leadership", permanent: true }
    ];
  }
};

export default nextConfig;
