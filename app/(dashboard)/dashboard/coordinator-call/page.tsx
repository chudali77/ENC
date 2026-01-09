import { Card, CardContent, CardHeader } from '@/components/ui/Card'
import CoordinatorCallManager from './CoordinatorCallManager'
import { prisma } from '@/lib/prisma'

async function getCoordinatorCall() {
  let call = await prisma.coordinatorCall.findFirst({
    orderBy: { createdAt: 'desc' },
  })

  if (!call) {
    call = await prisma.coordinatorCall.create({
      data: { isOpen: false },
    })
  }

  return call
}

async function getPendingApplications() {
  const applications = await prisma.event.findMany({
    where: {
      type: 'HIKING',
      status: 'PENDING',
    },
    include: {
      coordinator: {
        select: { name: true, email: true },
      },
    },
    orderBy: { createdAt: 'desc' },
  })

  return applications
}

export default async function CoordinatorCallPage() {
  const call = await getCoordinatorCall()
  const applications = await getPendingApplications()

  return (
    <div className="animate-fade-in">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Coordinator Call Management</h1>
        <p className="text-gray-600 mt-2">
          Manage hiking coordinator applications and review submissions
        </p>
      </div>

      <div className="grid gap-6">
        <Card>
          <CardHeader>
            <h2 className="text-xl font-semibold text-gray-900">
              Coordinator Application Status
            </h2>
            <p className="text-gray-600 text-sm">
              Enable or disable coordinator applications for hiking events
            </p>
          </CardHeader>
          <CardContent>
            <CoordinatorCallManager initialCall={JSON.parse(JSON.stringify(call))} />
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <h2 className="text-xl font-semibold text-gray-900">
              Pending Applications ({applications.length})
            </h2>
            <p className="text-gray-600 text-sm">
              Review and approve coordinator applications
            </p>
          </CardHeader>
          <CardContent>
            {applications.length > 0 ? (
              <div className="space-y-4">
                {applications.map((app) => (
                  <div
                    key={app.id}
                    className="border rounded-lg p-4 hover:bg-gray-50 transition-colors"
                  >
                    <div className="flex justify-between items-start">
                      <div>
                        <h3 className="font-semibold text-gray-900">{app.title}</h3>
                        <p className="text-sm text-gray-600 mt-1">{app.description}</p>
                        <div className="mt-2 space-y-1">
                          <p className="text-sm text-gray-500">
                            <span className="font-medium">Coordinator:</span> {app.coordinator.name}
                          </p>
                          <p className="text-sm text-gray-500">
                            <span className="font-medium">Location:</span> {app.location}
                          </p>
                          <p className="text-sm text-gray-500">
                            <span className="font-medium">Type:</span> {app.hikeType}
                          </p>
                          <p className="text-sm text-gray-500">
                            <span className="font-medium">Difficulty:</span> {app.difficulty}
                          </p>
                        </div>
                      </div>
                      <a
                        href={`/dashboard/events`}
                        className="px-4 py-2 text-sm font-medium text-white bg-primary-600 rounded-md hover:bg-primary-700"
                      >
                        Review
                      </a>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-gray-500 text-center py-8">No pending applications</p>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
