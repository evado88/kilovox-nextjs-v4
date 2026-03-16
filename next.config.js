// next.config.js
/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export', // 👈 Enables static HTML export
  images: {
    unoptimized: true, // 👈 Required for static export if using <Image />
  },
  trailingSlash: true, // 👈 Optional, good for IIS or GitHub Pages compatibility
  reactStrictMode: true,
};
module.exports = nextConfig;
