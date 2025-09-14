import { getTenantConfig } from '@/lib/tenant'
import { motion } from 'framer-motion'

export default async function HomePage() {
  const config = await getTenantConfig()

  if (!config) {
    return <div>Site not found</div>
  }

  return (
    <div className="container mx-auto px-4 py-16">
      <div className="max-w-3xl">
        <h1 className="mb-6 text-4xl font-bold tracking-tight sm:text-6xl">
          {config.author.name}
        </h1>
        <p className="mb-8 text-xl text-muted-foreground">
          {config.tagline}
        </p>
        <p className="mb-12 text-lg leading-relaxed">
          {config.description}
        </p>
        <div className="flex flex-wrap gap-4">
          {config.social.github && (
            <a
              href={config.social.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:bg-primary/90"
            >
              View GitHub
            </a>
          )}
          {config.contact.enabled && (
            <a
              href="/contact"
              className="inline-flex items-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium hover:bg-accent hover:text-accent-foreground"
            >
              Get in touch
            </a>
          )}
        </div>
      </div>
    </div>
  )
}