import Link from 'next/link'
import { notFound } from 'next/navigation'
import Button from '@/components/ui/Button'
import Badge from '@/components/ui/Badge'
import { prisma } from '@/lib/prisma'
import { ArrowLeft, User, Mail, Building2, Calendar, CheckCircle, XCircle, Clock } from 'lucide-react'
import ParticipationToggle from './ParticipationToggle'
import { formatDate } from '@/lib/utils'
import ApplicationActions from './ApplicationActions'

export default async function EventDetailPage({ params }: { params: { id: string } }) {
  const event = await prisma.event.findUnique({
    where: { id: params.id },
    include: {
      applications: {
        include: {
          user: {
            select: {
              id: true,
              name: true,
              email: true,
              department: true,
            },
          },
        },
        orderBy: {
          createdAt: 'asc',
        },
      },
    },
  })

  if (!event) {
    notFound()
  }

  const participantCount = await prisma.eventParticipation.count({
    where: { eventId: params.id }
  })

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 p-8 animate-fade-in">
      <div className="mb-8">
        <Link 
          href="/dashboard/events"
          className="inline-flex items-center text-blue-600 hover:text-blue-700 mb-4 font-medium"
        >
          <ArrowLeft className="w-4 h-4 mr-1" />
          Back to Events
        </Link>
        <h1 className="text-4xl font-bold text-gray-900">{event.title}</h1>
        <p className="text-gray-600 mt-2 text-lg">Manage participation window and view participants</p>
      </div>

      {/* Event Details Card */}
      <div className="backdrop-blur-xl bg-white/70 rounded-2xl shadow-xl border border-white/20 p-6 mb-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">Event Details</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {event.date && (
            <div className="flex items-center gap-2">
              <span className="font-semibold text-gray-700 text-sm">Date:</span>
              <span className="text-gray-900">{new Date(event.date).toLocaleDateString()}</span>
            </div>
          )}
          {event.location && (
            <div className="flex items-center gap-2">
              <span className="font-semibold text-gray-700 text-sm">Location:</span>
              <span className="text-gray-900">{event.location}</span>
            </div>
          )}
          {event.type && (
            <div className="flex items-center gap-2">
              <span className="font-semibold text-gray-700 text-sm">Type:</span>
              <span className="text-gray-900">{event.type}</span>
            </div>
          )}
          <div className="flex items-center gap-2">
            <span className="font-semibold text-gray-700 text-sm">Status:</span>
            <span className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-sm font-medium">{event.status}</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="font-semibold text-gray-700 text-sm">Participants:</span>
            <span className="text-gray-900 font-semibold">{participantCount} / {event.maxParticipants || 14}</span>
          </div>
        </div>
      </div>

      {/* Participation Window Toggle */}
      {event.type === 'HIKING' && event.status === 'APPROVED' && (
        <>
          <ParticipationToggle 
            eventId={params.id}
            participationEnabled={event.participationEnabled || false}
            participationStartTime={event.participationStartTime}
            participationEndTime={event.participationEndTime}
            finalListPublished={event.finalListPublished || false}
          />

          {/* View Participants Link */}
          {event.participationEnabled && (
            <div className="mt-8">
              <Link href={`/dashboard/events/${params.id}/participants`}>
                <Button className="w-full md:w-auto bg-gradient-to-r from-indigo-600 to-blue-600 hover:from-indigo-700 hover:to-blue-700 rounded-xl shadow-lg shadow-indigo-500/30 px-8 py-4 text-lg font-semibold">
                  👥 View & Select Participants ({participantCount})
                </Button>
              </Link>
            </div>
          )}
        </>
      )}

      {/* Applications/Registrations Section */}
      <div className="backdrop-blur-xl bg-white/70 rounded-2xl shadow-xl border border-white/20 p-6 mt-8">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-gray-900">
            Event Registrations ({event.applications.length})
          </h2>
          <div className="flex gap-2">
            <Badge variant="success">
              {event.applications.filter(a => a.status === 'APPROVED').length} Approved
            </Badge>
            <Badge variant="warning">
              {event.applications.filter(a => a.status === 'PENDING').length} Pending
            </Badge>
            <Badge variant="danger">
              {event.applications.filter(a => a.status === 'REJECTED').length} Rejected
            </Badge>
          </div>
        </div>

        {event.applications.length === 0 ? (
          <div className="text-center py-12">
            <User className="h-16 w-16 text-gray-300 mx-auto mb-4" />
            <p className="text-gray-600 text-lg">No registrations yet</p>
            <p className="text-gray-500 text-sm mt-2">Applications will appear here when users register for this event</p>
          </div>
        ) : (
          <div className="space-y-4">
            {event.applications.map((application) => (
              <div
                key={application.id}
                className="bg-white rounded-xl border border-gray-200 p-4 hover:shadow-md transition-all"
              >
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-3">
                      <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-full flex items-center justify-center text-white font-semibold">
                        {application.user.name.charAt(0).toUpperCase()}
                      </div>
                      <div>
                        <h3 className="font-semibold text-gray-900 flex items-center gap-2">
                          {application.user.name}
                          <Badge 
                            variant={
                              application.status === 'APPROVED' ? 'success' :
                              application.status === 'PENDING' ? 'warning' : 'danger'
                            }
                            className="text-xs"
                          >
                            {application.status}
                          </Badge>
                        </h3>
                        <div className="flex items-center gap-4 text-sm text-gray-600 mt-1">
                          <span className="flex items-center gap-1">
                            <Mail className="h-3 w-3" />
                            {application.user.email}
                          </span>
                          {application.user.department && (
                            <span className="flex items-center gap-1">
                              <Building2 className="h-3 w-3" />
                              {application.user.department}
                            </span>
                          )}
                        </div>
                      </div>
                    </div>

                    {application.message && (
                      <div className="bg-gray-50 rounded-lg p-3 mb-3">
                        <p className="text-sm text-gray-700">{application.message}</p>
                      </div>
                    )}

                    <div className="flex items-center gap-2 text-xs text-gray-500">
                      <Calendar className="h-3 w-3" />
                      Applied on {formatDate(application.createdAt)}
                    </div>
                  </div>

                  {application.status === 'PENDING' && (
                    <ApplicationActions 
                      eventId={params.id}
                      applicationId={application.id}
                    />
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
