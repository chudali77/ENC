import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { getSession } from '@/lib/auth'

interface Context {
  params: Promise<{ id: string }>
}

// POST - "I'm In" button - Record participation
export async function POST(request: NextRequest, context: Context) {
  try {
    const session = await getSession()
    const { id: eventId } = await context.params

    if (!session) {
      return NextResponse.json({ error: 'Not authenticated' }, { status: 401 })
    }

    // Get event
    const event = await prisma.event.findUnique({
      where: { id: eventId },
      include: {
        participations: true,
      },
    })

    if (!event) {
      return NextResponse.json({ error: 'Event not found' }, { status: 404 })
    }

    // Check if participation is enabled
    if (!event.participationEnabled) {
      return NextResponse.json(
        { error: 'Participation is not open for this event' },
        { status: 400 }
      )
    }

    // Check if participation window is still open (24 hours)
    if (event.participationStartTime) {
      const now = new Date()
      const startTime = new Date(event.participationStartTime)
      const hoursPassed = (now.getTime() - startTime.getTime()) / (1000 * 60 * 60)

      if (hoursPassed > 24) {
        return NextResponse.json(
          { error: 'Participation window has closed' },
          { status: 400 }
        )
      }
    }

    // Check if user already participated
    const existing = await prisma.eventParticipation.findUnique({
      where: {
        eventId_userId: {
          eventId,
          userId: session.userId,
        },
      },
    })

    if (existing) {
      return NextResponse.json(
        { error: 'You have already clicked "I\'m In"' },
        { status: 400 }
      )
    }

    // Check if limit reached
    if (event.participations.length >= event.maxParticipants) {
      return NextResponse.json(
        { error: 'Maximum participants reached' },
        { status: 400 }
      )
    }

    // Record participation with timestamp
    const participation = await prisma.eventParticipation.create({
      data: {
        eventId,
        userId: session.userId,
        clickedAt: new Date(),
      },
      include: {
        user: {
          select: { name: true, email: true },
        },
      },
    })

    return NextResponse.json({
      participation,
      message: 'Your participation has been recorded',
    })
  } catch (error) {
    console.error('Error recording participation:', error)
    return NextResponse.json(
      { error: 'Failed to record participation' },
      { status: 500 }
    )
  }
}

// GET - Get participation status
export async function GET(request: NextRequest, context: Context) {
  try {
    const session = await getSession()
    const { id: eventId } = await context.params

    if (!session) {
      return NextResponse.json({ error: 'Not authenticated' }, { status: 401 })
    }

    const participation = await prisma.eventParticipation.findUnique({
      where: {
        eventId_userId: {
          eventId,
          userId: session.userId,
        },
      },
    })

    return NextResponse.json({ participated: !!participation, participation })
  } catch (error) {
    console.error('Error checking participation:', error)
    return NextResponse.json(
      { error: 'Failed to check participation status' },
      { status: 500 }
    )
  }
}
