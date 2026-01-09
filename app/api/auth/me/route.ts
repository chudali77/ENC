import { NextResponse, NextRequest } from 'next/server'
import { getSession } from '@/lib/auth'

export async function GET(request: NextRequest) {
  try {
    console.log('[/api/auth/me] Request received')
    console.log('[/api/auth/me] Cookie header:', request.headers.get('cookie') || 'NO COOKIE HEADER')
    
    const session = await getSession()
    
    console.log('[/api/auth/me] Session result:', session ? `User: ${session.name}` : 'No session')

    if (!session) {
      console.log('[/api/auth/me] Returning 401')
      return NextResponse.json(
        { error: 'Not authenticated' },
        { status: 401 }
      )
    }

    return NextResponse.json(
      {
        user: {
          id: session.userId,
          name: session.name,
          email: session.email,
          role: session.role,
        },
      },
      {
        headers: {
          'Cache-Control': 'no-store, max-age=0',
        }
      }
    )
  } catch (error) {
    console.error('Auth check error:', error)
    return NextResponse.json(
      { error: 'Authentication failed' },
      { status: 500 }
    )
  }
}
