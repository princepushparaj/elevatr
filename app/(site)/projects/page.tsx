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
    <div className="container mx-auto px-4 py-16">
      <div className="max-w-4xl">
        <h1 className="mb-8 text-4xl font-bold tracking-tight">Projects</h1>
        <p className="mb-12 text-lg text-muted-foreground">
          A collection of projects I've worked on, from web applications to open source contributions.
        </p>
        
        <div className="grid gap-8 md:grid-cols-2">
          {mockProjects.map((project) => (
            <div key={project.id} className="group rounded-lg border bg-card p-6 shadow-sm transition-shadow hover:shadow-md">
              <div className="flex flex-col space-y-4">
                <h2 className="text-xl font-semibold group-hover:text-primary transition-colors">
                  {project.title}
                </h2>
                <p className="text-muted-foreground">{project.description}</p>
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="inline-flex items-center rounded-full bg-secondary px-2.5 py-0.5 text-xs font-medium text-secondary-foreground"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <div className="flex space-x-4">
                  {project.url && (
                    <a
                      href={project.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm font-medium text-primary hover:underline"
                    >
                      View Project
                    </a>
                  )}
                  {project.github && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm font-medium text-muted-foreground hover:text-foreground"
                    >
                      View Code
                    </a>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}