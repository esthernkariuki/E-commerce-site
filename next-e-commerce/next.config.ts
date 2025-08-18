import type { NextConfig } from "next";

const nextConfig: NextConfig = {
    images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'www.laptopsdirect.co.uk',
        port: '',
        pathname: '/**',  
      },
      {
        protocol: 'https',
        hostname: 'images.offerup.com',
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'i.pinimg.com',
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'us1.discourse-cdn.com',
        port: '',
        pathname: '/**',
      },
      {
       protocol: 'https',
       hostname: 'encrypted-tbn2.gstatic.com',
       port: '',
       pathname: '/**',
      },
    ],
  },
};



export default nextConfig;
