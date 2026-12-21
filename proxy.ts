import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'
import { getSessionCookie } from 'better-auth/cookies'

// Private routes: dashboard, profile, request details and funding.
// This is an optimistic check (is the session cookie there?).
// The pages themselves verify the session with requireAuth().
export function proxy(request: NextRequest) {
  const sessionCookie = getSessionCookie(request)

  if (!sessionCookie) {
    return NextResponse.redirect(new URL('/login', request.url))
  }

  return NextResponse.next()
}

export const config = {
  matcher: [
    '/dashboard/:path*',
    '/funding',
    '/funding/:path*',
    '/donation-requests/:id',
  ],
}
