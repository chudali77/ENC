'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Button from '@/components/ui/Button'
import { CheckCircle } from 'lucide-react'

export default function ParticipateButton({ eventId }: { eventId: string }) {
  const router = useRouter()
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')

  const handleParticipate = async () => {
    setLoading(true)
    setError('')
    setMessage('')

    try {
      const res = await fetch(`/api/events/${eventId}/apply`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify({ message: 'I would like to participate in this event.' }),
      })

      const data = await res.json()

      if (!res.ok) {
        throw new Error(data.error || 'Failed to register')
      }

      setMessage('Registration successful!')
      router.refresh()
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to register for event')
    } finally {
      setLoading(false)
    }
  }

  if (message) {
    return (
      <div className="flex items-center gap-2 p-4 bg-green-50 border border-green-200 rounded-lg">
        <CheckCircle className="h-5 w-5 text-green-600" />
        <p className="font-medium text-green-900">{message}</p>
      </div>
    )
  }

  return (
    <div>
      {error && (
        <div className="mb-4 p-4 bg-red-50 border border-red-200 rounded-lg text-red-700">
          {error}
        </div>
      )}
      <Button onClick={handleParticipate} disabled={loading} size="lg" className="w-full">
        {loading ? 'Registering...' : 'Register for Event'}
      </Button>
      <p className="mt-2 text-sm text-gray-500 text-center">
        Click to register your interest in participating
      </p>
    </div>
  )
}
