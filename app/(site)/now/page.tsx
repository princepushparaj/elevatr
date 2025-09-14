export default function NowPage() {
  return (
    <div className="container mx-auto px-4 py-16">
      <div className="max-w-3xl">
        <h1 className="mb-8 text-4xl font-bold tracking-tight">Now</h1>
        <p className="mb-8 text-lg text-muted-foreground">
          What I'm focused on right now. Inspired by{' '}
          <a
            href="https://nownownow.com/about"
            target="_blank"
            rel="noopener noreferrer"
            className="text-primary hover:underline"
          >
            Derek Sivers' now page movement
          </a>
          .
        </p>
        
        <div className="prose prose-lg max-w-none">
          <h2>Current Projects</h2>
          <ul>
            <li>Building a multi-tenant personal website platform with Next.js 14 and Cloudflare</li>
            <li>Learning more about edge computing and serverless architectures</li>
            <li>Contributing to open source projects in the React ecosystem</li>
          </ul>
          
          <h2>Learning</h2>
          <ul>
            <li>Advanced TypeScript patterns and best practices</li>
            <li>Cloudflare Workers and edge computing</li>
            <li>Database optimization and performance tuning</li>
          </ul>
          
          <h2>Reading</h2>
          <ul>
            <li>"Designing Data-Intensive Applications" by Martin Kleppmann</li>
            <li>Various technical blogs and documentation</li>
          </ul>
          
          <h2>Personal</h2>
          <ul>
            <li>Exploring new coffee brewing methods</li>
            <li>Planning weekend hiking trips</li>
            <li>Learning to play the guitar</li>
          </ul>
          
          <p className="text-sm text-muted-foreground">
            Last updated: January 2024
          </p>
        </div>
      </div>
    </div>
  )
}