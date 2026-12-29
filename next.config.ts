import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  experimental: { globalNotFound: true },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  // Hindi is the default language and lives at "/"; English lives at "/en".
  // Internally both are served by app/[lang].
  async redirects() {
    return [
      { source: "/hi", destination: "/", permanent: true },
      { source: "/hi/:path*", destination: "/:path*", permanent: true },
    ];
  },
  async rewrites() {
    return {
      beforeFiles: [
        { source: "/", destination: "/hi" },
        {
          source: "/:path((?!en$|en/|hi$|hi/|_next/|api/|.*\\.).+)",
          destination: "/hi/:path",
        },
      ],
      afterFiles: [],
      fallback: [],
    };
  },
};

export default nextConfig;
