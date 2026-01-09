import { notFound } from 'next/navigation'
import Link from 'next/link'
import { Calendar, MapPin, Users, ArrowLeft, Clock, CheckCircle } from 'lucide-react'
import { prisma } from '@/lib/prisma'
import { getSession } from '@/lib/auth'
import { formatDate } from '@/lib/utils'
import Button from '@/components/ui/Button'
import Badge from '@/components/ui/Badge'
import { Card, CardContent } from '@/components/ui/Card'
import Image from 'next/image'
import ParticipateButton from './ParticipateButton'

async function getEvent(id: string) {
  const event = await prisma.event.findUnique({
    where: { id },
    include: {
      coordinator: {
        select: { name: true, email: true },
      },
      _count: {
        select: { 
          applications: true,
          participations: true,
        },
      },
    },
  })
  return event
}

export default async function EventDetailPage({ params }: { params: { id: string } }) {
  const event = await getEvent(params.id)
  const session = await getSession()

  if (!event) {
    notFound()
  }

  // Check if user has already applied
  let userApplication: Awaited<ReturnType<typeof prisma.eventApplication.findUnique>> = null
  if (session) {
    userApplication = await prisma.eventApplication.findUnique({
      where: {
        eventId_userId: {
          eventId: event.id,
          userId: session.userId,
        },
      },
    })
  }

  const isPast = new Date(event.date) < new Date()
  const statusColor = {
    PENDING: 'bg-yellow-100 text-yellow-800',
    APPROVED: 'bg-green-100 text-green-800',
    REJECTED: 'bg-red-100 text-red-800',
  }[event.status]

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8 animate-fade-in">
      <div className="max-w-4xl mx-auto">
        {/* Back Button */}
        <Link
          href="/events"
          className="inline-flex items-center text-sm text-gray-600 hover:text-gray-900 mb-6"
        >
          <ArrowLeft className="h-4 w-4 mr-1" />
          Back to Events
        </Link>

        {/* Event Header */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden mb-6">
          {event.image && (
            <div className="relative h-64 w-full">
              <Image
                src={event.image}
                alt={event.title}
                fill
                className="object-cover"
              />
            </div>
          )}
          
          <div className="p-6">
            <div className="flex items-start justify-between mb-4">
              <div className="flex-1">
                <Badge className={statusColor}>
                  {event.status}
                </Badge>
                {isPast && (
                  <Badge className="ml-2 bg-gray-100 text-gray-800">
                    Past Event
                  </Badge>
                )}
              </div>
            </div>

            <h1 className="text-3xl font-bold text-gray-900 mb-4">
              {event.title}
            </h1>

            <div className="grid sm:grid-cols-2 gap-4 mb-6">
              <div className="flex items-center text-gray-600">
                <Calendar className="h-5 w-5 mr-2 text-blue-600" />
                <div>
                  <div className="text-sm font-medium">Start Date</div>
                  <div className="text-sm">{formatDate(event.date)}</div>
                </div>
              </div>

              {event.endDate && (
                <div className="flex items-center text-gray-600">
                  <Clock className="h-5 w-5 mr-2 text-blue-600" />
                  <div>
                    <div className="text-sm font-medium">End Date</div>
                    <div className="text-sm">{formatDate(event.endDate)}</div>
                  </div>
                </div>
              )}

              <div className="flex items-center text-gray-600">
                <MapPin className="h-5 w-5 mr-2 text-blue-600" />
                <div>
                  <div className="text-sm font-medium">Location</div>
                  <div className="text-sm">{event.location}</div>
                </div>
              </div>

              <div className="flex items-center text-gray-600">
                <Users className="h-5 w-5 mr-2 text-blue-600" />
                <div>
                  <div className="text-sm font-medium">Capacity</div>
                  <div className="text-sm">
                    {event._count.applications} / {event.capacity} registered
                  </div>
                </div>
              </div>
            </div>

            {/* Participate Button */}
            {session && event.status === 'APPROVED' && !isPast && (
              <div className="mb-6">
                {userApplication ? (
                  <div className="flex items-center gap-2 p-4 bg-green-50 border border-green-200 rounded-lg">
                    <CheckCircle className="h-5 w-5 text-green-600" />
                    <div>
                      <p className="font-medium text-green-900">You're registered!</p>
                      <p className="text-sm text-green-700">
                        Application status: <span className="font-semibold">{userApplication.status}</span>
                      </p>
                    </div>
                  </div>
                ) : event._count.applications < event.capacity ? (
                  <ParticipateButton eventId={event.id} />
                ) : (
                  <div className="p-4 bg-red-50 border border-red-200 rounded-lg text-red-700">
                    Event is full. Registration closed.
                  </div>
                )}
              </div>
            )}

            {!session && event.status === 'APPROVED' && !isPast && (
              <div className="mb-6 p-4 bg-blue-50 border border-blue-200 rounded-lg">
                <p className="text-blue-900 font-medium mb-2">Want to join this event?</p>
                <Link href="/login">
                  <Button>Login to Register</Button>
                </Link>
              </div>
            )}
          </div>
        </div>

        {/* Event Details */}
        <Card>
          <CardContent className="p-6">
            <h2 className="text-xl font-bold text-gray-900 mb-4">About This Event</h2>
            <div className="prose max-w-none text-gray-600 whitespace-pre-wrap">
              {event.description}
            </div>

            <div className="mt-6 pt-6 border-t">
              <h3 className="text-sm font-medium text-gray-900 mb-2">Event Coordinator</h3>
              <p className="text-gray-600">{event.coordinator.name}</p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
