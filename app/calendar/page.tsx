'use client'

import { useState, useEffect } from 'react'
import { ChevronLeft, ChevronRight, Calendar as CalendarIcon, Filter } from 'lucide-react'
import Button from '@/components/ui/Button'
import { Card, CardContent } from '@/components/ui/Card'
import Badge from '@/components/ui/Badge'

interface CalendarEvent {
  id: string
  title: string
  description: string | null
  type: string
  date: string
  endDate: string | null
  color: string
}

const eventTypes = [
  { value: 'ALL', label: 'All Events', color: '#6b7280' },
  { value: 'HIKING', label: 'Hiking', color: '#22c55e' },
  { value: 'SPORTS', label: 'Sports', color: '#3b82f6' },
  { value: 'COMPANY', label: 'Company', color: '#8b5cf6' },
  { value: 'WORKSHOP', label: 'Workshop', color: '#f59e0b' },
  { value: 'HOLIDAY', label: 'Holiday', color: '#ef4444' },
  { value: 'MEETING', label: 'Meeting', color: '#06b6d4' },
]

export default function CalendarPage() {
  const [currentDate, setCurrentDate] = useState(new Date())
  const [events, setEvents] = useState<CalendarEvent[]>([])
  const [selectedType, setSelectedType] = useState('ALL')
  const [selectedEvent, setSelectedEvent] = useState<CalendarEvent | null>(null)

  useEffect(() => {
    fetchEvents()
  }, [currentDate])

  const fetchEvents = async () => {
    try {
      const year = currentDate.getFullYear()
      const month = currentDate.getMonth()
      const res = await fetch(`/api/calendar?year=${year}&month=${month}`)
      if (res.ok) {
        const data = await res.json()
        setEvents(data)
      }
    } catch (error) {
      console.error('Failed to fetch events:', error)
    }
  }

  const daysInMonth = new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 0).getDate()
  const firstDayOfMonth = new Date(currentDate.getFullYear(), currentDate.getMonth(), 1).getDay()
  
  const monthNames = ['January', 'February', 'March', 'April', 'May', 'June', 
                      'July', 'August', 'September', 'October', 'November', 'December']
  const dayNames = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']

  const prevMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1, 1))
  }

  const nextMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 1))
  }

  const getEventsForDay = (day: number) => {
    return events.filter(event => {
      const eventDate = new Date(event.date)
      return eventDate.getDate() === day && 
             eventDate.getMonth() === currentDate.getMonth() &&
             eventDate.getFullYear() === currentDate.getFullYear() &&
             (selectedType === 'ALL' || event.type === selectedType)
    })
  }

  const filteredEvents = selectedType === 'ALL' 
    ? events 
    : events.filter(e => e.type === selectedType)

  return (
    <div className="min-h-screen bg-gray-50 py-4 sm:py-6 lg:py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-4 sm:mb-6 lg:mb-8">
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-2">Event Calendar</h1>
          <p className="text-gray-600 text-sm sm:text-base">View all upcoming events and activities organized by Nepal Employee Committee</p>
        </div>

        {/* Filters */}
        <Card className="mb-4 sm:mb-6">
          <CardContent className="py-3 sm:py-4">
            <div className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-4">
              <div className="flex items-center gap-2">
                <Filter className="h-5 w-5 text-gray-500" />
                <span className="text-sm font-medium text-gray-700">Filter by type:</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {eventTypes.map(type => (
                  <button
                    key={type.value}
                    onClick={() => setSelectedType(type.value)}
                    className={`px-3 py-1.5 rounded-full text-sm font-medium transition-all ${
                      selectedType === type.value
                        ? 'text-white shadow-md'
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                    style={{
                      backgroundColor: selectedType === type.value ? type.color : undefined
                    }}
                  >
                    {type.label}
                  </button>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-6">
          {/* Calendar */}
          <div className="lg:col-span-2 order-2 lg:order-1">
            <Card>
              <CardContent className="p-3 sm:p-4 lg:p-6">
                {/* Calendar Header */}
                <div className="flex items-center justify-between mb-4 sm:mb-6">
                  <button
                    onClick={prevMonth}
                    className="p-2 hover:bg-gray-100 rounded-full transition-colors"
                  >
                    <ChevronLeft className="h-5 w-5" />
                  </button>
                  <h2 className="text-lg sm:text-xl font-semibold text-gray-900">
                    {monthNames[currentDate.getMonth()]} {currentDate.getFullYear()}
                  </h2>
                  <button
                    onClick={nextMonth}
                    className="p-2 hover:bg-gray-100 rounded-full transition-colors"
                  >
                    <ChevronRight className="h-5 w-5" />
                  </button>
                </div>

                {/* Day Names */}
                <div className="grid grid-cols-7 mb-2">
                  {dayNames.map(day => (
                    <div key={day} className="text-center text-xs sm:text-sm font-medium text-gray-500 py-1 sm:py-2">
                      <span className="hidden sm:inline">{day}</span>
                      <span className="sm:hidden">{day.charAt(0)}</span>
                    </div>
                  ))}
                </div>

                {/* Calendar Grid */}
                <div className="grid grid-cols-7 gap-0.5 sm:gap-1">
                  {/* Empty cells for days before the first of the month */}
                  {Array.from({ length: firstDayOfMonth }).map((_, index) => (
                    <div key={`empty-${index}`} className="h-12 sm:h-16 lg:h-24 bg-gray-50 rounded-lg" />
                  ))}

                  {/* Days of the month */}
                  {Array.from({ length: daysInMonth }).map((_, index) => {
                    const day = index + 1
                    const dayEvents = getEventsForDay(day)
                    const isToday = new Date().toDateString() === 
                      new Date(currentDate.getFullYear(), currentDate.getMonth(), day).toDateString()

                    return (
                      <div
                        key={day}
                        onClick={() => dayEvents.length > 0 && setSelectedEvent(dayEvents[0])}
                        className={`h-12 sm:h-16 lg:h-24 p-0.5 sm:p-1 rounded-lg border transition-colors cursor-pointer ${
                          isToday 
                            ? 'border-primary-500 bg-primary-50' 
                            : 'border-gray-100 hover:border-gray-200 bg-white'
                        }`}
                      >
                        <div className={`text-xs sm:text-sm font-medium mb-0.5 sm:mb-1 ${
                          isToday ? 'text-primary-600' : 'text-gray-700'
                        }`}>
                          {day}
                        </div>
                        <div className="space-y-0.5 overflow-hidden hidden sm:block">
                          {dayEvents.slice(0, 2).map(event => (
                            <button
                              key={event.id}
                              onClick={(e) => {
                                e.stopPropagation()
                                setSelectedEvent(event)
                              }}
                              className="w-full text-left text-xs px-1 py-0.5 rounded truncate text-white"
                              style={{ backgroundColor: event.color }}
                            >
                              {event.title}
                            </button>
                          ))}
                          {dayEvents.length > 2 && (
                            <div className="text-xs text-gray-500 px-1">
                              +{dayEvents.length - 2} more
                            </div>
                          )}
                        </div>
                        {/* Mobile: Show dot indicator */}
                        {dayEvents.length > 0 && (
                          <div className="sm:hidden flex justify-center gap-0.5 mt-0.5">
                            {dayEvents.slice(0, 3).map(event => (
                              <div
                                key={event.id}
                                className="w-1.5 h-1.5 rounded-full"
                                style={{ backgroundColor: event.color }}
                              />
                            ))}
                          </div>
                        )}
                      </div>
                    )
                  })}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar - Upcoming Events */}
          <div className="space-y-4 sm:space-y-6 order-1 lg:order-2">
            {/* Selected Event Details */}
            {selectedEvent && (
              <Card>
                <CardContent className="p-4">
                  <div className="flex justify-between items-start mb-3">
                    <h3 className="font-semibold text-gray-900">{selectedEvent.title}</h3>
                    <button
                      onClick={() => setSelectedEvent(null)}
                      className="text-gray-400 hover:text-gray-600"
                    >
                      ×
                    </button>
                  </div>
                  <div
                    className="w-full h-1 rounded mb-3"
                    style={{ backgroundColor: selectedEvent.color }}
                  />
                  <p className="text-sm text-gray-600 mb-3">{selectedEvent.description}</p>
                  <div className="text-sm text-gray-500">
                    <div className="flex items-center gap-2">
                      <CalendarIcon className="h-4 w-4" />
                      {new Date(selectedEvent.date).toLocaleDateString('en-US', {
                        weekday: 'long',
                        year: 'numeric',
                        month: 'long',
                        day: 'numeric',
                      })}
                    </div>
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Event Legend */}
            <Card>
              <CardContent className="p-4">
                <h3 className="font-semibold text-gray-900 mb-3">Event Types</h3>
                <div className="space-y-2">
                  {eventTypes.filter(t => t.value !== 'ALL').map(type => (
                    <div key={type.value} className="flex items-center gap-2">
                      <div
                        className="w-3 h-3 rounded-full"
                        style={{ backgroundColor: type.color }}
                      />
                      <span className="text-sm text-gray-600">{type.label}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Upcoming Events List */}
            <Card>
              <CardContent className="p-4">
                <h3 className="font-semibold text-gray-900 mb-3">Upcoming This Month</h3>
                {filteredEvents.length === 0 ? (
                  <p className="text-sm text-gray-500">No events scheduled</p>
                ) : (
                  <div className="space-y-3 max-h-64 overflow-y-auto">
                    {filteredEvents.slice(0, 5).map(event => (
                      <button
                        key={event.id}
                        onClick={() => setSelectedEvent(event)}
                        className="w-full text-left p-2 rounded-lg hover:bg-gray-50 transition-colors"
                      >
                        <div className="flex items-start gap-3">
                          <div
                            className="w-2 h-2 rounded-full mt-1.5 flex-shrink-0"
                            style={{ backgroundColor: event.color }}
                          />
                          <div>
                            <p className="text-sm font-medium text-gray-900">{event.title}</p>
                            <p className="text-xs text-gray-500">
                              {new Date(event.date).toLocaleDateString('en-US', {
                                month: 'short',
                                day: 'numeric',
                              })}
                            </p>
                          </div>
                        </div>
                      </button>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
