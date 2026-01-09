import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { getSession, isAdmin } from '@/lib/auth'

// PATCH - Update sports event (Admin only)
export async function PATCH(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const session = await getSession()
    const admin = await isAdmin()

    if (!session || !admin) {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 401 }
      )
    }

    const data = await request.json()
    const { sportName, day, startTime, endTime, venue, isActive, isRecurring, cancelledDates } = data

    const event = await (prisma as any).sportsEvent.update({
      where: { id: params.id },
      data: {
        ...(sportName !== undefined && { sportName }),
        ...(day !== undefined && { day }),
        ...(startTime !== undefined && { startTime }),
        ...(endTime !== undefined && { endTime }),
        ...(venue !== undefined && { venue }),
        ...(isActive !== undefined && { isActive }),
        ...(isRecurring !== undefined && { isRecurring }),
        ...(cancelledDates !== undefined && { cancelledDates }),
      }
    })

    return NextResponse.json(event)
  } catch (error) {
    console.error('Error updating sports event:', error)
    return NextResponse.json(
      { error: 'Failed to update sports event' },
      { status: 500 }
    )
  }
}

// DELETE - Delete sports event (Admin only)
export async function DELETE(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const session = await getSession()
    const admin = await isAdmin()

    if (!session || !admin) {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 401 }
      )
    }

    await (prisma as any).sportsEvent.delete({
      where: { id: params.id }
    })

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error('Error deleting sports event:', error)
    return NextResponse.json(
      { error: 'Failed to delete sports event' },
      { status: 500 }
    )
  }
}
