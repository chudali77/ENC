import Link from 'next/link'
import { Users, MapPin, Calendar, ArrowRight, PartyPopper, Sparkles, Gift } from 'lucide-react'
import Button from '@/components/ui/Button'
import { Card, CardContent } from '@/components/ui/Card'
import Badge from '@/components/ui/Badge'
import { prisma } from '@/lib/prisma'
import { formatDate } from '@/lib/utils'

async function getCompanyEvents() {
  const events = await prisma.event.findMany({
    where: {
      type: 'COMPANY',
      status: 'APPROVED',
      date: {
        gte: new Date(),
      },
    },
    include: {
      coordinator: {
        select: { name: true },
      },
      _count: {
        select: { applications: true },
      },
    },
    orderBy: { date: 'asc' },
  })
  return events
}

export default async function EventsPage() {
  const events = await getCompanyEvents()

  return (
    <div className="animate-fade-in">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-blue-600 to-indigo-700 text-white py-20">
        <div className="absolute inset-0 bg-black/20" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <Badge className="mb-4 bg-white/20 text-white">
              Celebrate Together
            </Badge>
            <h1 className="text-4xl md:text-5xl font-bold mb-4">Company Events</h1>
            <p className="text-lg text-white/90 max-w-2xl mx-auto mb-8">
              Join team-building activities, workshops, celebrations, and more. 
              These events bring us together and make Infinite Nepal a great place to work.
            </p>
          </div>
        </div>
      </section>

      {/* Event Categories */}
      <section className="py-12 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-6">
            <Card hover className="text-center">
              <CardContent className="py-8">
                <div className="w-14 h-14 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <PartyPopper className="h-7 w-7 text-blue-600" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">Celebrations</h3>
                <p className="text-gray-600 text-sm">Festivals, anniversaries, and special occasions</p>
              </CardContent>
            </Card>
            <Card hover className="text-center">
              <CardContent className="py-8">
                <div className="w-14 h-14 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Sparkles className="h-7 w-7 text-blue-600" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">Workshops</h3>
                <p className="text-gray-600 text-sm">Learning sessions and skill development programs</p>
              </CardContent>
            </Card>
            <Card hover className="text-center">
              <CardContent className="py-8">
                <div className="w-14 h-14 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Gift className="h-7 w-7 text-blue-600" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">Team Building</h3>
                <p className="text-gray-600 text-sm">Fun activities to strengthen team bonds</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Upcoming Events */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center mb-8">
            <div>
              <h2 className="text-3xl font-bold text-gray-900">Upcoming Events</h2>
              <p className="text-gray-600 mt-2">Don&apos;t miss these company-wide gatherings</p>
            </div>
          </div>

          {events.length === 0 ? (
            <Card>
              <CardContent className="py-12 text-center">
                <PartyPopper className="h-16 w-16 text-gray-300 mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-gray-900 mb-2">No upcoming events</h3>
                <p className="text-gray-600">Check back soon for new company events!</p>
              </CardContent>
            </Card>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {events.map((event: any) => (
                <Card key={event.id} hover className="overflow-hidden">
                  <div className="h-48 bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center">
                    <PartyPopper className="h-20 w-20 text-white/30" />
                  </div>
                  <CardContent className="p-6">
                    <Badge className="mb-3 bg-blue-100 text-blue-800">Company Event</Badge>
                    <h3 className="text-xl font-semibold text-gray-900 mb-3">{event.title}</h3>
                    <p className="text-gray-600 text-sm mb-4 line-clamp-2">{event.description}</p>
                    
                    <div className="space-y-2 text-sm text-gray-600 mb-4">
                      <div className="flex items-center">
                        <Calendar className="h-4 w-4 mr-2 text-blue-600" />
                        {formatDate(event.date)}
                      </div>
                      <div className="flex items-center">
                        <MapPin className="h-4 w-4 mr-2 text-blue-600" />
                        {event.location}
                      </div>
                      <div className="flex items-center">
                        <Users className="h-4 w-4 mr-2 text-blue-600" />
                        {event._count.applications} / {event.capacity} registered
                      </div>
                    </div>

                    <div className="flex items-center justify-between pt-4 border-t">
                      <span className="text-sm text-gray-500">
                        By {event.coordinator.name}
                      </span>
                      <Link href={`/events/${event.id}`}>
                        <Button size="sm" className="bg-blue-600 hover:bg-blue-700">View Details</Button>
                      </Link>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  )
}
