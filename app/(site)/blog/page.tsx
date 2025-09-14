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
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-800">
      <div className="container mx-auto px-4 py-20">
        <div className="mx-auto max-w-4xl">
          <div className="mb-12 text-center">
            <h1 className="mb-4 text-5xl font-bold tracking-tight text-slate-900 dark:text-white">
              Blog
            </h1>
            <p className="text-xl text-slate-600 dark:text-slate-300">
              Thoughts, tutorials, and insights on web development and technology.
            </p>
          </div>
          
          <div className="space-y-8">
            {mockPosts.map((post) => (
              <article key={post.id} className="rounded-2xl bg-white p-8 shadow-sm transition-all hover:shadow-md dark:bg-slate-800">
                <div className="flex flex-col space-y-4">
                  <time className="text-sm font-medium text-primary">
                    {formatDate(post.published_at)}
                  </time>
                  <h2 className="text-3xl font-bold text-slate-900 dark:text-white">
                    <Link
                      href={`/blog/${post.slug}`}
                      className="hover:text-primary transition-colors"
                    >
                      {post.title}
                    </Link>
                  </h2>
                  <p className="text-lg text-slate-600 dark:text-slate-300">{post.excerpt}</p>
                  <div className="flex flex-wrap gap-2">
                    {post.tags.map((tag) => (
                      <span
                        key={tag}
                        className="inline-flex items-center rounded-full bg-primary/10 px-3 py-1 text-sm font-medium text-primary"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  <Link
                    href={`/blog/${post.slug}`}
                    className="inline-flex items-center font-medium text-primary hover:text-primary/80"
                  >
                    Read more →
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}