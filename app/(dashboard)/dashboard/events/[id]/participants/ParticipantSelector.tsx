'use client'

import { useState } from 'react'
import Button from '@/components/ui/Button'
import { CheckCircle, Clock, Users } from 'lucide-react'

interface Participant {
  id: string
  clickedAt: Date
  selected: boolean
  selectionOrder: number | null
  user: {
    id: string
    name: string
    email: string
  }
}

interface ParticipantSelectorProps {
  eventId: string
  participants: Participant[]
  maxParticipants: number
  finalListPublished: boolean
}

export default function ParticipantSelector({ 
  eventId, 
  participants: initialParticipants, 
  maxParticipants,
  finalListPublished: initialPublished
}: ParticipantSelectorProps) {
  const [participants, setParticipants] = useState(initialParticipants)
  const [selectedIds, setSelectedIds] = useState<Set<string>>(
    new Set(initialParticipants.filter(p => p.selected).map(p => p.id))
  )
  const [isLoading, setIsLoading] = useState(false)
  const [isPublished, setIsPublished] = useState(initialPublished)

  const handleToggle = (participantId: string) => {
    if (isPublished) return

    const newSelected = new Set(selectedIds)
    
    if (newSelected.has(participantId)) {
      newSelected.delete(participantId)
    } else {
      if (newSelected.size >= maxParticipants) {
        alert(`You can only select up to ${maxParticipants} participants`)
        return
      }
      newSelected.add(participantId)
    }
    
    setSelectedIds(newSelected)
  }

  const handlePublish = async () => {
    if (selectedIds.size === 0) {
      alert('Please select at least one participant')
      return
    }

    if (!confirm(`Are you sure you want to publish the final list with ${selectedIds.size} participants? This action will notify all selected participants.`)) {
      return
    }

    setIsLoading(true)
    try {
      // Convert participation IDs to user IDs
      const selectedUserIds = participants
        .filter(p => selectedIds.has(p.id))
        .map(p => p.user.id)

      const response = await fetch(`/api/events/${eventId}/participants`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          selectedUserIds: selectedUserIds
        })
      })

      if (!response.ok) {
        const data = await response.json()
        throw new Error(data.error || 'Failed to publish participants')
      }

      setIsPublished(true)
      alert('Participant list published successfully!')
      window.location.reload()
    } catch (error: any) {
      alert(error.message)
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="bg-white rounded-lg shadow-sm">
      {/* Header Stats */}
      <div className="p-6 border-b border-gray-200">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-blue-50 rounded-lg p-4">
            <div className="flex items-center gap-2 text-blue-600 mb-1">
              <Users className="w-5 h-5" />
              <span className="font-medium">Total Interested</span>
            </div>
            <div className="text-2xl font-bold text-gray-900">{participants.length}</div>
          </div>
          
          <div className="bg-green-50 rounded-lg p-4">
            <div className="flex items-center gap-2 text-green-600 mb-1">
              <CheckCircle className="w-5 h-5" />
              <span className="font-medium">Selected</span>
            </div>
            <div className="text-2xl font-bold text-gray-900">
              {selectedIds.size} / {maxParticipants}
            </div>
          </div>
          
          <div className="bg-gray-50 rounded-lg p-4">
            <div className="flex items-center gap-2 text-gray-600 mb-1">
              <Clock className="w-5 h-5" />
              <span className="font-medium">Status</span>
            </div>
            <div className="text-lg font-bold text-gray-900">
              {isPublished ? 'Published' : 'Draft'}
            </div>
          </div>
        </div>
      </div>

      {/* Participants List */}
      <div className="p-6">
        {participants.length === 0 ? (
          <div className="text-center py-12 text-gray-500">
            <Users className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <p>No participants have clicked "I'm In" yet</p>
          </div>
        ) : (
          <>
            <div className="mb-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-2">
                Select Participants (Ordered by Time Clicked)
              </h2>
              <p className="text-sm text-gray-600">
                Participants are listed in the order they clicked "I'm In". Select up to {maxParticipants} participants.
              </p>
            </div>

            <div className="space-y-3">
              {participants.map((participant, index) => {
                const isSelected = selectedIds.has(participant.id)
                const clickedAt = new Date(participant.clickedAt)

                return (
                  <div
                    key={participant.id}
                    className={`border rounded-lg p-4 transition-all ${
                      isSelected 
                        ? 'border-blue-500 bg-blue-50' 
                        : 'border-gray-200 hover:border-gray-300'
                    } ${isPublished ? 'opacity-75 cursor-not-allowed' : 'cursor-pointer'}`}
                    onClick={() => handleToggle(participant.id)}
                  >
                    <div className="flex items-center gap-4">
                      {/* Selection Checkbox */}
                      <div className={`w-6 h-6 rounded border-2 flex items-center justify-center flex-shrink-0 ${
                        isSelected 
                          ? 'border-blue-600 bg-blue-600' 
                          : 'border-gray-300'
                      }`}>
                        {isSelected && (
                          <CheckCircle className="w-4 h-4 text-white" />
                        )}
                      </div>

                      {/* Order Badge */}
                      <div className="w-8 h-8 rounded-full bg-gray-200 text-gray-700 flex items-center justify-center font-semibold text-sm flex-shrink-0">
                        #{index + 1}
                      </div>

                      {/* User Info */}
                      <div className="flex-1 min-w-0">
                        <div className="font-medium text-gray-900">{participant.user.name}</div>
                        <div className="text-sm text-gray-500">{participant.user.email}</div>
                      </div>

                      {/* Timestamp */}
                      <div className="text-right flex-shrink-0">
                        <div className="text-sm font-medium text-gray-900">
                          {clickedAt.toLocaleTimeString()}
                        </div>
                        <div className="text-xs text-gray-500">
                          {clickedAt.toLocaleDateString()}
                        </div>
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>

            {/* Publish Button */}
            {!isPublished && (
              <div className="mt-8 pt-6 border-t border-gray-200">
                <div className="flex gap-4 items-center justify-between">
                  <p className="text-sm text-gray-600">
                    {selectedIds.size === 0 
                      ? 'Select participants to publish the final list'
                      : `${selectedIds.size} participant${selectedIds.size > 1 ? 's' : ''} selected`
                    }
                  </p>
                  <Button
                    onClick={handlePublish}
                    disabled={isLoading || selectedIds.size === 0}
                    size="lg"
                  >
                    {isLoading ? 'Publishing...' : 'Publish Final List'}
                  </Button>
                </div>
              </div>
            )}

            {isPublished && (
              <div className="mt-8 p-4 bg-green-50 border border-green-200 rounded-lg">
                <div className="flex items-center gap-2 text-green-800">
                  <CheckCircle className="w-5 h-5" />
                  <span className="font-medium">Final list has been published to all participants</span>
                </div>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  )
}
