import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Build a fully static site into ./out (works on Vercel or any static host).
  output: "export",
  images: { unoptimized: true },
  turbopack: {
    rules: {
      "*.css": { loaders: ["@tailwindcss/turbopack"] },
    },
  },
};

export default nextConfig;
