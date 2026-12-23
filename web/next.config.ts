import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  experimental: { globalNotFound: true },
  async headers() {
    return [{ source: "/:locale/admin/:path*", headers: [{ key: "Cache-Control", value: "private, no-store, max-age=0" }] }];
  },
  async redirects() {
    return [{ source: "/", destination: "/tet", permanent: false }];
  },
  /* config options here */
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
