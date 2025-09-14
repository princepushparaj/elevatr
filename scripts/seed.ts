#!/usr/bin/env tsx

import { generateId, getCurrentTimestamp } from '../lib/db'

// Seed script for development data
async function seed() {
  console.log('🌱 Seeding development data...')

  const timestamp = getCurrentTimestamp()
  const sitekey = 'demo'

  // Sample tenant config
  const tenantConfig = {
    sitekey,
    title: 'John Doe',
    tagline: 'Full Stack Developer & Designer',
    description: 'I build beautiful, functional web applications and love sharing knowledge with the community.',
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

  // Sample posts
  const posts = [
    {
      id: generateId(),
      sitekey,
      title: 'Getting Started with Next.js 14',
      slug: 'getting-started-nextjs-14',
      excerpt: 'Learn how to build modern web applications with Next.js 15 and the App Router.',
      content: '# Getting Started with Next.js 15\n\nNext.js 15 introduces several exciting features...',
      published: true,
      featured: true,
      tags: JSON.stringify(['nextjs', 'react', 'web-development']),
      created_at: timestamp,
      updated_at: timestamp,
      published_at: timestamp,
    },
    {
      id: generateId(),
      sitekey,
      title: 'Building Multi-Tenant Applications',
      slug: 'building-multi-tenant-applications',
      excerpt: 'Explore patterns and best practices for building scalable multi-tenant applications.',
      content: '# Building Multi-Tenant Applications\n\nMulti-tenancy is a crucial pattern...',
      published: true,
      featured: false,
      tags: JSON.stringify(['architecture', 'saas', 'scalability']),
      created_at: timestamp,
      updated_at: timestamp,
      published_at: timestamp,
    },
  ]

  // Sample projects
  const projects = [
    {
      id: generateId(),
      sitekey,
      title: 'Personal Website Platform',
      slug: 'personal-website-platform',
      description: 'A multi-tenant platform for creating personal websites with Next.js 15 and Cloudflare.',
      content: '# Personal Website Platform\n\nThis project demonstrates...',
      url: 'https://example.com',
      github: 'https://github.com/johndoe/personal-site-platform',
      image: '/projects/personal-site.jpg',
      tags: JSON.stringify(['nextjs', 'cloudflare', 'typescript']),
      featured: true,
      created_at: timestamp,
      updated_at: timestamp,
    },
  ]

  // Sample experience
  const experience = [
    {
      id: generateId(),
      sitekey,
      company: 'Tech Corp',
      position: 'Senior Full Stack Developer',
      description: 'Led development of scalable web applications using React, Node.js, and AWS.',
      start_date: '2022-01-01',
      end_date: null,
      current: true,
      location: 'San Francisco, CA',
      url: 'https://techcorp.com',
      created_at: timestamp,
    },
    {
      id: generateId(),
      sitekey,
      company: 'Startup Inc',
      position: 'Frontend Developer',
      description: 'Built responsive web applications and improved user experience.',
      start_date: '2020-06-01',
      end_date: '2021-12-31',
      current: false,
      location: 'Remote',
      url: 'https://startup.com',
      created_at: timestamp,
    },
  ]

  console.log('✅ Seed data prepared')
  console.log('📝 In production, this would insert data into D1 database')
  console.log('🔑 Tenant config would be stored in Cloudflare KV')
  
  // Log sample data for reference
  console.log('\nSample tenant config:', JSON.stringify(tenantConfig, null, 2))
  console.log('\nSample posts:', posts.length)
  console.log('Sample projects:', projects.length)
  console.log('Sample experience:', experience.length)
}

seed().catch(console.error)