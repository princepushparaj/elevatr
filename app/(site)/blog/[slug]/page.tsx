import { notFound } from 'next/navigation'
import { formatDate } from '@/lib/utils'

// Mock blog post data - in production this would come from D1 database
const mockPosts: Record<string, any> = {
  'getting-started-nextjs-15': {
    id: '1',
    title: 'Getting Started with Next.js 15',
    slug: 'getting-started-nextjs-15',
    content: `
# Getting Started with Next.js 15

Next.js 15 introduces several exciting features that make building modern web applications even more enjoyable. In this post, we'll explore the key features and how to get started.

## App Router

The App Router is now stable and provides a more intuitive way to structure your Next.js applications. It uses React Server Components by default and provides better performance.

## Server Actions

Server Actions allow you to run server-side code directly from your components, making form handling and data mutations much simpler.

## Improved Performance

Next.js 15 includes several performance improvements, including faster builds and better runtime performance.

## Getting Started

To create a new Next.js 15 project:

\`\`\`bash
pnpm create next-app@latest my-app
cd my-app
pnpm dev
\`\`\`

That's it! You now have a Next.js 15 application running with all the latest features.
    `,
    published_at: '2024-01-15T00:00:00Z',
    tags: ['nextjs', 'react', 'web-development'],
  },
}

interface BlogPostPageProps {
  params: {
    slug: string
  }
}

export default function BlogPostPage({ params }: BlogPostPageProps) {
  const post = mockPosts[params.slug]

  if (!post) {
    notFound()
  }

  return (
    <div className="container mx-auto px-4 py-16">
      <article className="max-w-3xl">
        <header className="mb-8">
          <time className="text-sm text-muted-foreground">
            {formatDate(post.published_at)}
          </time>
          <h1 className="mt-2 text-4xl font-bold tracking-tight">
            {post.title}
          </h1>
          <div className="mt-4 flex flex-wrap gap-2">
            {post.tags.map((tag: string) => (
              <span
                key={tag}
                className="inline-flex items-center rounded-full bg-secondary px-2.5 py-0.5 text-xs font-medium text-secondary-foreground"
              >
                {tag}
              </span>
            ))}
          </div>
        </header>
        
        <div className="prose prose-lg max-w-none">
          {/* In production, this would be rendered MDX content */}
          <div dangerouslySetInnerHTML={{ __html: post.content.replace(/\n/g, '<br>') }} />
        </div>
      </article>
    </div>
  )
}