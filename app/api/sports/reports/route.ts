import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { getSession, isAdmin } from '@/lib/auth'

// GET - Get participation reports (Admin only)
export async function GET(request: NextRequest) {
  try {
    const session = await getSession()
    const admin = await isAdmin()

    if (!session || !admin) {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 401 }
      )
    }

    const { searchParams } = new URL(request.url)
    const weekStart = searchParams.get('weekStart')
    const eventId = searchParams.get('eventId')
    const status = searchParams.get('status')

    const where: any = {}
    if (weekStart) where.weekStart = new Date(weekStart)
    if (eventId) where.eventId = eventId
    if (status) where.status = status

    const participations = await (prisma as any).sportsParticipation.findMany({
      where,
      include: {
        user: {
          select: {
            id: true,
            name: true,
            email: true,
            department: true
          }
        },
        event: {
          select: {
            sportName: true,
            day: true,
            startTime: true,
            endTime: true,
            venue: true
          }
        }
      },
      orderBy: [
        { weekStart: 'desc' },
        { timestamp: 'desc' }
      ]
    })

    return NextResponse.json(participations)
  } catch (error) {
    console.error('Error fetching reports:', error)
    return NextResponse.json(
      { error: 'Failed to fetch reports' },
      { status: 500 }
    )
  }
}

