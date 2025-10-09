import { NextConfig } from 'next';

const nextConfig = {
  reactStrictMode: true,
  swcMinify: true,
  basePath: '', // or '/app' if using subpath
};

module.exports = nextConfig;
