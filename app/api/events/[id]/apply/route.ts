import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { getSession } from '@/lib/auth'

interface RouteParams {
  params: Promise<{ id: string }>
}

export async function POST(request: NextRequest, { params }: RouteParams) {
  try {
    const session = await getSession()
    const { id } = await params

    if (!session) {
      return NextResponse.json(
        { error: 'Not authenticated' },
        { status: 401 }
      )
    }

    const event = await prisma.event.findUnique({
      where: { id },
      include: {
        _count: {
          select: { applications: true },
        },
      },
    })

    if (!event) {
      return NextResponse.json(
        { error: 'Event not found' },
        { status: 404 }
      )
    }

    if (event.status !== 'APPROVED') {
      return NextResponse.json(
        { error: 'Event is not open for applications' },
        { status: 400 }
      )
    }

    // Check capacity
    if (event._count.applications >= event.capacity) {
      return NextResponse.json(
        { error: 'Event is fully booked' },
        { status: 400 }
      )
    }

    // Check if already applied
    const existingApplication = await prisma.eventApplication.findUnique({
      where: {
        eventId_userId: {
          eventId: id,
          userId: session.userId,
        },
      },
    })

    if (existingApplication) {
      return NextResponse.json(
        { error: 'You have already applied for this event' },
        { status: 400 }
      )
    }

    // Create application
    const application = await prisma.eventApplication.create({
      data: {
        eventId: id,
        userId: session.userId,
        status: 'PENDING',
      },
    })

    return NextResponse.json(application, { status: 201 })
  } catch (error) {
    console.error('Error applying to event:', error)
    return NextResponse.json(
      { error: 'Failed to apply to event' },
      { status: 500 }
    )
  }
}
