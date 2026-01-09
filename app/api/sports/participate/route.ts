import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { getSession } from '@/lib/auth'

// GET - Get user's participation for specific week
export async function GET(request: NextRequest) {
  try {
    const session = await getSession()
    if (!session) {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 401 }
      )
    }

    const { searchParams } = new URL(request.url)
    const weekStart = searchParams.get('weekStart')

    if (!weekStart) {
      return NextResponse.json(
        { error: 'Missing weekStart parameter' },
        { status: 400 }
      )
    }

    const participations = await (prisma as any).sportsParticipation.findMany({
      where: {
        userId: session.userId,
        weekStart: new Date(weekStart)
      },
      include: {
        event: true
      }
    })

    return NextResponse.json(participations)
  } catch (error) {
    console.error('Error fetching participations:', error)
    return NextResponse.json(
      { error: 'Failed to fetch participations' },
      { status: 500 }
    )
  }
}

// POST - Toggle participation (IN/OUT)
export async function POST(request: NextRequest) {
  try {
    const session = await getSession()
    if (!session) {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 401 }
      )
    }

    const data = await request.json()
    const { eventId, weekStart, status, snapshotVenue, snapshotTime } = data

    if (!eventId || !weekStart || !status) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      )
    }

    // Check if participation already exists
    const existing = await (prisma as any).sportsParticipation.findUnique({
      where: {
        eventId_userId_weekStart: {
          eventId,
          userId: session.userId,
          weekStart: new Date(weekStart)
        }
      }
    })

    let participation
    if (existing) {
      // Update existing participation
      participation = await (prisma as any).sportsParticipation.update({
        where: {
          eventId_userId_weekStart: {
            eventId,
            userId: session.userId,
            weekStart: new Date(weekStart)
          }
        },
        data: {
          status,
          timestamp: new Date()
        }
      })
    } else {
      // Create new participation
      participation = await (prisma as any).sportsParticipation.create({
        data: {
          eventId,
          userId: session.userId,
          weekStart: new Date(weekStart),
          status,
          snapshotVenue,
          snapshotTime,
          timestamp: new Date()
        }
      })
    }

    return NextResponse.json(participation)
  } catch (error) {
    console.error('Error toggling participation:', error)
    return NextResponse.json(
      { error: 'Failed to toggle participation' },
      { status: 500 }
    )
  }
}

