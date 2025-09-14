export default function UsesPage() {
  return (
    <div className="container mx-auto px-4 py-16">
      <div className="max-w-3xl">
        <h1 className="mb-8 text-4xl font-bold tracking-tight">Uses</h1>
        <p className="mb-12 text-lg text-muted-foreground">
          The tools, software, and gear I use for development and daily work.
        </p>
        
        <div className="space-y-12">
          <section>
            <h2 className="mb-6 text-2xl font-semibold">Development</h2>
            <div className="space-y-4">
              <div>
                <h3 className="font-medium">Editor</h3>
                <p className="text-muted-foreground">
                  VS Code with various extensions including Prettier, ESLint, and GitHub Copilot
                </p>
              </div>
              <div>
                <h3 className="font-medium">Terminal</h3>
                <p className="text-muted-foreground">
                  Windows Terminal with PowerShell and WSL2
                </p>
              </div>
              <div>
                <h3 className="font-medium">Languages & Frameworks</h3>
                <p className="text-muted-foreground">
                  TypeScript, React, Next.js, Node.js, Python
                </p>
              </div>
              <div>
                <h3 className="font-medium">Database</h3>
                <p className="text-muted-foreground">
                  PostgreSQL, SQLite, Redis
                </p>
              </div>
              <div>
                <h3 className="font-medium">Cloud & Deployment</h3>
                <p className="text-muted-foreground">
                  Cloudflare Pages, AWS, Vercel, Docker
                </p>
              </div>
            </div>
          </section>
          
          <section>
            <h2 className="mb-6 text-2xl font-semibold">Hardware</h2>
            <div className="space-y-4">
              <div>
                <h3 className="font-medium">Computer</h3>
                <p className="text-muted-foreground">
                  Custom built PC with AMD Ryzen 7, 32GB RAM, NVIDIA RTX 3070
                </p>
              </div>
              <div>
                <h3 className="font-medium">Monitor</h3>
                <p className="text-muted-foreground">
                  Dual 27" 4K monitors for maximum screen real estate
                </p>
              </div>
              <div>
                <h3 className="font-medium">Keyboard</h3>
                <p className="text-muted-foreground">
                  Mechanical keyboard with Cherry MX Blue switches
                </p>
              </div>
              <div>
                <h3 className="font-medium">Mouse</h3>
                <p className="text-muted-foreground">
                  Logitech MX Master 3 for productivity
                </p>
              </div>
            </div>
          </section>
          
          <section>
            <h2 className="mb-6 text-2xl font-semibold">Software & Apps</h2>
            <div className="space-y-4">
              <div>
                <h3 className="font-medium">Design</h3>
                <p className="text-muted-foreground">
                  Figma for UI/UX design and prototyping
                </p>
              </div>
              <div>
                <h3 className="font-medium">Communication</h3>
                <p className="text-muted-foreground">
                  Slack, Discord, Zoom for team collaboration
                </p>
              </div>
              <div>
                <h3 className="font-medium">Productivity</h3>
                <p className="text-muted-foreground">
                  Notion for notes and project management, Todoist for task tracking
                </p>
              </div>
              <div>
                <h3 className="font-medium">Browser</h3>
                <p className="text-muted-foreground">
                  Chrome for development, Firefox for personal use
                </p>
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  )
}