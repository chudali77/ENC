import jwt from 'jsonwebtoken'
import bcrypt from 'bcryptjs'
import { cookies } from 'next/headers'

const JWT_SECRET = process.env.JWT_SECRET || 'fallback-secret-key'

export interface JWTPayload {
  userId: string
  email: string
  role: string
  name: string
}

export async function hashPassword(password: string): Promise<string> {
  return bcrypt.hash(password, 12)
}

export async function verifyPassword(password: string, hashedPassword: string): Promise<boolean> {
  return bcrypt.compare(password, hashedPassword)
}

export function generateToken(payload: JWTPayload): string {
  return jwt.sign(payload, JWT_SECRET, { expiresIn: '7d' })
}

export function verifyToken(token: string): JWTPayload | null {
  try {
    return jwt.verify(token, JWT_SECRET) as JWTPayload
  } catch {
    return null
  }
}

export async function getSession(): Promise<JWTPayload | null> {
  const cookieStore = await cookies()
  const token = cookieStore.get('auth-token')?.value
  
  console.log('[getSession] Checking cookies...')
  console.log('[getSession] All cookies:', cookieStore.getAll().map(c => c.name).join(', ') || 'NONE')
  console.log('[getSession] auth-token cookie:', token ? 'FOUND' : 'NOT FOUND')
  
  if (!token) {
    console.log('[getSession] No token, returning null')
    return null
  }
  
  const payload = verifyToken(token)
  console.log('[getSession] Token verification:', payload ? `SUCCESS (${payload.role})` : 'FAILED')
  
  return payload
}

export async function isAdmin(): Promise<boolean> {
  const session = await getSession()
  return session?.role === 'ADMIN'
}
