import { getTenantConfig } from '@/lib/tenant'
import { Button } from '@/components/ui/button'
import Link from 'next/link'

export default async function HomePage() {
  const config = await getTenantConfig()

  if (!config) {
    return <div>Site not found</div>
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-800">
      {/* Hero Section */}
      <section className="relative overflow-hidden py-20 sm:py-32">
        <div className="absolute inset-0 bg-[url('/grid.svg')] bg-center [mask-image:linear-gradient(180deg,white,rgba(255,255,255,0))]" />
        <div className="container relative mx-auto px-4">
          <div className="mx-auto max-w-4xl text-center">
            <div className="mb-8 inline-flex items-center rounded-full bg-primary/10 px-4 py-2 text-sm font-medium text-primary">
              👋 Welcome to my digital space
            </div>
            <h1 className="mb-6 text-5xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-7xl">
              Hi, I'm{' '}
              <span className="bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">
                {config.author.name}
              </span>
            </h1>
            <p className="mb-8 text-xl text-slate-600 dark:text-slate-300 sm:text-2xl">
              {config.tagline}
            </p>
            <p className="mb-12 text-lg leading-relaxed text-slate-600 dark:text-slate-400">
              {config.description}
            </p>
            <div className="flex flex-col gap-4 sm:flex-row sm:justify-center">
              {config.social.github && (
                <Button asChild size="lg" className="text-base">
                  <a href={config.social.github} target="_blank" rel="noopener noreferrer">
                    <svg className="mr-2 h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
                    </svg>
                    View GitHub
                  </a>
                </Button>
              )}
              {config.contact.enabled && (
                <Button asChild variant="outline" size="lg" className="text-base">
                  <Link href="/contact">
                    Get in touch
                  </Link>
                </Button>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Featured Work Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-4xl">
            <h2 className="mb-12 text-center text-3xl font-bold text-slate-900 dark:text-white">
              Featured Work
            </h2>
            <div className="grid gap-8 md:grid-cols-2">
              <div className="group rounded-2xl bg-white p-8 shadow-sm transition-all hover:shadow-lg dark:bg-slate-800">
                <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                  <svg className="h-6 w-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
                  </svg>
                </div>
                <h3 className="mb-3 text-xl font-semibold text-slate-900 dark:text-white">
                  Projects
                </h3>
                <p className="mb-4 text-slate-600 dark:text-slate-400">
                  Explore my latest projects and open source contributions.
                </p>
                <Link href="/projects" className="font-medium text-primary hover:text-primary/80">
                  View projects →
                </Link>
              </div>
              <div className="group rounded-2xl bg-white p-8 shadow-sm transition-all hover:shadow-lg dark:bg-slate-800">
                <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                  <svg className="h-6 w-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
                  </svg>
                </div>
                <h3 className="mb-3 text-xl font-semibold text-slate-900 dark:text-white">
                  Blog
                </h3>
                <p className="mb-4 text-slate-600 dark:text-slate-400">
                  Thoughts and tutorials on web development and technology.
                </p>
                <Link href="/blog" className="font-medium text-primary hover:text-primary/80">
                  Read articles →
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}