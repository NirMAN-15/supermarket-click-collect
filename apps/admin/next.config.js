/** @type {import('next').NextConfig} */
const nextConfig = {
  transpilePackages: ["@supermarket/db", "@supermarket/types"],
  images: {
    domains: ["images.unsplash.com"],
    unoptimized: true,
  },
};

module.exports = nextConfig;
