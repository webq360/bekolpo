import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  env: {
    BECOME_A_SELLER_URL: process.env.BECOME_A_SELLER_URL || process.env.NEXT_PUBLIC_BECOME_A_SELLER_URL || "",
    NEXT_PUBLIC_BECOME_A_SELLER_URL: process.env.NEXT_PUBLIC_BECOME_A_SELLER_URL || process.env.BECOME_A_SELLER_URL || "",
  },
  images: {
    domains: ['res.cloudinary.com'],
    remotePatterns: [
      {
        hostname: "**",
        protocol: "https",
      },
      {
        protocol: "https",
        hostname: "**",
      },
    ],
  },
};

export default nextConfig;
