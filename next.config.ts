import type { NextConfig } from "next";

// Static export for GitHub Pages. If this is ever deployed to a project
// page (username.github.io/repo), set NEXT_PUBLIC_BASE_PATH=/repo.
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

const nextConfig: NextConfig = {
  output: "export",
  basePath,
  images: { unoptimized: true },
  trailingSlash: true,
};

export default nextConfig;
