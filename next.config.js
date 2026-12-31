/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    formats: ['image/avif', 'image/webp'],
  },
  experimental: {
    optimizePackageImports: ['lucide-react', 'framer-motion'],
  },
  async redirects() {
    return [
      {
        source: '/club',
        destination: 'https://joinslc.xyz',
        permanent: false,
      },
      {
        source: '/club/:path*',
        destination: 'https://joinslc.xyz/:path*',
        permanent: false,
      },
      {
        source: '/demo',
        destination: 'https://demo.cyberslayercorpz.dev',
        permanent: false,
      },
      {
        source: '/demo/:path*',
        destination: 'https://demo.cyberslayercorpz.dev/:path*',
        permanent: false,
      },
    ];
  },
  async rewrites() {
    return [
      { source: '/assetslayer', destination: '/assetslayer/index.html' },
      { source: '/cybershell', destination: '/cybershell/index.html' },
      { source: '/cybertab', destination: '/cybertab/index.html' },
    ];
  },
};

module.exports = nextConfig;
