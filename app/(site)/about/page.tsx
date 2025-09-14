import { getTenantConfig } from '@/lib/tenant'

export default async function AboutPage() {
  const config = await getTenantConfig()

  if (!config) {
    return <div>Site not found</div>
  }

  return (
    <div className="container mx-auto px-4 py-16">
      <div className="max-w-3xl">
        <h1 className="mb-8 text-4xl font-bold tracking-tight">About</h1>
        <div className="prose prose-lg max-w-none">
          <p>
            Welcome to my personal website. I'm {config.author.name}, and this is where I share my thoughts, projects, and experiences.
          </p>
          <p>
            This is a placeholder about page. In a real implementation, this content would be stored in the database or as MDX files and be customizable per tenant.
          </p>
          <h2>What I Do</h2>
          <p>
            I work on various projects and enjoy sharing knowledge with the community. You can find more details about my work experience and projects in their respective sections.
          </p>
          <h2>Get in Touch</h2>
          <p>
            Feel free to reach out if you'd like to connect or collaborate on something interesting.
          </p>
        </div>
      </div>
    </div>
  )
}