import type { NextConfig } from "next";
import { dirname } from "node:path";
import { fileURLToPath } from "node:url";

const projectRoot = dirname(fileURLToPath(import.meta.url));

const nextConfig: NextConfig = {
  output: "standalone",
  agentRules: false,
  typedRoutes: false,
  turbopack: {
    root: projectRoot
  }
};

export default nextConfig;
