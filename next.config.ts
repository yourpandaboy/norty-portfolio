/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    domains: ['images.unsplash.com', 'assets.aceternity.com'],
  },
  eslint: {
    // Don't fail the build on ESLint errors
    ignoreDuringBuilds: true,
  },
};

module.exports = nextConfig;
