import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  cacheComponents: true,
  // The site went from 23 pages to 9. Old links go to the closest page that's left.
  async redirects() {
    return [
      ['/start', '/try'], ['/demo', '/contact'], ['/terms', '/privacy'], ['/vs/spreadsheets', '/#spreadsheet'],
      ['/features', '/'], ['/changelog', '/'], ['/reviews', '/'], ['/for/:slug', '/'], ['/customers/:path*', '/'],
    ].map(([source, destination]) => ({ source, destination, permanent: true }));
  },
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
