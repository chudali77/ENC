import Link from 'next/link'
import Button from '@/components/ui/Button'
import { Mountain, Calendar, MapPin, Users } from 'lucide-react'
import { prisma } from '@/lib/prisma'

export default async function HikingPage() {
  // Fetch active coordinator call status
  const coordinatorCall = await prisma.coordinatorCall.findFirst({
    orderBy: { createdAt: 'desc' }
  })

  // Check if call is truly open based on dates
  const now = new Date()
  const isCallOpen = coordinatorCall?.isOpen && 
    (!coordinatorCall.openDate || coordinatorCall.openDate <= now) && 
    (!coordinatorCall.closeDate || coordinatorCall.closeDate >= now)

  // Fetch approved hiking events
  const hikingEvents = await prisma.event.findMany({
    where: {
      type: 'HIKING',
      status: 'APPROVED'
    },
    orderBy: { date: 'desc' },
    include: {
      _count: {
        select: { participations: true }
      }
    }
  })

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-blue-600 to-blue-800 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 lg:py-16">
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3 sm:gap-4 mb-4">
            <Mountain className="w-10 h-10 sm:w-12 sm:h-12" />
            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold">Hiking Events</h1>
          </div>
          <p className="text-base sm:text-lg lg:text-xl text-blue-100 max-w-2xl">
            Join your colleagues for exciting hiking adventures. Apply to coordinate events or participate in upcoming hikes.
          </p>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 lg:py-12">
        {/* Coordinator Call to Action */}
        {isCallOpen && (
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 sm:p-6 mb-6 sm:mb-8">
            <div className="flex flex-col sm:flex-row items-start gap-4">
              <div className="flex-1">
                <h2 className="text-xl sm:text-2xl font-bold text-gray-900 mb-2">
                  Become a Hiking Coordinator! 🏔️
                </h2>
                <p className="text-gray-700 mb-4 text-sm sm:text-base">
                  {coordinatorCall?.description || 'We are looking for enthusiastic employees to coordinate upcoming hiking events. Apply now to share your favorite destinations!'}
                </p>
                <div className="flex items-center gap-4 text-sm text-gray-600 mb-4 sm:mb-0">
                  <div className="flex items-center gap-1">
                    <Calendar className="w-4 h-4" />
                    <span>Open until: {coordinatorCall?.closeDate ? new Date(coordinatorCall.closeDate).toLocaleDateString() : 'TBD'}</span>
                  </div>
                </div>
              </div>
              <Link href="/hiking/apply" className="w-full sm:w-auto">
                <Button size="lg" className="whitespace-nowrap w-full sm:w-auto">
                  Apply as Coordinator
                </Button>
              </Link>
            </div>
          </div>
        )}

        {/* Upcoming Hiking Events */}
        <div className="mb-6 sm:mb-8">
          <h2 className="text-xl sm:text-2xl font-bold text-gray-900 mb-4 sm:mb-6">Upcoming Hiking Events</h2>
          
          {hikingEvents.length === 0 ? (
            <div className="bg-white rounded-lg shadow-sm p-8 sm:p-12 text-center">
              <Mountain className="w-12 h-12 sm:w-16 sm:h-16 text-gray-400 mx-auto mb-4" />
              <p className="text-gray-600 text-base sm:text-lg">No hiking events scheduled yet.</p>
              {isCallOpen && (
                <p className="text-gray-500 mt-2 text-sm sm:text-base">Be the first to propose a hiking destination!</p>
              )}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {hikingEvents.map((event) => (
                <Link
                  key={event.id}
                  href={`/hiking/${event.id}`}
                  className="bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow overflow-hidden"
                >
                  <div className="p-6">
                    <div className="flex items-start justify-between mb-3">
                      <h3 className="text-xl font-semibold text-gray-900 flex-1">
                        {event.title}
                      </h3>
                      <Mountain className="w-6 h-6 text-blue-600 flex-shrink-0" />
                    </div>

                    {event.description && (
                      <p className="text-gray-600 mb-4 line-clamp-2">
                        {event.description}
                      </p>
                    )}

                    <div className="space-y-2 text-sm text-gray-600">
                      {event.date && (
                        <div className="flex items-center gap-2">
                          <Calendar className="w-4 h-4" />
                          <span>{new Date(event.date).toLocaleDateString()}</span>
                        </div>
                      )}

                      {event.location && (
                        <div className="flex items-center gap-2">
                          <MapPin className="w-4 h-4" />
                          <span>{event.location}</span>
                        </div>
                      )}

                      {event.hikeType && (
                        <div className="inline-block px-2 py-1 bg-blue-100 text-blue-800 rounded text-xs font-medium">
                          {event.hikeType}
                        </div>
                      )}

                      {event.participationEnabled && (
                        <div className="flex items-center gap-2 text-blue-600 font-medium mt-3">
                          <Users className="w-4 h-4" />
                          <span>
                            {event._count.participations}/{event.maxParticipants || 14} Interested
                          </span>
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="bg-gray-50 px-6 py-3 border-t border-gray-100">
                    <span className="text-blue-600 font-medium text-sm">View Details →</span>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
