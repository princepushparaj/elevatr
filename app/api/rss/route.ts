import { NextRequest, NextResponse } from 'next/server'
import { getTenantConfig } from '@/lib/tenant'

export async function GET(request: NextRequest) {
  const config = await getTenantConfig()
  
  if (!config) {
    return new NextResponse('Site not found', { status: 404 })
  }

  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || 'https://example.com'
  const currentDate = new Date().toUTCString()

  // Mock posts - in production, fetch from D1
  const mockPosts = [
    {
      title: 'Getting Started with Next.js 15',
      slug: 'getting-started-nextjs-15',
      excerpt: 'Learn how to build modern web applications with Next.js 15 and the App Router.',
      published_at: '2024-01-15T00:00:00Z',
    },
    {
      title: 'Building Multi-Tenant Applications',
      slug: 'building-multi-tenant-applications',
      excerpt: 'Explore patterns and best practices for building scalable multi-tenant applications.',
      published_at: '2024-01-10T00:00:00Z',
    },
  ]

  const rss = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${config.title}</title>
    <description>${config.description}</description>
    <link>${baseUrl}</link>
    <language>en-us</language>
    <lastBuildDate>${currentDate}</lastBuildDate>
    <atom:link href="${baseUrl}/rss.xml" rel="self" type="application/rss+xml"/>
    ${mockPosts
      .map(
        (post) => `
    <item>
      <title>${post.title}</title>
      <description>${post.excerpt}</description>
      <link>${baseUrl}/blog/${post.slug}</link>
      <guid isPermaLink="true">${baseUrl}/blog/${post.slug}</guid>
      <pubDate>${new Date(post.published_at).toUTCString()}</pubDate>
    </item>`
      )
      .join('')}
  </channel>
</rss>`

  return new NextResponse(rss, {
    headers: {
      'Content-Type': 'application/rss+xml',
      'Cache-Control': 'public, max-age=3600, s-maxage=3600',
    },
  })
}