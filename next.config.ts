import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  turbopack: {
    root: __dirname,
  },

  // Preserve old shared/bookmarked links from earlier app footer releases.
  async redirects() {
    return [
      { source: "/for-writers", destination: "/writers", permanent: true },
      { source: "/fr/for-writers", destination: "/fr/auteurs", permanent: true },
      { source: "/books-in-progress", destination: "/#stories-in-motion", permanent: true },
      { source: "/fr/books-in-progress", destination: "/fr#stories-in-motion", permanent: true },
      { source: "/benefit-sharing", destination: "/publication-benefit-sharing", permanent: true },
      { source: "/fr/benefit-sharing", destination: "/fr/publication-partage-benefices", permanent: true },
      // This legal instruction currently has one approved English version.
      { source: "/fr/data-deletion", destination: "/data-deletion", permanent: false },
    ];
  },

  images: {
    // Build-time variants; no runtime image optimizer on the 512 MiB server.
    loader: "custom",
    loaderFile: "./app/lib/publicImageLoader.ts",
    deviceSizes: [640, 960, 1200],
    imageSizes: [128, 256, 384],
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
      {
        protocol: "https",
        hostname: "grkvsllcpotylcvbecuj.supabase.co",
      },
    ],
  },
};

export default nextConfig;