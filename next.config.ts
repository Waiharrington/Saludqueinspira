import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "saludqueinspira.com",
        pathname: "/wp-content/uploads/**",
      },
    ],
  },
};

export default nextConfig;
