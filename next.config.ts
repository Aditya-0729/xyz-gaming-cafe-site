import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  experimental: {
    agentFeedback: true,
  },
  // Removed for this static demo:
  //   cacheComponents: true   → caused "unstable value new Date()" errors
  //   partialPrefetching: true → builds on Cache Components, so removed with it
  turbopack: {
    rules: {
      // REQUIRED: this is how Tailwind processes globals.css in this project.
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;