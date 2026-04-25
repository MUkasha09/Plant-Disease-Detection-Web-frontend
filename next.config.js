/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    domains: ['your-render-app.onrender.com'],
  },
  async rewrites() {
    return [
      {
        source: '/api/:path*',
        destination: 'https://your-render-app.onrender.com/api/:path*',
      },
    ];
  },
};

module.exports = nextConfig;