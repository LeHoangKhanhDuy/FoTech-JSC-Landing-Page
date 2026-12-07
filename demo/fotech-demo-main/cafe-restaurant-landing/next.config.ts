import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  basePath: process.env.NEXT_PUBLIC_DEMO_BASE || "",
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
  turbopack: {
    // tránh Next đoán nhầm gốc dự án khi thư mục cha có lockfile
    root: __dirname,
    rules: { "*.css": { loaders: ["@tailwindcss/turbopack"] } },
  },
};

export default nextConfig;
