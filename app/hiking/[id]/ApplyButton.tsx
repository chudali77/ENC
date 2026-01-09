'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Button from '@/components/ui/Button'

interface ApplyButtonProps {
  eventId: string
  spotsLeft: number
}

export default function ApplyButton({ eventId, spotsLeft }: ApplyButtonProps) {
  const router = useRouter()
  const [isLoading, setIsLoading] = useState(false)
  const [applied, setApplied] = useState(false)
  const [error, setError] = useState('')

  const handleApply = async () => {
    setIsLoading(true)
    setError('')

    try {
      const res = await fetch(`/api/events/${eventId}/apply`, {
        method: 'POST',
      })

      const data = await res.json()

      if (!res.ok) {
        throw new Error(data.error || 'Failed to apply')
      }

      setApplied(true)
      router.refresh()
    } catch (err) {
      if (err instanceof Error && err.message === 'Not authenticated') {
        router.push('/login')
        return
      }
      setError(err instanceof Error ? err.message : 'Failed to apply')
    } finally {
      setIsLoading(false)
    }
  }

  if (applied) {
    return (
      <div className="text-center">
        <div className="bg-primary-100 text-primary-800 px-4 py-2 rounded-md">
          Application submitted! Awaiting approval.
        </div>
      </div>
    )
  }

  return (
    <div className="text-center">
      {error && (
        <div className="bg-red-100 text-red-800 px-4 py-2 rounded-md mb-2 text-sm">
          {error}
        </div>
      )}
      <Button
        size="lg"
        onClick={handleApply}
        disabled={spotsLeft <= 0}
        isLoading={isLoading}
        className="bg-white text-primary-700 hover:bg-gray-100"
      >
        {spotsLeft <= 0 ? 'Fully Booked' : 'Apply to Join'}
      </Button>
    </div>
  )
}
