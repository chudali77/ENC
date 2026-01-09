import { SignJWT, jwtVerify } from 'jose'
import bcrypt from 'bcryptjs'
import { cookies } from 'next/headers'

const JWT_SECRET = new TextEncoder().encode(
  process.env.JWT_SECRET || 'fallback-secret-key'
)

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

export async function generateToken(payload: JWTPayload): Promise<string> {
  const token = await new SignJWT({
    userId: payload.userId,
    email: payload.email,
    role: payload.role,
    name: payload.name,
  })
    .setProtectedHeader({ alg: 'HS256' })
    .setIssuedAt()
    .setExpirationTime('7d')
    .sign(JWT_SECRET)
  
  return token
}

export async function verifyToken(token: string): Promise<JWTPayload | null> {
  try {
    const { payload } = await jwtVerify(token, JWT_SECRET)
    const decoded = payload as unknown as JWTPayload
    return decoded
  } catch (error) {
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
  
  const payload = await verifyToken(token)
  console.log('[getSession] Token verification:', payload ? `SUCCESS (${payload.role})` : 'FAILED')
  
  return payload
}

export async function isAdmin(): Promise<boolean> {
  const session = await getSession()
  return session?.role === 'ADMIN'
}
