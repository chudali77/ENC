import { Card, CardContent, CardHeader } from '@/components/ui/Card'
import { prisma } from '@/lib/prisma'
import CoordinatorCallSection from './CoordinatorCallSection'
import PendingApplications from './PendingApplications'
import ApprovedHikingEvents from './ApprovedHikingEvents'

async function getHikingData() {
  const [coordinatorCall, pendingApplications, approvedEvents] = await Promise.all([
    prisma.coordinatorCall.findFirst({
      orderBy: { createdAt: 'desc' },
    }),
    prisma.event.findMany({
      where: {
        type: 'HIKING',
        status: 'PENDING'
      },
      include: {
        coordinator: {
          select: { name: true, email: true }
        }
      },
      orderBy: { createdAt: 'desc' }
    }),
    prisma.event.findMany({
      where: {
        type: 'HIKING',
        status: 'APPROVED'
      },
      include: {
        coordinator: {
          select: { name: true, email: true }
        },
        _count: {
          select: { participations: true }
        }
      },
      orderBy: { date: 'desc' }
    })
  ])

  return {
    coordinatorCall,
    pendingApplications,
    approvedEvents
  }
}

export default async function HikingManagementPage() {
  const { coordinatorCall, pendingApplications, approvedEvents } = await getHikingData()

  // Serialize dates for client components
  const serializedCoordinatorCall = coordinatorCall ? {
    id: coordinatorCall.id,
    isOpen: coordinatorCall.isOpen,
    openDate: coordinatorCall.openDate?.toISOString() || null,
    closeDate: coordinatorCall.closeDate?.toISOString() || null,
    description: coordinatorCall.description,
    createdAt: coordinatorCall.createdAt.toISOString(),
    updatedAt: coordinatorCall.updatedAt.toISOString(),
  } : null

  const serializedPendingApplications = pendingApplications.map(app => ({
    id: app.id,
    title: app.title,
    description: app.description,
    location: app.location,
    hikeType: app.hikeType,
    difficulty: app.difficulty,
    duration: app.duration,
    geoLocation: app.geoLocation,
    latitude: app.latitude,
    longitude: app.longitude,
    importantItems: app.importantItems,
    vanRoute: app.vanRoute,
    tentativeDates: app.tentativeDates,
    coordinator: app.coordinator,
    createdAt: app.createdAt.toISOString(),
  }))

  const serializedApprovedEvents = approvedEvents.map(event => ({
    id: event.id,
    title: event.title,
    description: event.description,
    location: event.location,
    date: event.date?.toISOString() || null,
    hikeType: event.hikeType,
    difficulty: event.difficulty,
    duration: event.duration,
    participationEnabled: event.participationEnabled,
    finalListPublished: event.finalListPublished,
    maxParticipants: event.maxParticipants,
    coordinator: event.coordinator,
    _count: event._count,
  }))

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 animate-fade-in">
      {/* Header with Gradient */}
      <div className="mb-4 sm:mb-6 relative">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-600/10 to-indigo-600/10 rounded-2xl blur-3xl"></div>
        <div className="relative">
          <h1 className="text-2xl sm:text-3xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent mb-1">
            🏔️ Hiking Management
          </h1>
          <p className="text-gray-600 text-sm sm:text-base">Manage coordinator applications, events, and participants</p>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4 mb-4 sm:mb-6">
        <div className="group relative overflow-hidden rounded-xl bg-gradient-to-br from-blue-500 to-blue-600 p-3 sm:p-4 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-0.5">
          <div className="absolute inset-0 bg-white/10 transform -skew-y-6 group-hover:skew-y-6 transition-transform duration-500"></div>
          <div className="relative">
            <div className="text-white/80 text-xs font-medium mb-1">Pending Applications</div>
            <div className="text-2xl sm:text-3xl font-bold text-white">{pendingApplications.length}</div>
          </div>
        </div>

        <div className="group relative overflow-hidden rounded-xl bg-gradient-to-br from-green-500 to-emerald-600 p-3 sm:p-4 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-0.5">
          <div className="absolute inset-0 bg-white/10 transform -skew-y-6 group-hover:skew-y-6 transition-transform duration-500"></div>
          <div className="relative">
            <div className="text-white/80 text-xs font-medium mb-1">Approved Events</div>
            <div className="text-2xl sm:text-3xl font-bold text-white">{approvedEvents.length}</div>
          </div>
        </div>

        <div className="group relative overflow-hidden rounded-xl bg-gradient-to-br from-indigo-500 to-indigo-600 p-3 sm:p-4 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-0.5">
          <div className="absolute inset-0 bg-white/10 transform -skew-y-6 group-hover:skew-y-6 transition-transform duration-500"></div>
          <div className="relative">
            <div className="text-white/80 text-xs font-medium mb-1">Total Participants</div>
            <div className="text-2xl sm:text-3xl font-bold text-white">
              {approvedEvents.reduce((sum, event) => sum + event._count.participations, 0)}
            </div>
          </div>
        </div>
      </div>

      {/* Coordinator Call Management */}
      <CoordinatorCallSection initialCall={serializedCoordinatorCall} />

      {/* Pending Applications */}
      <PendingApplications applications={serializedPendingApplications} />

      {/* Approved Events */}
      <ApprovedHikingEvents events={serializedApprovedEvents} />
    </div>
  )
}
