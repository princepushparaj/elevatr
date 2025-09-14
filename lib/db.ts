import { drizzle } from 'drizzle-orm/d1'
import { sqliteTable, text, integer } from 'drizzle-orm/sqlite-core'

// Schema definitions
export const tenants = sqliteTable('tenants', {
  id: text('id').primaryKey(),
  sitekey: text('sitekey').notNull().unique(),
  config: text('config').notNull(), // JSON string
  created_at: text('created_at').notNull(),
  updated_at: text('updated_at').notNull(),
})

export const posts = sqliteTable('posts', {
  id: text('id').primaryKey(),
  sitekey: text('sitekey').notNull(),
  title: text('title').notNull(),
  slug: text('slug').notNull(),
  excerpt: text('excerpt').notNull(),
  content: text('content').notNull(),
  published: integer('published', { mode: 'boolean' }).default(false),
  featured: integer('featured', { mode: 'boolean' }).default(false),
  tags: text('tags').notNull(), // JSON array
  created_at: text('created_at').notNull(),
  updated_at: text('updated_at').notNull(),
  published_at: text('published_at'),
})

export const projects = sqliteTable('projects', {
  id: text('id').primaryKey(),
  sitekey: text('sitekey').notNull(),
  title: text('title').notNull(),
  slug: text('slug').notNull(),
  description: text('description').notNull(),
  content: text('content').notNull(),
  url: text('url'),
  github: text('github'),
  image: text('image'),
  tags: text('tags').notNull(), // JSON array
  featured: integer('featured', { mode: 'boolean' }).default(false),
  created_at: text('created_at').notNull(),
  updated_at: text('updated_at').notNull(),
})

export const experience = sqliteTable('experience', {
  id: text('id').primaryKey(),
  sitekey: text('sitekey').notNull(),
  company: text('company').notNull(),
  position: text('position').notNull(),
  description: text('description').notNull(),
  start_date: text('start_date').notNull(),
  end_date: text('end_date'),
  current: integer('current', { mode: 'boolean' }).default(false),
  location: text('location'),
  url: text('url'),
  created_at: text('created_at').notNull(),
})

export const contacts = sqliteTable('contacts', {
  id: text('id').primaryKey(),
  sitekey: text('sitekey').notNull(),
  name: text('name').notNull(),
  email: text('email').notNull(),
  subject: text('subject').notNull(),
  message: text('message').notNull(),
  status: text('status').notNull().default('pending'),
  created_at: text('created_at').notNull(),
})

export const auditLog = sqliteTable('audit_log', {
  id: text('id').primaryKey(),
  sitekey: text('sitekey').notNull(),
  action: text('action').notNull(),
  resource: text('resource').notNull(),
  resource_id: text('resource_id'),
  user_id: text('user_id'),
  metadata: text('metadata'), // JSON
  created_at: text('created_at').notNull(),
})

// Database connection helper
export function getDb(env: any) {
  return drizzle(env.DB)
}

// Helper functions
export function generateId(): string {
  return crypto.randomUUID()
}

export function getCurrentTimestamp(): string {
  return new Date().toISOString()
}