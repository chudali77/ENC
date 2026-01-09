'use client'

import { useState } from 'react'
import Button from '@/components/ui/Button'
import { Power, Clock, CheckCircle } from 'lucide-react'

interface ParticipationToggleProps {
  eventId: string
  participationEnabled: boolean
  participationStartTime: Date | null
  participationEndTime: Date | null
  finalListPublished: boolean
}

export default function ParticipationToggle({
  eventId,
  participationEnabled: initialEnabled,
  participationStartTime: initialStart,
  participationEndTime: initialEnd,
  finalListPublished
}: ParticipationToggleProps) {
  const [enabled, setEnabled] = useState(initialEnabled)
  const [isLoading, setIsLoading] = useState(false)
  const [startTime, setStartTime] = useState(initialStart ? new Date(initialStart).toISOString().slice(0, 16) : '')
  const [endTime, setEndTime] = useState(initialEnd ? new Date(initialEnd).toISOString().slice(0, 16) : '')

  const handleToggle = async () => {
    if (finalListPublished) {
      alert('Cannot modify participation window after final list is published')
      return
    }

    if (!enabled && (!startTime || !endTime)) {
      alert('Please set start and end times before enabling participation')
      return
    }

    if (!enabled && new Date(startTime) >= new Date(endTime)) {
      alert('End time must be after start time')
      return
    }

    setIsLoading(true)
    try {
      const response = await fetch(`/api/events/${eventId}/toggle-participation`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          participationEnabled: !enabled,
          participationStartTime: startTime ? new Date(startTime).toISOString() : null,
          participationEndTime: endTime ? new Date(endTime).toISOString() : null
        })
      })

      if (!response.ok) {
        const data = await response.json()
        throw new Error(data.error || 'Failed to toggle participation')
      }

      setEnabled(!enabled)
      alert(`Participation window ${!enabled ? 'enabled' : 'disabled'} successfully!`)
      if (!enabled) {
        window.location.reload()
      }
    } catch (error: any) {
      alert(error.message)
    } finally {
      setIsLoading(false)
    }
  }

  const now = new Date()
  const start = startTime ? new Date(startTime) : null
  const end = endTime ? new Date(endTime) : null
  const isActive = enabled && start && end && now >= start && now <= end
  const isPast = end && now > end

  return (
    <div className="backdrop-blur-xl bg-white/70 rounded-xl sm:rounded-2xl shadow-xl border border-white/20 overflow-hidden">
      <div className="bg-gradient-to-r from-blue-600 to-indigo-600 p-4 sm:p-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h2 className="text-xl sm:text-2xl font-bold text-white flex items-center gap-2">
              <Clock className="w-5 h-5 sm:w-6 sm:h-6" />
              Participation Window
            </h2>
            <p className="text-blue-100 mt-1 text-sm sm:text-base">
              Enable a window for employees to click "I'm In"
            </p>
          </div>
          <div className={`px-3 sm:px-4 py-1.5 sm:py-2 rounded-full text-xs sm:text-sm font-bold shadow-lg self-start sm:self-auto ${
            isActive ? 'bg-green-400 text-green-900' :
            enabled && !isActive && !isPast ? 'bg-yellow-400 text-yellow-900' :
            isPast ? 'bg-gray-300 text-gray-700' :
            'bg-white/20 text-white'
          }`}>
            {isActive ? '🟢 Active' :
             enabled && !isActive && !isPast ? '🟡 Scheduled' :
             isPast ? '⚫ Ended' :
             '⚪ Disabled'}
          </div>
        </div>
      </div>

      <div className="p-4 sm:p-6">

        {finalListPublished && (
          <div className="mb-4 sm:mb-6 p-3 sm:p-4 bg-green-50 border-2 border-green-200 rounded-lg sm:rounded-xl">
            <div className="flex items-center gap-2 text-green-800">
              <CheckCircle className="w-4 h-4 sm:w-5 sm:h-5 flex-shrink-0" />
              <span className="font-semibold text-sm sm:text-base">Final participant list has been published</span>
            </div>
          </div>
        )}

        {/* Time Configuration */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6 mb-4 sm:mb-6">
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1.5 sm:mb-2">
              Start Time *
            </label>
            <input
              type="datetime-local"
              value={startTime}
              onChange={(e) => setStartTime(e.target.value)}
              disabled={enabled || finalListPublished}
              min={new Date().toISOString().slice(0, 16)}
              className="w-full px-3 sm:px-4 py-2.5 sm:py-3 text-sm sm:text-base border-2 border-gray-200 rounded-lg sm:rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent disabled:bg-gray-100 disabled:cursor-not-allowed transition-all"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1.5 sm:mb-2">
              End Time *
            </label>
            <input
              type="datetime-local"
              value={endTime}
              onChange={(e) => setEndTime(e.target.value)}
              disabled={enabled || finalListPublished}
              min={startTime || new Date().toISOString().slice(0, 16)}
              className="w-full px-3 sm:px-4 py-2.5 sm:py-3 text-sm sm:text-base border-2 border-gray-200 rounded-lg sm:rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent disabled:bg-gray-100 disabled:cursor-not-allowed transition-all"
            />
          </div>
        </div>

        {enabled && start && end && (
          <div className="mb-4 sm:mb-6 p-3 sm:p-4 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg sm:rounded-xl border-2 border-blue-200">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 sm:gap-3 text-sm">
              <div>
                <span className="font-semibold text-gray-700">Opens:</span>
                <span className="ml-2 text-gray-900 block sm:inline">{start.toLocaleString()}</span>
              </div>
              <div>
                <span className="font-semibold text-gray-700">Closes:</span>
                <span className="ml-2 text-gray-900 block sm:inline">{end.toLocaleString()}</span>
              </div>
            </div>
          </div>
        )}

        {/* Toggle Button */}
        <Button
          onClick={handleToggle}
          disabled={isLoading || finalListPublished}
          className={`w-full py-3 sm:py-4 rounded-lg sm:rounded-xl text-base sm:text-lg font-semibold transition-all duration-300 ${
            enabled
              ? 'bg-gradient-to-r from-red-500 to-red-600 hover:from-red-600 hover:to-red-700 shadow-lg shadow-red-500/30'
              : 'bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 shadow-lg shadow-blue-500/30'
          }`}
        >
          {isLoading ? (
            <span className="flex items-center justify-center gap-2">
              <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
              Processing...
            </span>
          ) : (
            <span className="flex items-center justify-center gap-2">
              <Power className="w-5 h-5" />
              {enabled ? 'Disable Participation Window' : 'Enable Participation Window'}
            </span>
          )}
        </Button>

        {!enabled && (
          <p className="text-sm text-gray-600 mt-3 text-center font-medium">
            💡 Tip: Set a 24-48 hour window for fair participation
          </p>
        )}
      </div>
    </div>
  )
}
