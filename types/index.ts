import { z } from 'zod'

export const TenantConfigSchema = z.object({
  sitekey: z.string(),
  title: z.string(),
  tagline: z.string(),
  description: z.string(),
  author: z.object({
    name: z.string(),
    email: z.string().email(),
    avatar: z.string().url().optional(),
  }),
  locales: z.array(z.string()).default(['en']),
  theme: z.enum(['light', 'dark', 'system']).default('system'),
  navigation: z.array(z.object({
    label: z.string(),
    href: z.string(),
    external: z.boolean().default(false),
  })),
  social: z.object({
    twitter: z.string().optional(),
    github: z.string().optional(),
    linkedin: z.string().optional(),
    email: z.string().email().optional(),
  }),
  features: z.object({
    comments: z.boolean().default(false),
    analytics: z.boolean().default(false),
    newsletter: z.boolean().default(false),
    search: z.boolean().default(true),
  }),
  contact: z.object({
    enabled: z.boolean().default(true),
    handler: z.enum(['mailchannels', 'webhook']).default('mailchannels'),
    webhook_url: z.string().url().optional(),
  }),
})

export type TenantConfig = z.infer<typeof TenantConfigSchema>

export const PostSchema = z.object({
  id: z.string(),
  sitekey: z.string(),
  title: z.string(),
  slug: z.string(),
  excerpt: z.string(),
  content: z.string(),
  published: z.boolean().default(false),
  featured: z.boolean().default(false),
  tags: z.array(z.string()).default([]),
  created_at: z.string(),
  updated_at: z.string(),
  published_at: z.string().optional(),
})

export type Post = z.infer<typeof PostSchema>

export const ProjectSchema = z.object({
  id: z.string(),
  sitekey: z.string(),
  title: z.string(),
  slug: z.string(),
  description: z.string(),
  content: z.string(),
  url: z.string().url().optional(),
  github: z.string().url().optional(),
  image: z.string().url().optional(),
  tags: z.array(z.string()).default([]),
  featured: z.boolean().default(false),
  created_at: z.string(),
  updated_at: z.string(),
})

export type Project = z.infer<typeof ProjectSchema>

export const ExperienceSchema = z.object({
  id: z.string(),
  sitekey: z.string(),
  company: z.string(),
  position: z.string(),
  description: z.string(),
  start_date: z.string(),
  end_date: z.string().optional(),
  current: z.boolean().default(false),
  location: z.string().optional(),
  url: z.string().url().optional(),
  created_at: z.string(),
})

export type Experience = z.infer<typeof ExperienceSchema>

export const ContactSchema = z.object({
  id: z.string(),
  sitekey: z.string(),
  name: z.string(),
  email: z.string().email(),
  subject: z.string(),
  message: z.string(),
  status: z.enum(['pending', 'sent', 'failed']).default('pending'),
  created_at: z.string(),
})

export type Contact = z.infer<typeof ContactSchema>