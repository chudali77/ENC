'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Button from '@/components/ui/Button'
import { CheckCircle, XCircle } from 'lucide-react'

interface ApplicationActionsProps {
  eventId: string
  applicationId: string
}

export default function ApplicationActions({ eventId, applicationId }: ApplicationActionsProps) {
  const router = useRouter()
  const [loading, setLoading] = useState(false)

  const handleStatusUpdate = async (status: 'APPROVED' | 'REJECTED') => {
    setLoading(true)
    try {
      const res = await fetch(`/api/events/${eventId}/applications/${applicationId}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify({ status }),
      })

      if (!res.ok) {
        const data = await res.json()
        throw new Error(data.error || 'Failed to update application')
      }

      router.refresh()
    } catch (error) {
      console.error('Error updating application:', error)
      alert(error instanceof Error ? error.message : 'Failed to update application')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="flex gap-2 ml-4">
      <Button
        onClick={() => handleStatusUpdate('APPROVED')}
        disabled={loading}
        size="sm"
        className="bg-green-600 hover:bg-green-700"
      >
        <CheckCircle className="h-4 w-4 mr-1" />
        Approve
      </Button>
      <Button
        onClick={() => handleStatusUpdate('REJECTED')}
        disabled={loading}
        size="sm"
        variant="outline"
        className="text-red-600 border-red-300 hover:bg-red-50"
      >
        <XCircle className="h-4 w-4 mr-1" />
        Reject
      </Button>
    </div>
  )
}
