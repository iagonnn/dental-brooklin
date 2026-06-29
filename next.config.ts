import type { NextConfig } from "next";

// basePath p/ GitHub Pages em subpasta (ex.: /dental-brooklin).
// Em dev fica vazio; no build do Pages definimos NEXT_PUBLIC_BASE_PATH.
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  basePath: basePath || undefined,
  assetPrefix: basePath || undefined,
  images: { unoptimized: true },
};

export default nextConfig;
