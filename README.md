# Personal Website Platform

A classy, simple, multi-tenant personal website platform built with Next.js 15 App Router and deployed on Cloudflare Pages.

## Features

- **Multi-tenant architecture** - Resolve tenants by subdomain or URL parameter
- **Modern stack** - Next.js 15, React 19, TypeScript, Tailwind CSS, shadcn/ui
- **Cloudflare integration** - Pages, Workers KV, D1 SQL, Queues, Hyperdrive
- **Content management** - MDX with Contentlayer for blog posts
- **SEO optimized** - Metadata API, OpenGraph, sitemaps, RSS feeds
- **Accessible** - WCAG AA compliance, keyboard navigation, screen reader support
- **Performance focused** - Lighthouse score ≥95
- **Contact forms** - D1 storage + Queue processing + MailChannels delivery

## Quick Start

1. **Clone and install dependencies**
   ```bash
   git clone <repository-url>
   cd personal-site
   pnpm install
   ```

2. **Set up environment variables**
   ```bash
   cp .env.local.example .env.local
   # Edit .env.local with your configuration
   ```

3. **Run development server**
   ```bash
   pnpm dev
   ```

4. **Visit your site**
   - Main site: http://localhost:3000
   - With tenant: http://localhost:3000?site=demo

## Project Structure

```
├── app/                 # Next.js App Router
│   ├── (site)/         # Tenant-specific routes
│   └── api/            # API routes (contact, sitemap, rss)
├── components/         # Reusable UI components
│   ├── ui/            # shadcn/ui components
│   ├── layout/        # Header, Footer, Navigation
│   └── content/       # Content-specific components
├── lib/               # Utilities and helpers
├── types/             # TypeScript type definitions
├── config/            # Environment and configuration
├── styles/            # Global CSS and Tailwind config
├── migrations/        # D1 database migrations
├── scripts/           # Seed and utility scripts
└── public/            # Static assets
```

## Multi-Tenant Configuration

Tenants are configured via Cloudflare KV storage. Each tenant has a JSON configuration:

```json
{
  "sitekey": "demo",
  "title": "John Doe",
  "tagline": "Full Stack Developer",
  "description": "I build amazing web applications",
  "author": {
    "name": "John Doe",
    "email": "john@example.com"
  },
  "navigation": [...],
  "social": {...},
  "features": {...}
}
```

## Deployment

### Cloudflare Pages

1. **Create Cloudflare resources**
   ```bash
   # Create D1 database
   wrangler d1 create personal-site-db
   
   # Create KV namespace
   wrangler kv:namespace create "KV"
   
   # Create Queue
   wrangler queues create email-queue
   ```

2. **Run migrations**
   ```bash
   wrangler d1 migrations apply personal-site-db
   ```

3. **Deploy to Cloudflare Pages**
   - Connect your GitHub repository
   - Set build command: `pnpm build`
   - Set build output directory: `.next`
   - Bind your D1, KV, and Queue resources

## Development Commands

```bash
pnpm dev             # Start development server
pnpm build           # Build for production
pnpm start           # Start production server
pnpm lint            # Run ESLint
pnpm typecheck       # Run TypeScript checks
pnpm test            # Run Vitest tests
pnpm test:e2e        # Run Playwright e2e tests
pnpm seed            # Seed development data
```

## Adding a New Tenant

1. **Create tenant configuration in KV**
2. **Add DNS record** (subdomain.yourdomain.com)
3. **Seed initial content in D1** (optional)

No code changes required!

## Tech Stack

- **Framework**: Next.js 15 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS + shadcn/ui
- **Animation**: Framer Motion
- **Content**: MDX with Contentlayer
- **Database**: Cloudflare D1 (SQLite)
- **Storage**: Cloudflare KV
- **Queue**: Cloudflare Queues
- **Email**: MailChannels
- **Deployment**: Cloudflare Pages
- **Validation**: Zod
- **Testing**: Vitest + Playwright

## License

MIT License - see LICENSE file for details.