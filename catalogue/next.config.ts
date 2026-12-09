import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Self-contained server for the Docker image (see Dockerfile).
  output: "standalone",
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
