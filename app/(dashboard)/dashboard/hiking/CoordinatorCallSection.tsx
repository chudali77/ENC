'use client'

import { useState } from 'react'
import Button from '@/components/ui/Button'
import { useRouter } from 'next/navigation'
import { Power, Calendar, AlertCircle } from 'lucide-react'

interface CoordinatorCall {
  id: string
  isOpen: boolean
  openDate: string | null
  closeDate: string | null
  description: string | null
  createdAt: string
  updatedAt: string
}

export default function CoordinatorCallSection({ initialCall }: { initialCall: CoordinatorCall | null }) {
  const router = useRouter()
  const [isOpen, setIsOpen] = useState(initialCall?.isOpen || false)
  const [openDate, setOpenDate] = useState(initialCall?.openDate ? new Date(initialCall.openDate).toISOString().slice(0, 16) : '')
  const [closeDate, setCloseDate] = useState(initialCall?.closeDate ? new Date(initialCall.closeDate).toISOString().slice(0, 16) : '')
  const [description, setDescription] = useState(initialCall?.description || '')
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState('')

  const handleToggle = async () => {
    if (!isOpen && (!openDate || !closeDate)) {
      setError('Please set both open and close dates before enabling the coordinator call')
      return
    }

    setIsLoading(true)
    setError('')

    try {
      const response = await fetch('/api/coordinator-call', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify({
          isOpen: !isOpen,
          openDate: openDate ? new Date(openDate).toISOString() : null,
          closeDate: closeDate ? new Date(closeDate).toISOString() : null,
          description: description || null
        })
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.error || 'Failed to update coordinator call')
      }

      setIsOpen(!isOpen)
      router.refresh()
    } catch (err: any) {
      setError(err.message)
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="mb-6">
      <div className="backdrop-blur-xl bg-white/70 rounded-xl shadow-lg border border-white/20 overflow-hidden">
        <div className="bg-gradient-to-r from-blue-600 to-indigo-600 p-4">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-xl font-bold text-white flex items-center gap-2">
                <Power className="w-5 h-5" />
                Coordinator Call
              </h2>
              <p className="text-blue-100 text-sm">Open applications for hiking coordinators</p>
            </div>
            <div className={`px-3 py-1 rounded-full text-sm font-semibold ${
              isOpen 
                ? 'bg-green-400 text-green-900 shadow-lg shadow-green-400/50' 
                : 'bg-gray-300 text-gray-700'
            }`}>
              {isOpen ? '🟢 Active' : '⚫ Closed'}
            </div>
          </div>
        </div>

        <div className="p-4 space-y-4">
          {error && (
            <div className="flex items-start gap-3 p-3 bg-red-50 border border-red-200 rounded-lg">
              <AlertCircle className="w-4 h-4 text-red-600 flex-shrink-0 mt-0.5" />
              <p className="text-red-800 text-sm">{error}</p>
            </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="block text-sm font-semibold text-gray-700">
                Open Date
              </label>
              <div className="relative">
                <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input
                  type="datetime-local"
                  value={openDate}
                  onChange={(e) => setOpenDate(e.target.value)}
                  disabled={isOpen}
                  className="w-full pl-10 pr-3 py-2 text-sm border-2 border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent disabled:bg-gray-100 disabled:cursor-not-allowed transition-all"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="block text-sm font-semibold text-gray-700">
                Close Date
              </label>
              <div className="relative">
                <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input
                  type="datetime-local"
                  value={closeDate}
                  onChange={(e) => setCloseDate(e.target.value)}
                  disabled={isOpen}
                  className="w-full pl-10 pr-3 py-2 text-sm border-2 border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent disabled:bg-gray-100 disabled:cursor-not-allowed transition-all"
                />
              </div>
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="block text-sm font-semibold text-gray-700">
              Description / Message to Employees
            </label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              disabled={isOpen}
              rows={3}
              placeholder="E.g., We're looking for enthusiastic coordinators to lead exciting hiking adventures..."
              className="w-full px-3 py-2 text-sm border-2 border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent disabled:bg-gray-100 disabled:cursor-not-allowed transition-all resize-none"
            />
          </div>

          <Button
            onClick={handleToggle}
            disabled={isLoading}
            className={`w-full py-3 rounded-lg text-base font-semibold transition-all duration-300 ${
              isOpen
                ? 'bg-gradient-to-r from-red-500 to-red-600 hover:from-red-600 hover:to-red-700 shadow-lg shadow-red-500/30'
                : 'bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 shadow-lg shadow-blue-500/30'
            }`}
          >
            {isLoading ? (
              <span className="flex items-center justify-center gap-2">
                <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                Processing...
              </span>
            ) : (
              <span className="flex items-center justify-center gap-2">
                <Power className="w-4 h-4" />
                {isOpen ? 'Close Coordinator Call' : 'Open Coordinator Call'}
              </span>
            )}
          </Button>
        </div>
      </div>
    </div>
  )
}
