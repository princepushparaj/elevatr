import Link from 'next/link'

// Mock projects - in production these would come from D1 database
const mockProjects = [
  {
    id: '1',
    title: 'Personal Website Platform',
    slug: 'personal-website-platform',
    description: 'A multi-tenant platform for creating personal websites with Next.js 14 and Cloudflare.',
    url: 'https://example.com',
    github: 'https://github.com/johndoe/personal-site-platform',
    image: '/projects/personal-site.jpg',
    tags: ['nextjs', 'cloudflare', 'typescript'],
    featured: true,
  },
  {
    id: '2',
    title: 'E-commerce Dashboard',
    slug: 'ecommerce-dashboard',
    description: 'A modern dashboard for managing e-commerce operations with real-time analytics.',
    url: 'https://dashboard.example.com',
    github: 'https://github.com/johndoe/ecommerce-dashboard',
    image: '/projects/dashboard.jpg',
    tags: ['react', 'dashboard', 'analytics'],
    featured: false,
  },
]

export default function ProjectsPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-800">
      <div className="container mx-auto px-4 py-20">
        <div className="mx-auto max-w-6xl">
          <div className="mb-12 text-center">
            <h1 className="mb-4 text-5xl font-bold tracking-tight text-slate-900 dark:text-white">
              Projects
            </h1>
            <p className="text-xl text-slate-600 dark:text-slate-300">
              A collection of projects I've worked on, from web applications to open source contributions.
            </p>
          </div>
          
          <div className="grid gap-8 md:grid-cols-2">
            {mockProjects.map((project) => (
              <div key={project.id} className="group rounded-2xl bg-white p-8 shadow-sm transition-all hover:shadow-lg dark:bg-slate-800">
                <div className="flex flex-col space-y-6">
                  <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                    <svg className="h-6 w-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
                    </svg>
                  </div>
                  <h2 className="text-2xl font-bold text-slate-900 dark:text-white group-hover:text-primary transition-colors">
                    {project.title}
                  </h2>
                  <p className="text-slate-600 dark:text-slate-300">{project.description}</p>
                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="inline-flex items-center rounded-full bg-primary/10 px-3 py-1 text-sm font-medium text-primary"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  <div className="flex space-x-4 pt-2">
                    {project.url && (
                      <a
                        href={project.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center font-medium text-primary hover:text-primary/80"
                      >
                        View Project →
                      </a>
                    )}
                    {project.github && (
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center font-medium text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-200"
                      >
                        View Code →
                      </a>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}