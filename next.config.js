/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    domains: ['plant-disease-detection-web-backend.onrender.com'],
  },
  async rewrites() {
    return [
      {
        source: '/api/:path*',
        destination: 'https://plant-disease-detection-web-backend.onrender.com/api/:path*',
      },
    ];
  },
};

module.exports = nextConfig;