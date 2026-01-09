import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { getSession } from '@/lib/auth'

// GET - Get coordinator call status
export async function GET() {
  try {
    let call = await prisma.coordinatorCall.findFirst({
      orderBy: { createdAt: 'desc' },
    })

    // Create default if doesn't exist
    if (!call) {
      call = await prisma.coordinatorCall.create({
        data: {
          isOpen: false,
        },
      })
    }

    // Check if call is truly open based on dates
    const now = new Date()
    const isActuallyOpen = call.isOpen && 
      (!call.openDate || call.openDate <= now) && 
      (!call.closeDate || call.closeDate >= now)

    return NextResponse.json({
      ...call,
      isOpen: isActuallyOpen
    })
  } catch (error) {
    console.error('Error fetching coordinator call:', error)
    return NextResponse.json(
      { error: 'Failed to fetch coordinator call status' },
      { status: 500 }
    )
  }
}

// POST - Toggle coordinator call (Admin only)
export async function POST(request: NextRequest) {
  try {
    const session = await getSession()

    if (!session || session.role !== 'ADMIN') {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const body = await request.json()
    const { isOpen, openDate, closeDate, description } = body

    // Get or create coordinator call
    let call = await prisma.coordinatorCall.findFirst({
      orderBy: { createdAt: 'desc' },
    })

    if (call) {
      call = await prisma.coordinatorCall.update({
        where: { id: call.id },
        data: {
          isOpen,
          openDate: openDate ? new Date(openDate) : null,
          closeDate: closeDate ? new Date(closeDate) : null,
          description,
        },
      })
    } else {
      call = await prisma.coordinatorCall.create({
        data: {
          isOpen,
          openDate: openDate ? new Date(openDate) : null,
          closeDate: closeDate ? new Date(closeDate) : null,
          description,
        },
      })
    }

    return NextResponse.json(call)
  } catch (error) {
    console.error('Error updating coordinator call:', error)
    return NextResponse.json(
      { error: 'Failed to update coordinator call' },
      { status: 500 }
    )
  }
}
