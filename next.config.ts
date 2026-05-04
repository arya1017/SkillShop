import type { NextConfig } from "next";
import path from "path";
import { fileURLToPath } from "url";

/** Force tracing / resolution to this app (avoids wrong root when a parent folder has package-lock.json). */
const projectRoot = path.dirname(fileURLToPath(import.meta.url));

const nextConfig: NextConfig = {
  outputFileTracingRoot: projectRoot,
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "placehold.co", pathname: "/**" },
    ],
  },
};

export default nextConfig;
