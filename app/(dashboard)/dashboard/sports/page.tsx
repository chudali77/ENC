'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { Plus, Edit2, Trash2, Calendar, Clock, MapPin, ToggleLeft, ToggleRight } from 'lucide-react'
import { Card, CardContent, CardHeader } from '@/components/ui/Card'
import Button from '@/components/ui/Button'
import Input from '@/components/ui/Input'
import Badge from '@/components/ui/Badge'

interface SportsEvent {
  id: string
  sportName: string
  day: string
  startTime: string
  endTime: string
  venue: string
  isActive: boolean
  isRecurring: boolean
  cancelledDates: string | null
  createdAt: string
  updatedAt: string
}

export default function SportsManagementPage() {
  const router = useRouter()
  const [events, setEvents] = useState<SportsEvent[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [showModal, setShowModal] = useState(false)
  const [editingEvent, setEditingEvent] = useState<SportsEvent | null>(null)
  const [formData, setFormData] = useState({
    sportName: '',
    day: 'SATURDAY',
    startTime: '',
    endTime: '',
    venue: '',
    isRecurring: true
  })

  useEffect(() => {
    fetchEvents()
  }, [])

  const fetchEvents = async () => {
    try {
      const res = await fetch('/api/sports')
      if (res.ok) {
        const data = await res.json()
        setEvents(data)
      }
    } catch (error) {
      console.error('Error fetching events:', error)
    } finally {
      setIsLoading(false)
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    try {
      const url = editingEvent ? `/api/sports/${editingEvent.id}` : '/api/sports'
      const method = editingEvent ? 'PATCH' : 'POST'
      
      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      })

      if (res.ok) {
        await fetchEvents()
        setShowModal(false)
        setEditingEvent(null)
        setFormData({
          sportName: '',
          day: 'SATURDAY',
          startTime: '',
          endTime: '',
          venue: '',
          isRecurring: true
        })
      } else {
        alert('Failed to save event')
      }
    } catch (error) {
      console.error('Error saving event:', error)
      alert('Failed to save event')
    }
  }

  const handleEdit = (event: SportsEvent) => {
    setEditingEvent(event)
    setFormData({
      sportName: event.sportName,
      day: event.day,
      startTime: event.startTime,
      endTime: event.endTime,
      venue: event.venue,
      isRecurring: event.isRecurring
    })
    setShowModal(true)
  }

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this sports event?')) return

    try {
      const res = await fetch(`/api/sports/${id}`, {
        method: 'DELETE'
      })

      if (res.ok) {
        await fetchEvents()
      } else {
        alert('Failed to delete event')
      }
    } catch (error) {
      console.error('Error deleting event:', error)
      alert('Failed to delete event')
    }
  }

  const toggleActive = async (event: SportsEvent) => {
    try {
      const res = await fetch(`/api/sports/${event.id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ isActive: !event.isActive })
      })

      if (res.ok) {
        await fetchEvents()
      }
    } catch (error) {
      console.error('Error toggling event:', error)
    }
  }

  const getDayColor = (day: string) => {
    return day === 'SATURDAY' ? 'bg-blue-100 text-blue-700' : 'bg-purple-100 text-purple-700'
  }

  return (
    <div className="animate-fade-in">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Sports Management</h1>
          <p className="text-gray-600 mt-2">Manage weekly recurring sports events</p>
        </div>
        <Button onClick={() => {
          setEditingEvent(null)
          setFormData({
            sportName: '',
            day: 'SATURDAY',
            startTime: '',
            endTime: '',
            venue: '',
            isRecurring: true
          })
          setShowModal(true)
        }}>
          <Plus className="h-4 w-4 mr-2" />
          Create Event
        </Button>
      </div>

      {isLoading ? (
        <Card>
          <CardContent className="p-8 text-center text-gray-500">
            Loading sports events...
          </CardContent>
        </Card>
      ) : events.length === 0 ? (
        <Card>
          <CardContent className="p-8 text-center text-gray-500">
            No sports events yet. Create your first event!
          </CardContent>
        </Card>
      ) : (
        <div className="grid md:grid-cols-2 gap-6">
          {events.map((event) => (
            <Card key={event.id}>
              <CardHeader className="flex flex-row items-start justify-between">
                <div>
                  <h3 className="text-xl font-bold text-gray-900">{event.sportName}</h3>
                  <Badge className={`mt-2 ${getDayColor(event.day)}`}>
                    {event.day}
                  </Badge>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => toggleActive(event)}
                    className="text-gray-400 hover:text-gray-600"
                  >
                    {event.isActive ? (
                      <ToggleRight className="h-6 w-6 text-green-500" />
                    ) : (
                      <ToggleLeft className="h-6 w-6 text-gray-400" />
                    )}
                  </button>
                  <button
                    onClick={() => handleEdit(event)}
                    className="text-blue-600 hover:text-blue-700"
                  >
                    <Edit2 className="h-5 w-5" />
                  </button>
                  <button
                    onClick={() => handleDelete(event.id)}
                    className="text-red-600 hover:text-red-700"
                  >
                    <Trash2 className="h-5 w-5" />
                  </button>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex items-center text-gray-600">
                    <Clock className="h-5 w-5 mr-2" />
                    <span>{event.startTime} - {event.endTime}</span>
                  </div>
                  <div className="flex items-center text-gray-600">
                    <MapPin className="h-5 w-5 mr-2" />
                    <span>{event.venue}</span>
                  </div>
                  <div className="flex items-center text-gray-600">
                    <Calendar className="h-5 w-5 mr-2" />
                    <span>{event.isRecurring ? 'Weekly Recurring' : 'One-time Event'}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Badge variant={event.isActive ? 'success' : 'danger'}>
                      {event.isActive ? 'Active' : 'Inactive'}
                    </Badge>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      {/* Create/Edit Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <Card className="w-full max-w-md">
            <CardHeader>
              <h2 className="text-xl font-bold">
                {editingEvent ? 'Edit Sports Event' : 'Create Sports Event'}
              </h2>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Sport Name
                  </label>
                  <select
                    value={formData.sportName}
                    onChange={(e) => setFormData({ ...formData, sportName: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md"
                    required
                  >
                    <option value="">Select Sport</option>
                    <option value="Cricket">Cricket</option>
                    <option value="Basketball">Basketball</option>
                    <option value="Badminton">Badminton</option>
                    <option value="Futsal">Futsal</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Day
                  </label>
                  <select
                    value={formData.day}
                    onChange={(e) => setFormData({ ...formData, day: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md"
                    required
                  >
                    <option value="SATURDAY">Saturday</option>
                    <option value="SUNDAY">Sunday</option>
                  </select>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <Input
                    type="time"
                    label="Start Time"
                    value={formData.startTime}
                    onChange={(e) => setFormData({ ...formData, startTime: e.target.value })}
                    required
                  />
                  <Input
                    type="time"
                    label="End Time"
                    value={formData.endTime}
                    onChange={(e) => setFormData({ ...formData, endTime: e.target.value })}
                    required
                  />
                </div>

                <Input
                  label="Venue"
                  value={formData.venue}
                  onChange={(e) => setFormData({ ...formData, venue: e.target.value })}
                  placeholder="e.g., KCA, Hoops, Dhanvantari"
                  required
                />

                <div className="flex items-center">
                  <input
                    type="checkbox"
                    id="recurring"
                    checked={formData.isRecurring}
                    onChange={(e) => setFormData({ ...formData, isRecurring: e.target.checked })}
                    className="h-4 w-4 text-primary-600 rounded"
                  />
                  <label htmlFor="recurring" className="ml-2 text-sm text-gray-700">
                    Weekly Recurring
                  </label>
                </div>

                <div className="flex gap-3 pt-4">
                  <Button type="submit" className="flex-1">
                    {editingEvent ? 'Update' : 'Create'}
                  </Button>
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => {
                      setShowModal(false)
                      setEditingEvent(null)
                    }}
                    className="flex-1"
                  >
                    Cancel
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  )
}
