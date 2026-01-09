import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { getSession } from '@/lib/auth'

// POST - Apply as coordinator
export async function POST(request: NextRequest) {
  try {
    const session = await getSession()

    if (!session) {
      return NextResponse.json({ error: 'Not authenticated' }, { status: 401 })
    }

    // Check if coordinator call is open
    const call = await prisma.coordinatorCall.findFirst({
      orderBy: { createdAt: 'desc' },
    })

    if (!call || !call.isOpen) {
      return NextResponse.json(
        { error: 'Coordinator applications are currently closed' },
        { status: 400 }
      )
    }

    const body = await request.json()
    const {
      title,
      description,
      hikeType,
      geoLocation,
      latitude,
      longitude,
      difficulty,
      duration,
      importantItems,
      vanRoute,
      tentativeDates,
    } = body

    // Validation
    if (!title || !hikeType || !difficulty) {
      return NextResponse.json(
        { error: 'Missing required fields: title, hikeType, and difficulty are required' },
        { status: 400 }
      )
    }

    // Create hiking event as coordinator
    const event = await prisma.event.create({
      data: {
        title,
        description: description || '',
        type: 'HIKING',
        location: geoLocation || title, // Use geoLocation if provided, otherwise use title
        date: new Date(), // Will be set by admin on approval
        capacity: 14,
        status: 'PENDING',
        difficulty,
        hikeType,
        geoLocation,
        latitude: latitude ? parseFloat(latitude) : null,
        longitude: longitude ? parseFloat(longitude) : null,
        duration,
        importantItems,
        vanRoute,
        tentativeDates,
        coordinatorId: session.userId,
      },
      include: {
        coordinator: {
          select: { name: true, email: true },
        },
      },
    })

    return NextResponse.json({
      event,
      message: 'Coordinator application submitted successfully',
    })
  } catch (error) {
    console.error('Error submitting coordinator application:', error)
    return NextResponse.json(
      { error: 'Failed to submit application' },
      { status: 500 }
    )
  }
}
