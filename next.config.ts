import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Optimized for Vercel deployment
  output: 'standalone',
  
  // Enable strict mode for better development experience
  reactStrictMode: true,
  
  // Optimize images
  images: {
    domains: [],
    unoptimized: false,
  },
  
  // PoweredBy header
  poweredByHeader: false,
  
  // Compress responses
  compress: true,
};

export default nextConfig;
