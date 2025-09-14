import { TenantConfig, TenantConfigSchema } from '@/types'
import { headers } from 'next/headers'

export async function getTenantConfig(sitekey?: string): Promise<TenantConfig | null> {
  try {
    const resolvedSitekey = sitekey || resolveTenantFromRequest()
    
    if (!resolvedSitekey) return null

    // In development, use default config
    if (process.env.NODE_ENV === 'development') {
      return getDefaultConfig(resolvedSitekey)
    }

    // In production, fetch from Cloudflare KV
    const config = await getConfigFromKV(resolvedSitekey)
    return config ? TenantConfigSchema.parse(config) : null
  } catch (error) {
    console.error('Failed to get tenant config:', error)
    return null
  }
}

function resolveTenantFromRequest(): string | null {
  const headersList = headers()
  const host = headersList.get('host')
  
  if (!host) return null

  // Extract subdomain (sitekey.domain.com -> sitekey)
  const parts = host.split('.')
  if (parts.length > 2) {
    return parts[0]
  }

  // Fallback to URL param in development
  const url = headersList.get('x-url') || ''
  const urlObj = new URL(url, 'http://localhost:3000')
  return urlObj.searchParams.get('site')
}

async function getConfigFromKV(sitekey: string): Promise<any> {
  // This would be implemented with Cloudflare KV in production
  // For now, return null to use default config
  return null
}

function getDefaultConfig(sitekey: string): TenantConfig {
  return {
    sitekey,
    title: 'Personal Website',
    tagline: 'Developer & Creator',
    description: 'A personal website showcasing my work and thoughts.',
    author: {
      name: 'John Doe',
      email: 'john@example.com',
      avatar: '/avatar.jpg',
    },
    locales: ['en'],
    theme: 'system',
    navigation: [
      { label: 'Home', href: '/' },
      { label: 'About', href: '/about' },
      { label: 'Experience', href: '/experience' },
      { label: 'Projects', href: '/projects' },
      { label: 'Blog', href: '/blog' },
      { label: 'Contact', href: '/contact' },
    ],
    social: {
      twitter: 'https://twitter.com/johndoe',
      github: 'https://github.com/johndoe',
      linkedin: 'https://linkedin.com/in/johndoe',
      email: 'john@example.com',
    },
    features: {
      comments: false,
      analytics: false,
      newsletter: false,
      search: true,
    },
    contact: {
      enabled: true,
      handler: 'mailchannels',
    },
  }
}