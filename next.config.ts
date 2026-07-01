import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Mobile device ka IP allow karne ke liye (Next.js security fix)
  allowedDevOrigins: ["192.168.29.121", "localhost"],
};

export default nextConfig;