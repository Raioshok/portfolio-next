import type { NextConfig } from "next";
import { dirname } from "node:path";
import { fileURLToPath } from "node:url";

const projectRoot = dirname(fileURLToPath(import.meta.url));
const isGitHubPages = process.env.GITHUB_PAGES === "true";
const repositoryPath = "/portfolio-next";

const nextConfig: NextConfig = {
  output: isGitHubPages ? "export" : "standalone",
  basePath: isGitHubPages ? repositoryPath : "",
  assetPrefix: isGitHubPages ? repositoryPath : "",
  trailingSlash: isGitHubPages,
  images: {
    unoptimized: true,
  },
  agentRules: false,
  typedRoutes: false,
  turbopack: {
    root: projectRoot
  }
};

export default nextConfig;
