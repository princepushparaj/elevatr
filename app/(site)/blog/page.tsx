import Link from 'next/link'
import { formatDate } from '@/lib/utils'

// Mock blog posts - in production these would come from D1 database
const mockPosts = [
  {
    id: '1',
    title: 'Getting Started with Next.js 15',
    slug: 'getting-started-nextjs-15',
    excerpt: 'Learn how to build modern web applications with Next.js 15 and the App Router.',
    published_at: '2024-01-15T00:00:00Z',
    tags: ['nextjs', 'react', 'web-development'],
  },
  {
    id: '2',
    title: 'Building Multi-Tenant Applications',
    slug: 'building-multi-tenant-applications',
    excerpt: 'Explore patterns and best practices for building scalable multi-tenant applications.',
    published_at: '2024-01-10T00:00:00Z',
    tags: ['architecture', 'saas', 'scalability'],
  },
]

export default function BlogPage() {
  return (
    <div className="container mx-auto px-4 py-16">
      <div className="max-w-4xl">
        <h1 className="mb-8 text-4xl font-bold tracking-tight">Blog</h1>
        <p className="mb-12 text-lg text-muted-foreground">
          Thoughts, tutorials, and insights on web development and technology.
        </p>
        
        <div className="space-y-8">
          {mockPosts.map((post) => (
            <article key={post.id} className="border-b pb-8 last:border-b-0">
              <div className="flex flex-col space-y-2">
                <time className="text-sm text-muted-foreground">
                  {formatDate(post.published_at)}
                </time>
                <h2 className="text-2xl font-bold">
                  <Link
                    href={`/blog/${post.slug}`}
                    className="hover:text-primary transition-colors"
                  >
                    {post.title}
                  </Link>
                </h2>
                <p className="text-muted-foreground">{post.excerpt}</p>
                <div className="flex flex-wrap gap-2">
                  {post.tags.map((tag) => (
                    <span
                      key={tag}
                      className="inline-flex items-center rounded-full bg-secondary px-2.5 py-0.5 text-xs font-medium text-secondary-foreground"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  )
}