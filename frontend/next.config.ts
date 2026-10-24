import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // A production build wipes and rewrites its output directory, so sharing it
  // with a running dev server pulls the served chunks out from under it.
  distDir: process.env.NODE_ENV === 'development' ? '.next-dev' : '.next',
  // Pin the workspace root: a lockfile in the user home would otherwise win.
  turbopack: {
    root: __dirname,
  },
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
