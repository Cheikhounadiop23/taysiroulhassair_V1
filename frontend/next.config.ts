import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Keep concurrent dev servers from overwriting each other's manifests and CSS.
  distDir: process.env.NODE_ENV === 'development' ? `.next-dev-${process.pid}` : '.next',
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'randomuser.me',
      },
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
      },
    ],
  },
};

export default nextConfig;
