import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Build a fully static site into ./out (works on Vercel or any static host).
  output: "export",
  images: { unoptimized: true },
};

export default nextConfig;
