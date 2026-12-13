import type { NextConfig } from "next";

const isGithubPages = process.env.GITHUB_PAGES === "1";
const pagesBasePath = "/Salon-de-Belleza";

const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  ...(isGithubPages ? { basePath: pagesBasePath } : {}),
  images: {
    unoptimized: true,
  },
  turbopack: {
    root: process.cwd(),
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
