/** @type {import('next').NextConfig} */
const { withContentlayer } = require('next-contentlayer2')

const nextConfig = {
  images: {
    formats: ['image/avif', 'image/webp'],
  },
  async rewrites() {
    return [
      {
        source: '/sitemap.xml',
        destination: '/api/sitemap',
      },
      {
        source: '/rss.xml',
        destination: '/api/rss',
      },
      {
        source: '/atom.xml',
        destination: '/api/atom',
      },
      {
        source: '/feed.json',
        destination: '/api/feed',
      },
      {
        source: '/robots.txt',
        destination: '/api/robots',
      },
    ]
  },
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          {
            key: 'X-Frame-Options',
            value: 'DENY',
          },
          {
            key: 'X-Content-Type-Options',
            value: 'nosniff',
          },
          {
            key: 'Referrer-Policy',
            value: 'origin-when-cross-origin',
          },
        ],
      },
    ]
  },
}

module.exports = withContentlayer(nextConfig)