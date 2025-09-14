import { getTenantConfig } from '@/lib/tenant'

export default async function AboutPage() {
  const config = await getTenantConfig()

  if (!config) {
    return <div>Site not found</div>
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-800">
      <div className="container mx-auto px-4 py-20">
        <div className="mx-auto max-w-4xl">
          <div className="mb-12 text-center">
            <h1 className="mb-4 text-5xl font-bold tracking-tight text-slate-900 dark:text-white">
              About Me
            </h1>
            <p className="text-xl text-slate-600 dark:text-slate-300">
              Get to know more about {config.author.name}
            </p>
          </div>
          
          <div className="rounded-2xl bg-white p-8 shadow-sm dark:bg-slate-800 md:p-12">
            <div className="prose prose-lg max-w-none dark:prose-invert">
              <p className="text-lg leading-relaxed text-slate-600 dark:text-slate-300">
                Welcome to my personal website. I'm {config.author.name}, and this is where I share my thoughts, projects, and experiences.
              </p>
              <p className="text-slate-600 dark:text-slate-400">
                This is a placeholder about page. In a real implementation, this content would be stored in the database or as MDX files and be customizable per tenant.
              </p>
              
              <h2 className="mt-8 mb-4 text-2xl font-bold text-slate-900 dark:text-white">
                What I Do
              </h2>
              <p className="text-slate-600 dark:text-slate-400">
                I work on various projects and enjoy sharing knowledge with the community. You can find more details about my work experience and projects in their respective sections.
              </p>
              
              <h2 className="mt-8 mb-4 text-2xl font-bold text-slate-900 dark:text-white">
                Get in Touch
              </h2>
              <p className="text-slate-600 dark:text-slate-400">
                Feel free to reach out if you'd like to connect or collaborate on something interesting.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}