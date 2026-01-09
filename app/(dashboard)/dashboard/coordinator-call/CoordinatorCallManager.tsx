'use client'

import { useState } from 'react'
import Button from '@/components/ui/Button'
import { useRouter } from 'next/navigation'

interface CoordinatorCall {
  id: string
  isOpen: boolean
  openDate: string | null
  closeDate: string | null
  description: string | null
}

export default function CoordinatorCallManager({ initialCall }: { initialCall: CoordinatorCall }) {
  const router = useRouter()
  const [isOpen, setIsOpen] = useState(initialCall.isOpen)
  const [openDate, setOpenDate] = useState(
    initialCall.openDate ? new Date(initialCall.openDate).toISOString().split('T')[0] : ''
  )
  const [closeDate, setCloseDate] = useState(
    initialCall.closeDate ? new Date(initialCall.closeDate).toISOString().split('T')[0] : ''
  )
  const [description, setDescription] = useState(initialCall.description || '')
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState('')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setMessage('')

    try {
      const res = await fetch('/api/coordinator-call', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify({
          isOpen,
          openDate: openDate || null,
          closeDate: closeDate || null,
          description,
        }),
      })

      const data = await res.json()

      if (!res.ok) {
        throw new Error(data.error || 'Failed to update')
      }

      setMessage('Coordinator call status updated successfully!')
      router.refresh()
    } catch (error) {
      setMessage(error instanceof Error ? error.message : 'Failed to update')
    } finally {
      setLoading(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
        <div>
          <h3 className="font-semibold text-gray-900">Coordinator Applications</h3>
          <p className="text-sm text-gray-600 mt-1">
            {isOpen
              ? 'Applications are currently OPEN - Employees can apply as coordinators'
              : 'Applications are currently CLOSED - No new applications accepted'}
          </p>
        </div>
        <label className="relative inline-flex items-center cursor-pointer">
          <input
            type="checkbox"
            checked={isOpen}
            onChange={(e) => setIsOpen(e.target.checked)}
            className="sr-only peer"
          />
          <div className="w-14 h-7 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-primary-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-0.5 after:left-[4px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-6 after:w-6 after:transition-all peer-checked:bg-primary-600"></div>
        </label>
      </div>

      {isOpen && (
        <div className="grid md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Open Date
            </label>
            <input
              type="date"
              value={openDate}
              onChange={(e) => setOpenDate(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Close Date
            </label>
            <input
              type="date"
              value={closeDate}
              onChange={(e) => setCloseDate(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500"
            />
          </div>
        </div>
      )}

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Description / Instructions (Optional)
        </label>
        <textarea
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          rows={3}
          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500"
          placeholder="Add any instructions or information for potential coordinators..."
        />
      </div>

      {message && (
        <div
          className={`p-4 rounded-md ${
            message.includes('success')
              ? 'bg-primary-50 text-primary-800'
              : 'bg-red-50 text-red-800'
          }`}
        >
          {message}
        </div>
      )}

      <Button type="submit" disabled={loading}>
        {loading ? 'Updating...' : 'Save Changes'}
      </Button>
    </form>
  )
}
