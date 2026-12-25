import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "raw.githubusercontent.com",
        pathname: "/jawahar-data/supply-plus/**",
      },
    ],
  },
};

export default nextConfig;
