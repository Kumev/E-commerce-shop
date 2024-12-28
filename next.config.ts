import type { NextConfig } from "next";

const nextConfig = {
  typescript: {
    ignoreBuildErrors: true, // Allows the build to continue even if there are type errors
  },
};

export default nextConfig;