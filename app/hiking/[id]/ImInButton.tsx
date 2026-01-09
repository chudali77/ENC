'use client'

import { useState } from 'react'
import Button from '@/components/ui/Button'
import { CheckCircle } from 'lucide-react'

interface ImInButtonProps {
  eventId: string
  hasParticipated: boolean
  isActive: boolean
}

export default function ImInButton({ eventId, hasParticipated, isActive }: ImInButtonProps) {
  const [participated, setParticipated] = useState(hasParticipated)
  const [isLoading, setIsLoading] = useState(false)

  const handleClick = async () => {
    if (participated || !isActive) return

    setIsLoading(true)
    try {
      const response = await fetch(`/api/events/${eventId}/participate`, {
        method: 'POST'
      })

      const data = await response.json()

      if (response.ok) {
        setParticipated(true)
        alert('Thank you! Your participation has been recorded.')
        window.location.reload()
      } else {
        alert(data.error || 'Failed to register participation')
      }
    } catch (error) {
      alert('An error occurred. Please try again.')
    } finally {
      setIsLoading(false)
    }
  }

  if (participated) {
    return (
      <Button disabled variant="outline" className="flex items-center gap-2">
        <CheckCircle className="w-5 h-5" />
        You're In!
      </Button>
    )
  }

  return (
    <Button 
      onClick={handleClick}
      disabled={!isActive || isLoading}
      size="lg"
      className="font-semibold"
    >
      {isLoading ? 'Processing...' : "I'm In! 🙋"}
    </Button>
  )
}
