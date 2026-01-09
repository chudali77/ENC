import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { getSession } from '@/lib/auth'

interface Context {
  params: Promise<{ id: string }>
}

// POST - Admin enables participation
export async function POST(request: NextRequest, context: Context) {
  try {
    const session = await getSession()
    const { id: eventId } = await context.params

    if (!session || session.role !== 'ADMIN') {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const body = await request.json()
    const { participationEnabled, participationStartTime, participationEndTime } = body

    const event = await prisma.event.update({
      where: { id: eventId },
      data: {
        participationEnabled,
        participationStartTime: participationStartTime ? new Date(participationStartTime) : null,
        participationEndTime: participationEndTime ? new Date(participationEndTime) : null,
      },
    })

    return NextResponse.json({
      event,
      message: participationEnabled
        ? 'Participation window enabled successfully'
        : 'Participation window disabled',
    })
  } catch (error) {
    console.error('Error toggling participation:', error)
    return NextResponse.json(
      { error: 'Failed to toggle participation' },
      { status: 500 }
    )
  }
}
