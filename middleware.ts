import { NextRequest, NextResponse } from 'next/server'

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl
  
  // Skip middleware for API routes, static files, and Next.js internals
  if (
    pathname.startsWith('/api/') ||
    pathname.startsWith('/_next/') ||
    pathname.startsWith('/favicon.ico') ||
    pathname.includes('.')
  ) {
    return NextResponse.next()
  }

  // Extract tenant from subdomain or URL parameter
  const host = request.headers.get('host') || ''
  const url = request.nextUrl.clone()
  
  let sitekey: string | null = null

  // Extract from subdomain (sitekey.domain.com)
  const hostParts = host.split('.')
  if (hostParts.length > 2 && !host.includes('localhost')) {
    sitekey = hostParts[0]
  }

  // Fallback to URL parameter for development
  if (!sitekey) {
    sitekey = url.searchParams.get('site')
  }

  // Add sitekey to headers for server components
  const response = NextResponse.next()
  if (sitekey) {
    response.headers.set('x-sitekey', sitekey)
  }
  response.headers.set('x-url', request.url)

  return response
}

export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - api (API routes)
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     */
    '/((?!api|_next/static|_next/image|favicon.ico).*)',
  ],
}