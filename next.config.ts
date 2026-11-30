import type { NextConfig } from "next";

const isStaging = process.env.RENDER_SERVICE_ID === "srv-dbi96qjbc2fs73af0i80" ||
  process.env.RENDER_SERVICE_NAME === "nextscenes-public-staging";

const nextConfig: NextConfig = {
  // Canonical same-site navigation is required for the shared First Reads
  // functional acknowledgement. Never redirect production to staging.
  ...(isStaging ? {
    env: { NEXT_PUBLIC_APP_URL: "https://staging.nextscenes.org" },
    async redirects() {
      return [{
        source: "/:path*",
        has: [{ type: "host" as const, value: "nextscenes-public-staging.onrender.com" }],
        destination: "https://public-staging.nextscenes.org/:path*",
        permanent: false,
      }];
    },
  } : {}),
  turbopack: {
    root: __dirname,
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