import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Self-contained server for the Docker image (see Dockerfile).
  output: "standalone",
  // When the site was built, and so when the plugin data was read (shown in the footer).
  env: {
    BUILD_TIME: new Date().toISOString(),
  },
  // Defaults from create-next-app for Next.js 16.5.
  cacheComponents: true,
  partialPrefetching: true,
  // Do not generate AGENTS.md (instructions for AI coding agents).
  agentRules: false,
  experimental: {
    agentUpgrade: false,
  },
};

export default nextConfig;
