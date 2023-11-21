/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'api.goforumrah.com',
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'goforumrah.com',
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'logos.skyscnr.com',
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'flightaware.com',
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'www.flightaware.com',
        port: '',
        pathname: '/**',
      },
    ],
  },
}

module.exports = nextConfig
