import { notFound } from 'next/navigation'
import Link from 'next/link'
import { Mountain, MapPin, Calendar, Users, TrendingUp, ArrowLeft, Clock, User } from 'lucide-react'
import Button from '@/components/ui/Button'
import { Card, CardContent } from '@/components/ui/Card'
import Badge from '@/components/ui/Badge'
import { prisma } from '@/lib/prisma'
import { formatDate, formatDateTime } from '@/lib/utils'
import { getSession } from '@/lib/auth'
import ImInButton from './ImInButton'

interface Props {
  params: Promise<{ id: string }>
}

async function getEvent(id: string) {
  const event = await prisma.event.findUnique({
    where: { id },
    include: {
      coordinator: {
        select: { name: true, email: true },
      },
      participations: {
        select: {
          id: true,
          userId: true,
        },
      },
      _count: {
        select: { participations: true },
      },
    },
  })
  return event
}

export default async function HikeDetailPage({ params }: Props) {
  const { id } = await params
  const event = await getEvent(id)
  const session = await getSession()

  if (!event || event.type !== 'HIKING') {
    notFound()
  }

  // Check if current user has participated
  const hasParticipated = session 
    ? event.participations.some(p => p.userId === session.userId)
    : false

  const getDifficultyColor = (difficulty: string | null) => {
    switch (difficulty) {
      case 'EASY':
        return 'success'
      case 'MODERATE':
        return 'warning'
      case 'DIFFICULT':
        return 'danger'
      default:
        return 'default'
    }
  }

  const spotsLeft = (event.maxParticipants || 14) - event._count.participations

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-primary-600 to-primary-800 text-white py-8 sm:py-12 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link href="/hiking" className="inline-flex items-center text-white/80 hover:text-white mb-4 sm:mb-6 text-sm sm:text-base">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Hiking Events
          </Link>
          
          <div className="flex flex-col gap-4">
            <div>
              <div className="flex flex-wrap items-center gap-2 sm:gap-3 mb-3 sm:mb-4">
                <Badge variant={getDifficultyColor(event.difficulty) as 'success' | 'warning' | 'danger' | 'default'}>
                  {event.difficulty || 'N/A'}
                </Badge>
                <Badge variant="success" className="bg-white/20 text-white">
                  {event.status}
                </Badge>
              </div>
              <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold mb-2">{event.title}</h1>
              <p className="text-white/80 text-sm sm:text-base">Organized by {event.coordinator.name}</p>
            </div>
            <div className="mt-2">
              <ImInButton 
                eventId={event.id} 
                hasParticipated={hasParticipated}
                isActive={event.participationEnabled || false}
              />
            </div>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 lg:py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-4 sm:space-y-6">
            <Card>
              <CardContent className="p-4 sm:p-6">
                <h2 className="text-lg sm:text-xl font-semibold text-gray-900 mb-3 sm:mb-4">About This Hike</h2>
                <p className="text-gray-600 whitespace-pre-wrap text-sm sm:text-base">{event.description}</p>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-4 sm:space-y-6">
            <Card>
              <CardContent className="p-4 sm:p-6 space-y-3 sm:space-y-4">
                <h2 className="text-base sm:text-lg font-semibold text-gray-900">Event Details</h2>
                
                <div className="flex items-start gap-2 sm:gap-3">
                  <Calendar className="h-4 w-4 sm:h-5 sm:w-5 text-primary-600 mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="font-medium text-gray-900 text-sm sm:text-base">Date & Time</p>
                    <p className="text-gray-600 text-sm">{formatDateTime(event.date)}</p>
                  </div>
                </div>

                <div className="flex items-start gap-2 sm:gap-3">
                  <MapPin className="h-4 w-4 sm:h-5 sm:w-5 text-primary-600 mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="font-medium text-gray-900 text-sm sm:text-base">Location</p>
                    <p className="text-gray-600 text-sm">{event.location}</p>
                  </div>
                </div>

                <div className="flex items-start gap-2 sm:gap-3">
                  <Users className="h-4 w-4 sm:h-5 sm:w-5 text-primary-600 mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="font-medium text-gray-900 text-sm sm:text-base">Participants</p>
                    <p className="text-gray-600 text-sm">
                      {event._count.participations} / {event.maxParticipants || 14} spots filled
                    </p>
                    {spotsLeft > 0 ? (
                      <p className="text-primary-600 text-xs sm:text-sm">{spotsLeft} spots remaining</p>
                    ) : (
                      <p className="text-red-600 text-xs sm:text-sm">Fully booked</p>
                    )}
                  </div>
                </div>

                {event.distance && (
                  <div className="flex items-start gap-2 sm:gap-3">
                    <TrendingUp className="h-4 w-4 sm:h-5 sm:w-5 text-primary-600 mt-0.5 flex-shrink-0" />
                    <div>
                      <p className="font-medium text-gray-900 text-sm sm:text-base">Trail Info</p>
                      <p className="text-gray-600 text-sm">{event.distance}</p>
                      {event.elevation && (
                        <p className="text-gray-600 text-sm">Elevation: {event.elevation}</p>
                      )}
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-4 sm:p-6">
                <h2 className="text-base sm:text-lg font-semibold text-gray-900 mb-3 sm:mb-4">Coordinator</h2>
                <div className="flex items-center gap-2 sm:gap-3">
                  <div className="w-10 h-10 sm:w-12 sm:h-12 bg-primary-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <User className="h-5 w-5 sm:h-6 sm:w-6 text-primary-600" />
                  </div>
                  <div className="min-w-0">
                    <p className="font-medium text-gray-900 text-sm sm:text-base truncate">{event.coordinator.name}</p>
                    <p className="text-gray-600 text-xs sm:text-sm truncate">{event.coordinator.email}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
