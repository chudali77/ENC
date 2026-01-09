import Link from 'next/link'
import { notFound } from 'next/navigation'
import Button from '@/components/ui/Button'
import { prisma } from '@/lib/prisma'
import { ArrowLeft } from 'lucide-react'
import ParticipationToggle from './ParticipationToggle'

export default async function EventDetailPage({ params }: { params: { id: string } }) {
  const event = await prisma.event.findUnique({
    where: { id: params.id }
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
    </div>
  )
}
