'use client'

import { useState, useEffect } from 'react'
import { CheckCircle, XCircle, Eye, Search, Calendar as CalendarIcon, Plus, Edit, Trash2 } from 'lucide-react'
import Link from 'next/link'
import Button from '@/components/ui/Button'
import Input from '@/components/ui/Input'
import Badge from '@/components/ui/Badge'
import { formatDate } from '@/lib/utils'

interface Event {
  id: string
  title: string
  type: string
  status: string
  date: string | null
  location: string
  description?: string
  coordinator: {
    name: string
  }
  _count: {
    applications: number
  }
}

export default function EventsManagementPage() {
  const [events, setEvents] = useState<Event[]>([])
  const [filter, setFilter] = useState('ALL')
  const [search, setSearch] = useState('')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchEvents()
  }, [])

  const fetchEvents = async () => {
    try {
      const res = await fetch('/api/events')
      if (res.ok) {
        const data = await res.json()
        setEvents(data)
      }
    } catch (error) {
      console.error('Failed to fetch events:', error)
    } finally {
      setLoading(false)
    }
  }

  const updateEventStatus = async (eventId: string, status: string) => {
    try {
      const res = await fetch(`/api/events/${eventId}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status }),
      })

      if (res.ok) {
        setEvents(events.map(e => 
          e.id === eventId ? { ...e, status } : e
        ))
      }
    } catch (error) {
      console.error('Failed to update event:', error)
    }
  }

  const deleteEvent = async (eventId: string) => {
    if (!confirm('Are you sure you want to delete this event? This action cannot be undone.')) {
      return
    }

    try {
      const res = await fetch(`/api/events/${eventId}`, {
        method: 'DELETE',
        credentials: 'include',
      })

      if (res.ok) {
        setEvents(events.filter(e => e.id !== eventId))
      } else {
        const data = await res.json()
        alert(data.error || 'Failed to delete event')
      }
    } catch (error) {
      console.error('Failed to delete event:', error)
      alert('Failed to delete event')
    }
  }

  const filteredEvents = events.filter(event => {
    const matchesFilter = filter === 'ALL' || event.status === filter
    const matchesSearch = event.title.toLowerCase().includes(search.toLowerCase()) ||
                         event.coordinator.name.toLowerCase().includes(search.toLowerCase())
    // Exclude hiking events from this page
    return matchesFilter && matchesSearch && event.type !== 'HIKING'
  })

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 p-8 animate-fade-in">
      {/* Header with Gradient */}
      <div className="mb-8 relative">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-600/10 to-indigo-600/10 rounded-2xl blur-3xl"></div>
        <div className="relative">
          <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent mb-2">
            🎯 Other Events Management
          </h1>
          <p className="text-gray-600 text-lg">Sports, company events, and more</p>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <div className="group relative overflow-hidden rounded-2xl bg-gradient-to-br from-blue-500 to-blue-600 p-6 shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-1">
          <div className="absolute inset-0 bg-white/10 transform -skew-y-6 group-hover:skew-y-6 transition-transform duration-500"></div>
          <div className="relative">
            <div className="text-white/80 text-sm font-medium mb-2">Total Events</div>
            <div className="text-4xl font-bold text-white">{filteredEvents.length}</div>
          </div>
        </div>

        <div className="group relative overflow-hidden rounded-2xl bg-gradient-to-br from-orange-500 to-orange-600 p-6 shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-1">
          <div className="absolute inset-0 bg-white/10 transform -skew-y-6 group-hover:skew-y-6 transition-transform duration-500"></div>
          <div className="relative">
            <div className="text-white/80 text-sm font-medium mb-2">Pending</div>
            <div className="text-4xl font-bold text-white">
              {filteredEvents.filter(e => e.status === 'PENDING').length}
            </div>
          </div>
        </div>

        <div className="group relative overflow-hidden rounded-2xl bg-gradient-to-br from-green-500 to-emerald-600 p-6 shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-1">
          <div className="absolute inset-0 bg-white/10 transform -skew-y-6 group-hover:skew-y-6 transition-transform duration-500"></div>
          <div className="relative">
            <div className="text-white/80 text-sm font-medium mb-2">Approved</div>
            <div className="text-4xl font-bold text-white">
              {filteredEvents.filter(e => e.status === 'APPROVED').length}
            </div>
          </div>
        </div>

        <div className="group relative overflow-hidden rounded-2xl bg-gradient-to-br from-red-500 to-red-600 p-6 shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-1">
          <div className="absolute inset-0 bg-white/10 transform -skew-y-6 group-hover:skew-y-6 transition-transform duration-500"></div>
          <div className="relative">
            <div className="text-white/80 text-sm font-medium mb-2">Rejected</div>
            <div className="text-4xl font-bold text-white">
              {filteredEvents.filter(e => e.status === 'REJECTED').length}
            </div>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="backdrop-blur-xl bg-white/70 rounded-2xl shadow-xl border border-white/20 p-6 mb-8">
        <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
          <div className="relative flex-1">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
            <Input
              placeholder="Search events by title or coordinator..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-12 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
          <Link href="/dashboard/events/create">
            <Button className="bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700">
              <Plus className="h-5 w-5 mr-2" />
              Create Event
            </Button>
          </Link>
        </div>
        <div className="flex gap-2 flex-wrap mt-4">
          {['ALL', 'PENDING', 'APPROVED', 'REJECTED'].map(status => (
            <button
              key={status}
              onClick={() => setFilter(status)}
              className={`px-5 py-2.5 rounded-xl text-sm font-semibold transition-all duration-300 ${
                filter === status
                  ? 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-lg shadow-blue-500/30'
                  : 'bg-white text-gray-700 hover:bg-gray-50 border-2 border-gray-200'
              }`}
            >
              {status}
            </button>
          ))}
        </div>
      </div>

      {/* Events Grid */}
      <div className="backdrop-blur-xl bg-white/70 rounded-2xl shadow-xl border border-white/20 overflow-hidden">
        <div className="bg-gradient-to-r from-blue-600 to-indigo-600 p-6">
          <h2 className="text-2xl font-bold text-white mb-1">
            All Events
          </h2>
          <p className="text-blue-100">Review and manage event requests</p>
        </div>

        <div className="p-6">
          {loading ? (
            <div className="flex items-center justify-center py-12">
              <div className="w-12 h-12 border-4 border-blue-200 border-t-blue-600 rounded-full animate-spin"></div>
            </div>
          ) : filteredEvents.length === 0 ? (
            <div className="text-center py-12">
              <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <CalendarIcon className="w-8 h-8 text-gray-400" />
              </div>
              <p className="text-gray-600 font-medium">No events found</p>
              <p className="text-gray-500 text-sm mt-1">Try adjusting your filters</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {filteredEvents.map(event => (
                <div
                  key={event.id}
                  className="group relative overflow-hidden border-2 border-gray-200 rounded-xl bg-white hover:border-blue-300 transition-all duration-300 hover:shadow-xl"
                >
                  {/* Status Badge */}
                  <div className="absolute top-4 right-4 z-10">
                    <Badge
                      variant={
                        event.status === 'APPROVED' ? 'success' :
                        event.status === 'PENDING' ? 'warning' : 'danger'
                      }
                      className="shadow-lg"
                    >
                      {event.status}
                    </Badge>
                  </div>

                  <div className="p-6">
                    {/* Event Header */}
                    <div className="mb-4">
                      <h3 className="text-xl font-bold text-gray-900 mb-2 pr-24">
                        {event.title}
                      </h3>
                      <div className="flex items-center gap-2 text-gray-600 text-sm">
                        <span className={`px-3 py-1 rounded-full font-medium ${
                          event.type === 'SPORTS' ? 'bg-blue-100 text-blue-700' :
                          event.type === 'COMPANY' ? 'bg-indigo-100 text-indigo-700' :
                          'bg-gray-100 text-gray-700'
                        }`}>
                          {event.type}
                        </span>
                        {event.location && (
                          <span className="text-gray-600">📍 {event.location}</span>
                        )}
                      </div>
                    </div>

                    {/* Event Details */}
                    {event.description && (
                      <p className="text-gray-700 text-sm mb-4 line-clamp-2">
                        {event.description}
                      </p>
                    )}

                    {/* Date and Coordinator */}
                    <div className="space-y-2 mb-4">
                      {event.date && (
                        <div className="flex items-center gap-2 text-sm text-gray-600">
                          <CalendarIcon className="w-4 h-4 text-blue-500" />
                          <span>{formatDate(event.date)}</span>
                        </div>
                      )}
                      <div className="flex items-center gap-3 p-3 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl">
                        <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-full flex items-center justify-center text-white font-semibold">
                          {event.coordinator.name.charAt(0).toUpperCase()}
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="text-sm font-medium text-gray-900 truncate">
                            {event.coordinator.name}
                          </div>
                          <div className="text-xs text-gray-500">Coordinator</div>
                        </div>
                      </div>
                    </div>

                    {/* Actions */}
                    <div className="flex flex-wrap gap-2 pt-4 border-t border-gray-200">
                      {event.status === 'PENDING' && (
                        <>
                          <Button
                            onClick={() => updateEventStatus(event.id, 'APPROVED')}
                            className="flex-1 bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 rounded-xl shadow-lg shadow-green-500/30"
                          >
                            <CheckCircle className="w-4 h-4" />
                            Approve
                          </Button>
                          <Button
                            onClick={() => updateEventStatus(event.id, 'REJECTED')}
                            className="flex-1 bg-gradient-to-r from-red-500 to-red-600 hover:from-red-600 hover:to-red-700 rounded-xl shadow-lg shadow-red-500/30"
                          >
                            <XCircle className="w-4 h-4" />
                            Reject
                          </Button>
                        </>
                      )}
                      <div className="flex gap-2 w-full">
                        <Link href={`/dashboard/events/${event.id}/edit`} className="flex-1">
                          <Button variant="outline" className="w-full rounded-xl">
                            <Edit className="w-4 h-4 mr-2" />
                            Edit
                          </Button>
                        </Link>
                        <Link href={`/dashboard/events/${event.id}`} className="flex-1">
                          <Button variant="outline" className="w-full rounded-xl">
                            <Eye className="w-4 h-4 mr-2" />
                            View
                          </Button>
                        </Link>
                        <Button
                          onClick={() => deleteEvent(event.id)}
                          variant="outline"
                          className="text-red-600 border-red-300 hover:bg-red-50 rounded-xl"
                        >
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>
                  </div>

                  {/* Hover Effect */}
                  <div className="absolute inset-0 bg-gradient-to-r from-blue-600/0 to-indigo-600/0 group-hover:from-blue-600/5 group-hover:to-indigo-600/5 transition-all duration-300 pointer-events-none"></div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
