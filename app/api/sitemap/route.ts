import { NextRequest, NextResponse } from 'next/server'
import { getTenantConfig } from '@/lib/tenant'

export async function GET(request: NextRequest) {
  const config = await getTenantConfig()
  
  if (!config) {
    return new NextResponse('Site not found', { status: 404 })
  }

  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || 'https://example.com'
  const currentDate = new Date().toISOString()

  // In production, this would fetch actual posts and projects from D1
  const staticPages = [
    '',
    '/about',
    '/experience',
    '/projects',
    '/blog',
    '/contact',
    '/now',
    '/uses',
    '/speaking',
  ]

  const mockPosts = [
    '/blog/getting-started-nextjs-15',
    '/blog/building-multi-tenant-applications',
  ]

  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  ${staticPages
    .map(
      (page) => `
  <url>
    <loc>${baseUrl}${page}</loc>
    <lastmod>${currentDate}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>${page === '' ? '1.0' : '0.8'}</priority>
  </url>`
    )
    .join('')}
  ${mockPosts
    .map(
      (post) => `
  <url>
    <loc>${baseUrl}${post}</loc>
    <lastmod>${currentDate}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.6</priority>
  </url>`
    )
    .join('')}
</urlset>`

  return new NextResponse(sitemap, {
    headers: {
      'Content-Type': 'application/xml',
      'Cache-Control': 'public, max-age=3600, s-maxage=3600',
    },
  })
}