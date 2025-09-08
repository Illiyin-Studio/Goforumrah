/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    domains: [
      'cf.bstatic.com',
      'cf2.bstatic.com',
      '1000logos.net',
      'logos-world.net',
      'w7.pngwing.com',
      'localhost',
      'api.apps.illiyin.studio',
      'goforumrah-api.illiyin.studio'
    ],
    remotePatterns: [
      {
        protocol: "https",
        hostname: "goforumrah-api.illiyin.studio",
        port: "",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "api.goforumrah.com",
        port: "",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "goforumrah.com",
        port: "",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "logos.skyscnr.com",
        port: "",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "logowik.com",
        port: "",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "upload.wikimedia.org",
        port: "",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "flightaware.com",
        port: "",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "www.flightaware.com",
        port: "",
        pathname: "/**",
      },
      {
        protocol: 'https',
        hostname: 'api.apps.illiyin.studio',
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'goforumrah-api.illiyin.studio',
        port: '',
        pathname: '/**',
      },
    ],
  },
  typescript: {
    // !! WARN !!
    // Dangerously allow production builds to successfully complete even if
    // your project has type errors.
    // !! WARN !!
    ignoreBuildErrors: true,
  },
};

module.exports = nextConfig
