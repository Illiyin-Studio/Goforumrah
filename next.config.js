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
    ],
  },
}

module.exports = nextConfig
