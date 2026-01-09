import Link from 'next/link'
import { notFound } from 'next/navigation'
import Button from '@/components/ui/Button'
import { prisma } from '@/lib/prisma'
import { ArrowLeft, Users } from 'lucide-react'
import ParticipantSelector from './ParticipantSelector'

export default async function ParticipantsPage({ params }: { params: { id: string } }) {
  const event = await prisma.event.findUnique({
    where: { id: params.id },
    include: {
      participations: {
        include: {
          user: {
            select: { id: true, name: true, email: true }
          }
        },
        orderBy: { clickedAt: 'asc' }
      }
    }
  })

  if (!event) {
    notFound()
  }

  return (
    <div className="animate-fade-in">
      <div className="mb-8">
        <Link 
          href="/dashboard/events"
          className="inline-flex items-center text-primary-600 hover:text-primary-700 mb-4"
        >
          <ArrowLeft className="w-4 h-4 mr-1" />
          Back to Events
        </Link>
        <h1 className="text-3xl font-bold text-gray-900">{event.title} - Participants</h1>
        <p className="text-gray-600 mt-2">
          Select up to {event.maxParticipants} participants based on who clicked "I'm In" first
        </p>
      </div>

      <ParticipantSelector 
        eventId={params.id}
        participants={event.participations}
        maxParticipants={event.maxParticipants || 14}
        finalListPublished={event.finalListPublished || false}
      />
    </div>
  )
}
