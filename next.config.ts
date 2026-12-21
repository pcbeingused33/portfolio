import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // /merge-log serves the static page in public/merge-log.html.
  async rewrites() {
    return {
      beforeFiles: [{ source: "/merge-log", destination: "/merge-log.html" }],
      afterFiles: [],
      fallback: [],
    };
  },
};

export default nextConfig;
