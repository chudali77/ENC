'use client'

import { useState } from 'react'
import { MapPin, Calendar, TrendingUp, CheckCircle, XCircle, Eye, ChevronDown, ChevronUp } from 'lucide-react'
import Button from '@/components/ui/Button'
import { useRouter } from 'next/navigation'

interface Application {
  id: string
  title: string
  description: string
  location: string | null
  hikeType: string | null
  difficulty: string | null
  duration: string | null
  geoLocation: string | null
  latitude: number | null
  longitude: number | null
  importantItems: string | null
  vanRoute: string | null
  tentativeDates: string | null
  coordinator: {
    name: string
    email: string
  }
  createdAt: string
}

export default function PendingApplications({ applications }: { applications: Application[] }) {
  const router = useRouter()
  const [expandedId, setExpandedId] = useState<string | null>(null)
  const [selectedDate, setSelectedDate] = useState<{ [key: string]: string }>({})
  const [isProcessing, setIsProcessing] = useState<string | null>(null)

  // Return null if no applications - after all hooks
  if (applications.length === 0) {
    return null
  }

  const handleApprove = async (eventId: string) => {
    const date = selectedDate[eventId]
    if (!date) {
      alert('Please select a date for this event')
      return
    }

    setIsProcessing(eventId)
    try {
      const response = await fetch(`/api/events/${eventId}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: 'APPROVED', date })
      })

      if (!response.ok) {
        throw new Error('Failed to approve event')
      }

      router.refresh()
    } catch (error) {
      alert('Failed to approve event')
    } finally {
      setIsProcessing(null)
    }
  }

  const handleReject = async (eventId: string) => {
    if (!confirm('Are you sure you want to reject this application?')) {
      return
    }

    setIsProcessing(eventId)
    try {
      const response = await fetch(`/api/events/${eventId}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: 'REJECTED' })
      })

      if (!response.ok) {
        throw new Error('Failed to reject event')
      }

      router.refresh()
    } catch (error) {
      alert('Failed to reject event')
    } finally {
      setIsProcessing(null)
    }
  }

  return (
    <div className="mb-6">
      <div className="backdrop-blur-xl bg-white/70 rounded-xl shadow-lg border border-white/20 overflow-hidden">
        <div className="bg-gradient-to-r from-orange-500 to-red-500 p-4">
          <h2 className="text-xl font-bold text-white">
            📋 Pending Applications ({applications.length})
          </h2>
          <p className="text-orange-100 text-sm">Review and approve coordinator applications</p>
        </div>

        <div className="p-4 space-y-3">
          {applications.map((app) => (
            <div
              key={app.id}
              className="border-2 border-gray-200 rounded-xl overflow-hidden hover:border-blue-300 transition-all duration-300 bg-white shadow-sm hover:shadow-md"
            >
              {/* Header */}
              <div className="p-5 bg-gradient-to-r from-gray-50 to-blue-50">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-gray-900 mb-2">{app.title}</h3>
                    <div className="flex items-center gap-4 text-sm text-gray-600">
                      <span className="flex items-center gap-1">
                        <MapPin className="w-4 h-4" />
                        {app.location || app.geoLocation || 'Location not specified'}
                      </span>
                      {app.hikeType && (
                        <span className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full font-medium">
                          {app.hikeType}
                        </span>
                      )}
                      {app.difficulty && (
                        <span className={`px-3 py-1 rounded-full font-medium ${
                          app.difficulty === 'EASY' ? 'bg-green-100 text-green-700' :
                          app.difficulty === 'MODERATE' ? 'bg-yellow-100 text-yellow-700' :
                          'bg-red-100 text-red-700'
                        }`}>
                          {app.difficulty}
                        </span>
                      )}
                    </div>
                  </div>
                  <button
                    onClick={() => setExpandedId(expandedId === app.id ? null : app.id)}
                    className="p-2 hover:bg-white rounded-lg transition-colors"
                  >
                    {expandedId === app.id ? (
                      <ChevronUp className="w-5 h-5 text-gray-600" />
                    ) : (
                      <ChevronDown className="w-5 h-5 text-gray-600" />
                    )}
                  </button>
                </div>

                <div className="flex items-center gap-3 text-sm text-gray-600 bg-white/60 rounded-lg p-3">
                  <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center text-blue-600 font-semibold">
                    {app.coordinator.name.charAt(0).toUpperCase()}
                  </div>
                  <div>
                    <div className="font-medium text-gray-900">{app.coordinator.name}</div>
                    <div className="text-xs text-gray-500">{app.coordinator.email}</div>
                  </div>
                </div>
              </div>

              {/* Expanded Details */}
              {expandedId === app.id && (
                <div className="p-5 border-t border-gray-200 space-y-4 bg-gray-50/50">
                  {app.description && (
                    <div>
                      <h4 className="font-semibold text-gray-900 mb-2">Description</h4>
                      <p className="text-gray-700">{app.description}</p>
                    </div>
                  )}

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {app.duration && (
                      <div>
                        <h4 className="font-semibold text-gray-900 mb-1">Duration</h4>
                        <p className="text-gray-700">{app.duration}</p>
                      </div>
                    )}
                    {app.tentativeDates && (
                      <div>
                        <h4 className="font-semibold text-gray-900 mb-1">Suggested Dates</h4>
                        <p className="text-gray-700">{app.tentativeDates}</p>
                      </div>
                    )}
                  </div>

                  {app.importantItems && (
                    <div>
                      <h4 className="font-semibold text-gray-900 mb-2">Important Items</h4>
                      <p className="text-gray-700 whitespace-pre-line">{app.importantItems}</p>
                    </div>
                  )}

                  {app.vanRoute && (
                    <div>
                      <h4 className="font-semibold text-gray-900 mb-2">Van Route</h4>
                      <p className="text-gray-700 whitespace-pre-line">{app.vanRoute}</p>
                    </div>
                  )}
                </div>
              )}

              {/* Actions */}
              <div className="p-5 bg-white border-t border-gray-200">
                <div className="flex items-center gap-4">
                  <div className="flex-1">
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Assign Event Date *
                    </label>
                    <input
                      type="date"
                      value={selectedDate[app.id] || ''}
                      onChange={(e) => setSelectedDate({ ...selectedDate, [app.id]: e.target.value })}
                      min={new Date().toISOString().split('T')[0]}
                      className="w-full px-4 py-2 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>
                  <div className="flex gap-2 pt-6">
                    <Button
                      onClick={() => handleApprove(app.id)}
                      disabled={isProcessing === app.id || !selectedDate[app.id]}
                      className="bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 px-6 rounded-xl shadow-lg shadow-green-500/30"
                    >
                      <CheckCircle className="w-5 h-5" />
                      Approve
                    </Button>
                    <Button
                      onClick={() => handleReject(app.id)}
                      disabled={isProcessing === app.id}
                      className="bg-gradient-to-r from-red-500 to-red-600 hover:from-red-600 hover:to-red-700 px-6 rounded-xl shadow-lg shadow-red-500/30"
                    >
                      <XCircle className="w-5 h-5" />
                      Reject
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          ))}

          {applications.length === 0 && (
            <div className="text-center py-12">
              <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <CheckCircle className="w-8 h-8 text-gray-400" />
              </div>
              <p className="text-gray-600 font-medium">No pending applications</p>
              <p className="text-gray-500 text-sm mt-1">All applications have been reviewed</p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
