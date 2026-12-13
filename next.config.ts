import type { NextConfig } from "next";

const isGithubPages = process.env.GITHUB_PAGES === "1";
const pagesBasePath = "/Salon-de-Belleza";

const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  ...(isGithubPages ? { basePath: pagesBasePath } : {}),
  images: isGithubPages
    ? { loader: "custom", loaderFile: "./src/lib/image-loader.ts" }
    : { unoptimized: true },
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
