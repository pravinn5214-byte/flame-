import path from "path";
import { fileURLToPath } from "url";
import { PHASE_DEVELOPMENT_SERVER } from "next/constants.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

/** @type {(phase: string) => import('next').NextConfig} */
export default function nextConfig(phase) {
  return {
    // Isolate dev artifacts in .next-dev (or custom NEXT_DIST_DIR) so builds/checks never corrupt a live dev server
    distDir:
      process.env.NEXT_DIST_DIR ||
      (phase === PHASE_DEVELOPMENT_SERVER ? ".next-dev" : ".next"),
    images: {
      unoptimized: true,
    },
    reactStrictMode: true,
    webpack: (config, { dev }) => {
      config.resolve.alias["@"] = path.join(__dirname, "src");
      if (dev) {
        config.cache = { type: "memory" };
      }
      return config;
    },
  };
}
