import { prisma } from '@/lib/prisma'
import CalendarManager from './CalendarManager'

async function getCalendarEvents() {
  const events = await prisma.calendarEvent.findMany({
    orderBy: { date: 'asc' },
  })
  
  return events.map(event => ({
    id: event.id,
    title: event.title,
    description: event.description,
    type: event.type,
    date: event.date.toISOString(),
    endDate: event.endDate?.toISOString() || null,
    color: event.color,
    createdAt: event.createdAt.toISOString(),
    updatedAt: event.updatedAt.toISOString(),
  }))
}

export default async function CalendarDashboard() {
  const events = await getCalendarEvents()
  
  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Calendar Events Management</h1>
        <p className="text-gray-600">Manage custom calendar events for the public calendar view</p>
      </div>
      
      <CalendarManager initialEvents={events} />
    </div>
  )
}
