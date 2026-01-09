import Link from 'next/link'
import { Trophy, MapPin, Calendar, Users, ArrowRight, Target, Medal } from 'lucide-react'
import Button from '@/components/ui/Button'
import { Card, CardContent } from '@/components/ui/Card'
import Badge from '@/components/ui/Badge'
import { prisma } from '@/lib/prisma'
import { formatDate } from '@/lib/utils'

async function getSportsEvents() {
  const events = await prisma.event.findMany({
    where: {
      type: 'SPORTS',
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

export default async function SportsPage() {
  const events = await getSportsEvents()

  const sportsTypes = [
    { name: 'Football', icon: '⚽', color: 'bg-primary-100 text-primary-800' },
    { name: 'Cricket', icon: '🏏', color: 'bg-secondary-100 text-secondary-800' },
    { name: 'Badminton', icon: '🏸', color: 'bg-purple-100 text-purple-800' },
    { name: 'Table Tennis', icon: '🏓', color: 'bg-orange-100 text-orange-800' },
    { name: 'Basketball', icon: '🏀', color: 'bg-red-100 text-red-800' },
    { name: 'Volleyball', icon: '🏐', color: 'bg-yellow-100 text-yellow-800' },
  ]

  return (
    <div className="animate-fade-in">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-secondary-600 to-secondary-800 text-white py-20">
        <div className="absolute inset-0 bg-black/20" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <Badge variant="info" className="mb-4 bg-white/20 text-white">
              Play & Compete
            </Badge>
            <h1 className="text-4xl md:text-5xl font-bold mb-4">Sports Activities</h1>
            <p className="text-lg text-white/90 max-w-2xl mx-auto mb-8">
              Join your colleagues in exciting sports tournaments and friendly matches. 
              Build team spirit and stay active with our variety of sports events.
            </p>
            <Link href="/sports/propose">
              <Button size="lg" className="bg-white text-secondary-700 hover:bg-gray-100">
                Organize an Event
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Sports Categories */}
      <section className="py-12 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-gray-900 text-center mb-8">Available Sports</h2>
          <div className="flex flex-wrap justify-center gap-4">
            {sportsTypes.map((sport) => (
              <div
                key={sport.name}
                className={`flex items-center gap-2 px-4 py-2 rounded-full ${sport.color} font-medium`}
              >
                <span className="text-xl">{sport.icon}</span>
                <span>{sport.name}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Upcoming Events */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center mb-8">
            <div>
              <h2 className="text-3xl font-bold text-gray-900">Upcoming Sports Events</h2>
              <p className="text-gray-600 mt-2">Join tournaments and friendly matches</p>
            </div>
          </div>

          {events.length === 0 ? (
            <Card>
              <CardContent className="py-12 text-center">
                <Trophy className="h-16 w-16 text-gray-300 mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-gray-900 mb-2">No upcoming sports events</h3>
                <p className="text-gray-600 mb-4">Be the first to organize a sports event!</p>
                <Link href="/sports/propose">
                  <Button>Organize an Event</Button>
                </Link>
              </CardContent>
            </Card>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {events.map((event: any) => (
                <Card key={event.id} hover className="overflow-hidden">
                  <div className="h-48 bg-gradient-to-br from-secondary-400 to-secondary-600 flex items-center justify-center">
                    <Trophy className="h-20 w-20 text-white/30" />
                  </div>
                  <CardContent className="p-6">
                    <Badge variant="info" className="mb-3">Sports</Badge>
                    <h3 className="text-xl font-semibold text-gray-900 mb-3">{event.title}</h3>
                    <p className="text-gray-600 text-sm mb-4 line-clamp-2">{event.description}</p>
                    
                    <div className="space-y-2 text-sm text-gray-600 mb-4">
                      <div className="flex items-center">
                        <Calendar className="h-4 w-4 mr-2 text-secondary-600" />
                        {formatDate(event.date)}
                      </div>
                      <div className="flex items-center">
                        <MapPin className="h-4 w-4 mr-2 text-secondary-600" />
                        {event.location}
                      </div>
                      <div className="flex items-center">
                        <Users className="h-4 w-4 mr-2 text-secondary-600" />
                        {event._count.applications} / {event.capacity} participants
                      </div>
                    </div>

                    <div className="flex items-center justify-between pt-4 border-t">
                      <span className="text-sm text-gray-500">
                        By {event.coordinator.name}
                      </span>
                      <Link href={`/sports/${event.id}`}>
                        <Button size="sm" variant="secondary">View Details</Button>
                      </Link>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-gray-900 text-center mb-12">Why Participate?</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-secondary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Target className="h-8 w-8 text-secondary-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Stay Fit</h3>
              <p className="text-gray-600">Regular physical activity keeps you healthy and energized at work.</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-secondary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="h-8 w-8 text-secondary-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Team Building</h3>
              <p className="text-gray-600">Build stronger relationships with colleagues outside the office.</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-secondary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Medal className="h-8 w-8 text-secondary-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Compete & Win</h3>
              <p className="text-gray-600">Participate in tournaments and win exciting prizes.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
