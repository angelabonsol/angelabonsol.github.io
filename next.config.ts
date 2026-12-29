import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // GitHub Pages serves files only, so every route is rendered at build time into out/.
  output: "export",
  // The default next/image optimizer needs a running server.
  images: { unoptimized: true },
  // Keeps Next from considering lockfiles in parent directories.
  turbopack: { root: __dirname },
  // Stops `next dev` from writing an AGENTS.md file into the repository.
  agentRules: false,
  experimental: { agentUpgrade: false },
  // `trailingSlash` stays at its default (false): a route exports as `resume.html`,
  // which GitHub Pages serves at both /resume and the legacy /resume.html.
};

export default nextConfig;
