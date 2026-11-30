import type { NextConfig } from "next";

// EXPORT=1 builds a static copy into out/ (used for the claude.ai preview artifact)
// without touching the dev server's .next folder.
const exporting = process.env.EXPORT === "1";

const nextConfig: NextConfig = exporting
  ? { output: "export", distDir: ".next-export", images: { unoptimized: true } }
  : {};

export default nextConfig;
