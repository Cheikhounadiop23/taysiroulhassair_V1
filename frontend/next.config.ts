// Options Next.js du projet. Règle les répertoires de build, la résolution Turbopack, les sources d’images et les en-têtes transversaux.

import type { NextConfig } from "next";

const isProduction = process.env.NODE_ENV === 'production';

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
      { protocol: 'https', hostname: 'randomuser.me' },
      { protocol: 'https', hostname: 'images.unsplash.com' },
    ],
  },
  async headers() {
    return [
      {
        source: '/:path*',
        headers: [
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          // frame-ancestors above supersedes this; kept for older browsers.
          { key: 'X-Frame-Options', value: 'DENY' },
          { key: 'Cross-Origin-Opener-Policy', value: 'same-origin' },
          {
            key: 'Permissions-Policy',
            value: [
              'accelerometer=()',
              'camera=()',
              'display-capture=()',
              'geolocation=()',
              'gyroscope=()',
              'magnetometer=()',
              'microphone=()',
              'payment=()',
              'usb=()',
            ].join(', '),
          },
          // Only over HTTPS: on a plain-HTTP dev host this would pin the
          // browser to a scheme the dev server does not serve. No preload
          // directive, which would be hard to undo.
          ...(isProduction
            ? [{ key: 'Strict-Transport-Security', value: 'max-age=31536000; includeSubDomains' }]
            : []),
        ],
      },
    ];
  },
};

export default nextConfig;
