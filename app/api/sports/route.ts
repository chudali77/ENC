import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { getSession, isAdmin } from '@/lib/auth'

// GET - Fetch all sports events
export async function GET(request: NextRequest) {
  try {
    const events = await (prisma as any).sportsEvent.findMany({
      where: { isActive: true },
      orderBy: [
        { day: 'asc' },
        { startTime: 'asc' }
      ]
    })

    return NextResponse.json(events)
  } catch (error) {
    console.error('Error fetching sports events:', error)
    return NextResponse.json(
      { error: 'Failed to fetch sports events' },
      { status: 500 }
    )
  }
}

// POST - Create a new sports event (Admin only)
export async function POST(request: NextRequest) {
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
    const { sportName, day, startTime, endTime, venue, isRecurring } = data

    if (!sportName || !day || !startTime || !endTime || !venue) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      )
    }

    const event = await (prisma as any).sportsEvent.create({
      data: {
        sportName,
        day,
        startTime,
        endTime,
        venue,
        isRecurring: isRecurring ?? true,
        isActive: true,
      }
    })

    return NextResponse.json(event)
  } catch (error) {
    console.error('Error creating sports event:', error)
    return NextResponse.json(
      { error: 'Failed to create sports event' },
      { status: 500 }
    )
  }
}

