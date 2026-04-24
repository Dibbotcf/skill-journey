import { auth } from '@/lib/auth'
import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

const protectedRoutes = ['/dashboard', '/learn', '/checkout', '/profile']
const adminRoutes = ['/admin']
const authRoutes = ['/auth/login', '/auth/register']

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl
  const session = await auth()

  // Already logged in → redirect away from auth pages
  if (authRoutes.some((r) => pathname.startsWith(r))) {
    if (session?.user) {
      return NextResponse.redirect(new URL('/dashboard', request.url))
    }
    return NextResponse.next()
  }

  // Protected routes → require authentication
  if (protectedRoutes.some((r) => pathname.startsWith(r))) {
    if (!session?.user) {
      const loginUrl = new URL('/auth/login', request.url)
      loginUrl.searchParams.set('callbackUrl', pathname)
      return NextResponse.redirect(loginUrl)
    }
    return NextResponse.next()
  }

  return NextResponse.next()
}

export const config = {
  matcher: [
    '/dashboard/:path*',
    '/learn/:path*',
    '/checkout/:path*',
    '/profile/:path*',
    '/auth/:path*',
  ],
}
