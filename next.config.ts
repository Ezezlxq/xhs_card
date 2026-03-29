import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /** Native bindings; keep out of Turbopack bundle for `/api/generate-card` */
  serverExternalPackages: ["@resvg/resvg-js"],
};

export default nextConfig;
