import { NextRequest, NextResponse } from 'next/server'
import { z } from 'zod'
import { getTenantConfig } from '@/lib/tenant'
import { generateId, getCurrentTimestamp } from '@/lib/db'

const contactSchema = z.object({
  name: z.string().min(1, 'Name is required'),
  email: z.string().email('Invalid email address'),
  subject: z.string().min(1, 'Subject is required'),
  message: z.string().min(10, 'Message must be at least 10 characters'),
})

export async function POST(request: NextRequest) {
  try {
    const config = await getTenantConfig()
    if (!config || !config.contact.enabled) {
      return NextResponse.json(
        { error: 'Contact form is not enabled' },
        { status: 403 }
      )
    }

    const body = await request.json()
    const validatedData = contactSchema.parse(body)

    // In production, this would:
    // 1. Store the contact in D1 database
    // 2. Queue an email job to Cloudflare Queue
    // 3. The queue worker would send via MailChannels

    const contactId = generateId()
    const timestamp = getCurrentTimestamp()

    // Mock database storage
    const contact = {
      id: contactId,
      sitekey: config.sitekey,
      ...validatedData,
      status: 'pending',
      created_at: timestamp,
    }

    console.log('Contact form submission:', contact)

    // Mock queue job
    console.log('Queuing email job for contact:', contactId)

    return NextResponse.json({ success: true, id: contactId })
  } catch (error) {
    console.error('Contact form error:', error)
    
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { error: 'Validation failed', details: error.errors },
        { status: 400 }
      )
    }

    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}