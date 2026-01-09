import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { getSession, isAdmin } from '@/lib/auth'

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const year = parseInt(searchParams.get('year') || new Date().getFullYear().toString())
    const month = parseInt(searchParams.get('month') || new Date().getMonth().toString())

    const startDate = new Date(year, month, 1)
    const endDate = new Date(year, month + 1, 0, 23, 59, 59)

    // Fetch calendar events
    const calendarEvents = await prisma.calendarEvent.findMany({
      where: {
        date: {
          gte: startDate,
          lte: endDate,
        },
      },
      orderBy: { date: 'asc' },
    })

    // Fetch all approved events (hiking, sports, company)
    const approvedEvents = await prisma.event.findMany({
      where: {
        status: 'APPROVED',
        date: {
          gte: startDate,
          lte: endDate,
        },
      },
      orderBy: { date: 'asc' },
    })

    // Transform approved events to calendar format
    const transformedEvents = approvedEvents.map(event => {
      let color = '#6b7280' // Default gray
      let icon = ''
      
      switch (event.type) {
        case 'HIKING':
          color = '#22c55e' // Green
          icon = '🏔️ '
          break
        case 'SPORTS':
          color = '#3b82f6' // Blue
          icon = '⚽ '
          break
        case 'COMPANY':
          color = '#8b5cf6' // Purple
          icon = '🎉 '
          break
      }
      
      return {
        id: event.id,
        title: `${icon}${event.title}`,
        description: event.description,
        type: event.type,
        date: event.date.toISOString(),
        endDate: event.endDate ? event.endDate.toISOString() : null,
        color: color,
      }
    })

    // Combine and return all events
    const allEvents = [...calendarEvents, ...transformedEvents]

    return NextResponse.json(allEvents)
  } catch (error) {
    console.error('Error fetching calendar events:', error)
    return NextResponse.json(
      { error: 'Failed to fetch calendar events' },
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  try {
    const session = await getSession()
    const admin = await isAdmin()

    if (!session) {
      return NextResponse.json(
        { error: 'Not authenticated' },
        { status: 401 }
      )
    }

    if (!admin) {
      return NextResponse.json(
        { error: 'Admin access required' },
        { status: 403 }
      )
    }

    const data = await request.json()
    const { title, description, type, date, endDate, color } = data

    if (!title || !type || !date || !color) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      )
    }

    const event = await prisma.calendarEvent.create({
      data: {
        title,
        description: description || null,
        type,
        date: new Date(date),
        endDate: endDate ? new Date(endDate) : null,
        color,
      },
    })

    return NextResponse.json(event, { status: 201 })
  } catch (error) {
    console.error('Error creating calendar event:', error)
    return NextResponse.json(
      { error: 'Failed to create calendar event' },
      { status: 500 }
    )
  }
}
