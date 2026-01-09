'use client'

import { useState } from 'react'
import Button from '@/components/ui/Button'
import { X } from 'lucide-react'

interface ApproveEventModalProps {
  event: any
  isOpen: boolean
  onClose: () => void
  onApprove: (eventId: string, date: string) => void
}

export default function ApproveEventModal({ event, isOpen, onClose, onApprove }: ApproveEventModalProps) {
  const [selectedDate, setSelectedDate] = useState('')

  if (!isOpen || !event) return null

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (selectedDate) {
      onApprove(event.id, selectedDate)
      setSelectedDate('')
      onClose()
    }
  }

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        <div className="sticky top-0 bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between">
          <h2 className="text-xl font-bold text-gray-900">Approve Hiking Event</h2>
          <button
            onClick={onClose}
            className="p-1 hover:bg-gray-100 rounded-full transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6">
          {/* Event Details */}
          <div className="bg-gray-50 rounded-lg p-4 mb-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-3">{event.title}</h3>
            
            {event.description && (
              <div className="mb-3">
                <span className="font-medium text-gray-700">Description:</span>
                <p className="text-gray-600 mt-1">{event.description}</p>
              </div>
            )}

            {event.location && (
              <div className="mb-2">
                <span className="font-medium text-gray-700">Location:</span>
                <span className="text-gray-600 ml-2">{event.location}</span>
              </div>
            )}

            {event.hikeType && (
              <div className="mb-2">
                <span className="font-medium text-gray-700">Type:</span>
                <span className="text-gray-600 ml-2">{event.hikeType}</span>
              </div>
            )}

            {event.difficulty && (
              <div className="mb-2">
                <span className="font-medium text-gray-700">Difficulty:</span>
                <span className="text-gray-600 ml-2">{event.difficulty}</span>
              </div>
            )}

            {event.duration && (
              <div className="mb-2">
                <span className="font-medium text-gray-700">Duration:</span>
                <span className="text-gray-600 ml-2">{event.duration}</span>
              </div>
            )}

            {event.geoLocation && (
              <div className="mb-2">
                <span className="font-medium text-gray-700">Geographic Location:</span>
                <span className="text-gray-600 ml-2">{event.geoLocation}</span>
              </div>
            )}

            {(event.latitude && event.longitude) && (
              <div className="mb-2">
                <span className="font-medium text-gray-700">Coordinates:</span>
                <span className="text-gray-600 ml-2">{event.latitude}, {event.longitude}</span>
              </div>
            )}

            {event.importantItems && (
              <div className="mb-3">
                <span className="font-medium text-gray-700">Items to Bring:</span>
                <p className="text-gray-600 mt-1">{event.importantItems}</p>
              </div>
            )}

            {event.vanRoute && (
              <div className="mb-3">
                <span className="font-medium text-gray-700">Van Route:</span>
                <p className="text-gray-600 mt-1">{event.vanRoute}</p>
              </div>
            )}

            {event.tentativeDates && (
              <div className="mb-2">
                <span className="font-medium text-gray-700">Suggested Dates:</span>
                <span className="text-gray-600 ml-2">{event.tentativeDates}</span>
              </div>
            )}

            {event.coordinator && (
              <div className="mt-4 pt-3 border-t border-gray-200">
                <span className="font-medium text-gray-700">Coordinator:</span>
                <span className="text-gray-600 ml-2">{event.coordinator.name}</span>
              </div>
            )}
          </div>

          {/* Date Selection Form */}
          <form onSubmit={handleSubmit}>
            <div className="mb-6">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Assign Event Date *
              </label>
              <input
                type="date"
                required
                value={selectedDate}
                onChange={(e) => setSelectedDate(e.target.value)}
                min={new Date().toISOString().split('T')[0]}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-transparent"
              />
              <p className="text-sm text-gray-500 mt-1">
                Select the date when this hiking event will take place
              </p>
            </div>

            <div className="flex gap-3">
              <Button
                type="button"
                variant="outline"
                onClick={onClose}
                className="flex-1"
              >
                Cancel
              </Button>
              <Button
                type="submit"
                className="flex-1"
              >
                Approve & Assign Date
              </Button>
            </div>
          </form>
        </div>
      </div>
    </div>
  )
}
