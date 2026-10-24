import type { NextConfig } from "next";

const isProduction = process.env.NODE_ENV === 'production';

// The origin the browser actually calls, so connect-src can name it instead of
// leaving every destination open. An unset or malformed value falls back to
// same-origin only, which fails closed.
const apiOrigin = (() => {
  if (!process.env.NEXT_PUBLIC_API_URL) {
    return null;
  }

  try {
    return new URL(process.env.NEXT_PUBLIC_API_URL).origin;
  } catch {
    return null;
  }
})();

// A nonce has to come from a request, and statically prerendered pages are
// built before any request exists, so Next's own inline bootstrap is allowed
// with 'unsafe-inline' instead. Read that honestly: this policy does not stop
// an injected script from running. What it stops is that script sending
// anything anywhere, because connect-src, img-src and form-action name every
// destination the site legitimately uses -- which is what protects the admin
// token in session storage.
const contentSecurityPolicy = [
  "default-src 'self'",
  "script-src 'self' 'unsafe-inline'",
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob: https://images.unsplash.com https://randomuser.me",
  "font-src 'self' data:",
  `connect-src 'self'${apiOrigin ? ` ${apiOrigin}` : ''}`,
  "media-src 'self'",
  "worker-src 'self' blob:",
  "manifest-src 'self'",
  "object-src 'none'",
  "frame-src 'none'",
  "frame-ancestors 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  // Only coherent once every origin above is HTTPS: on a plain-HTTP API it
  // would rewrite the call to an address that does not answer.
  ...(isProduction && apiOrigin?.startsWith('https://') ? ['upgrade-insecure-requests'] : []),
].join('; ');

// Enforced. A pass through every page in a production build reported no
// violation, and nothing outside this policy is referenced: no external URL in
// the stylesheets, no remote @import, no third-party script or link tag. The
// only external origins are the two image hosts named in img-src.
// Switch back to 'Content-Security-Policy-Report-Only' to diagnose a blocked
// resource without breaking the page.
const cspHeaderName = 'Content-Security-Policy';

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

  async headers() {
    return [
      {
        source: '/:path*',
        headers: [
          { key: cspHeaderName, value: contentSecurityPolicy },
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
