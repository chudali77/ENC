import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'
import { jwtVerify } from 'jose'

const JWT_SECRET = new TextEncoder().encode(
  process.env.JWT_SECRET || 'fallback-secret-key'
)

// Force middleware to run in Node.js runtime instead of Edge
export const config = {
  matcher: [
    /*
     * Match all request paths except:
     * - api routes
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     * - public files (images, etc)
     */
    '/((?!api|_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)',
  ],
}

async function verifyTokenEdge(token: string) {
  try {
    const { payload } = await jwtVerify(token, JWT_SECRET)
    return payload as { userId: string; email: string; role: string; name: string }
  } catch {
    return null
  }
}

export async function middleware(request: NextRequest) {
  const token = request.cookies.get('auth-token')?.value
  const pathname = request.nextUrl.pathname

  // Public routes that don't need auth check or redirection
  const publicRoutes = ['/login', '/signup', '/about', '/contact', '/guidelines', '/faq']
  const isPublicRoute = publicRoutes.some(route => pathname === route || pathname.startsWith(route))

  // Dashboard routes (admin only)
  const isDashboardRoute = pathname.startsWith('/dashboard')

  // If no token and trying to access dashboard, redirect to login
  if (!token && isDashboardRoute) {
    return NextResponse.redirect(new URL('/login', request.url))
  }

  if (token) {
    try {
      const payload = await verifyTokenEdge(token)
      
      if (!payload) {
        console.log('[Middleware] Invalid token')
        // Invalid token - only clear and redirect if accessing protected routes
        if (isDashboardRoute) {
          const response = NextResponse.redirect(new URL('/login', request.url))
          response.cookies.delete('auth-token')
          return response
        }
        // For public routes, just clear the token and continue
        const response = NextResponse.next()
        response.cookies.delete('auth-token')
        return response
      }

      const isAdmin = payload.role === 'ADMIN'

      console.log('[Middleware] Token valid. User role:', payload.role, 'Path:', pathname)

      // Allow admins to access dashboard
      if (isAdmin && isDashboardRoute) {
        console.log('[Middleware] Admin accessing dashboard - ALLOWED')
        return NextResponse.next()
      }

      // Redirect admins from non-login public pages to dashboard
      // Allow /login to prevent redirect loops after cookie setting
      if (isAdmin && !isDashboardRoute && !isPublicRoute && pathname !== '/' && pathname !== '/login') {
        console.log('[Middleware] Admin on non-dashboard page, redirecting to /dashboard')
        return NextResponse.redirect(new URL('/dashboard', request.url))
      }

      // Redirect employees trying to access dashboard
      if (!isAdmin && isDashboardRoute) {
        console.log('[Middleware] Employee trying to access dashboard, redirecting to /')
        return NextResponse.redirect(new URL('/', request.url))
      }
    } catch (error) {
      console.error('Middleware token verification error:', error)
      // Invalid token - only redirect to login if accessing dashboard
      if (isDashboardRoute) {
        const response = NextResponse.redirect(new URL('/login', request.url))
        response.cookies.delete('auth-token')
        return response
      }
      // For public routes, clear token and continue
      const response = NextResponse.next()
      response.cookies.delete('auth-token')
      return response
    }
  }

  return NextResponse.next()
}
