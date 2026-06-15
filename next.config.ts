// next.config.ts
import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'futureproptechsummit.com',
        port: '',
        pathname: '/_next/static/media/**',
      },
      {
        protocol: 'https',
        hostname: 'cdn.sanity.io',
        port: '',
        pathname: '/images/**',
      },
      {
        protocol: 'https',
        hostname: 'maxpo-storage.blr1.digitaloceanspaces.com',
        port: '',
        pathname: '/**',
      },
    ],
  },
  // Allow Next.js to serve images from any hostname in development
  ...(process.env.NODE_ENV === 'development' && {
    images: {
      remotePatterns: [{ protocol: 'https', hostname: '**' }],
    },
  }),
};

export default nextConfig;