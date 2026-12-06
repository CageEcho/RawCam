import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Every page is static, so production ships as plain files (veFaaS serves them with Caddy).
  output: "export",
  trailingSlash: true,
  allowedDevOrigins: ["127.0.0.1"],
  devIndicators: false,
};

export default nextConfig;
