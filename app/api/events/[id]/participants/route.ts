import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { getSession } from '@/lib/auth'

interface Context {
  params: Promise<{ id: string }>
}

// GET - Get all participants for an event (Admin only)
export async function GET(request: NextRequest, context: Context) {
  try {
    const session = await getSession()
    const { id: eventId } = await context.params

    if (!session || session.role !== 'ADMIN') {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const participations = await prisma.eventParticipation.findMany({
      where: { eventId },
      include: {
        user: {
          select: { id: true, name: true, email: true, department: true },
        },
      },
      orderBy: { clickedAt: 'asc' },
    })

    return NextResponse.json({ participations })
  } catch (error) {
    console.error('Error fetching participants:', error)
    return NextResponse.json(
      { error: 'Failed to fetch participants' },
      { status: 500 }
    )
  }
}

// POST - Select and publish participants (Admin only)
export async function POST(request: NextRequest, context: Context) {
  try {
    const session = await getSession()
    const { id: eventId } = await context.params

    if (!session || session.role !== 'ADMIN') {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const body = await request.json()
    const { selectedUserIds } = body // Array of user IDs

    if (!Array.isArray(selectedUserIds) || selectedUserIds.length === 0) {
      return NextResponse.json(
        { error: 'Please select participants' },
        { status: 400 }
      )
    }

    // Mark selected participants
    await prisma.eventParticipation.updateMany({
      where: {
        eventId,
        userId: { in: selectedUserIds },
      },
      data: { selected: true },
    })

    // Update event to mark final list as published
    await prisma.event.update({
      where: { id: eventId },
      data: {
        finalListPublished: true,
        participationEnabled: false, // Close participation
      },
    })

    return NextResponse.json({
      message: `Selected ${selectedUserIds.length} participants and published final list`,
    })
  } catch (error) {
    console.error('Error selecting participants:', error)
    return NextResponse.json(
      { error: 'Failed to select participants' },
      { status: 500 }
    )
  }
}
