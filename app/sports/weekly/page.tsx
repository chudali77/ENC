'use client'

import { useState, useEffect } from 'react'
import { Trophy, Clock, MapPin, Calendar, CheckCircle, XCircle, LogIn } from 'lucide-react'
import { Card, CardContent } from '@/components/ui/Card'
import Button from '@/components/ui/Button'
import Badge from '@/components/ui/Badge'
import Link from 'next/link'

interface SportsEvent {
  id: string
  sportName: string
  day: string
  startTime: string
  endTime: string
  venue: string
  isActive: boolean
  isRecurring: boolean
}

interface User {
  id: string
  name: string
  email: string
  role: string
}

export default function WeeklySportsPage() {
  const [events, setEvents] = useState<SportsEvent[]>([])
  const [user, setUser] = useState<User | null>(null)
  const [participations, setParticipations] = useState<{ [key: string]: string }>({})
  const [isLoading, setIsLoading] = useState(true)
  const [processingEvent, setProcessingEvent] = useState<string | null>(null)

  useEffect(() => {
    checkAuth()
    fetchEvents()
  }, [])

  const checkAuth = async () => {
    try {
      const res = await fetch('/api/auth/me')
      if (res.ok) {
        const data = await res.json()
        setUser(data.user)
        if (data.user) {
          await fetchParticipations()
        }
      }
    } catch (error) {
      console.error('Error checking auth:', error)
    }
  }

  const fetchEvents = async () => {
    try {
      const res = await fetch('/api/sports')
      if (res.ok) {
        const data = await res.json()
        setEvents(data.filter((e: SportsEvent) => e.isActive))
      }
    } catch (error) {
      console.error('Error fetching events:', error)
    } finally {
      setIsLoading(false)
    }
  }

  const fetchParticipations = async () => {
    try {
      const weekStart = getWeekStart()
      const res = await fetch(`/api/sports/participate?weekStart=${weekStart.toISOString()}`)
      if (res.ok) {
        const data = await res.json()
        const participationsMap: { [key: string]: string } = {}
        data.forEach((p: any) => {
          participationsMap[p.eventId] = p.status
        })
        setParticipations(participationsMap)
      }
    } catch (error) {
      console.error('Error fetching participations:', error)
    }
  }

  const getWeekStart = () => {
    const now = new Date()
    const day = now.getDay()
    const diff = now.getDate() - day + (day === 0 ? -6 : 1) // Adjust to Monday
    const weekStart = new Date(now.setDate(diff))
    weekStart.setHours(0, 0, 0, 0)
    return weekStart
  }

  const handleParticipation = async (event: SportsEvent, status: string) => {
    if (!user) {
      alert('Please log in to participate')
      return
    }

    setProcessingEvent(event.id)
    try {
      const weekStart = getWeekStart()
      const res = await fetch('/api/sports/participate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify({
          eventId: event.id,
          weekStart: weekStart.toISOString(),
          status,
          snapshotVenue: event.venue,
          snapshotTime: `${event.startTime} - ${event.endTime}`
        })
      })

      if (res.ok) {
        setParticipations({ ...participations, [event.id]: status })
      } else {
        alert('Failed to update participation')
      }
    } catch (error) {
      console.error('Error updating participation:', error)
      alert('Failed to update participation')
    } finally {
      setProcessingEvent(null)
    }
  }

  const getSportIcon = (sport: string) => {
    const icons: { [key: string]: string } = {
      'Cricket': '🏏',
      'Basketball': '🏀',
      'Badminton': '🏸',
      'Futsal': '⚽'
    }
    return icons[sport] || '🏆'
  }

  const groupedEvents: { [key: string]: SportsEvent[] } = {}
  events.forEach(event => {
    if (!groupedEvents[event.day]) {
      groupedEvents[event.day] = []
    }
    groupedEvents[event.day].push(event)
  })

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-blue-50 to-indigo-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-full mb-4">
            <Trophy className="h-8 w-8 text-white" />
          </div>
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Weekly Sports Events</h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Join your colleagues in our weekly sports activities. Stay active, build connections, and have fun!
          </p>
          {!user && (
            <div className="mt-6 p-4 bg-blue-50 rounded-lg inline-block">
              <p className="text-blue-900 mb-2">Sign in to participate in sports events</p>
              <Link href="/login">
                <Button size="sm">
                  <LogIn className="h-4 w-4 mr-2" />
                  Sign In
                </Button>
              </Link>
            </div>
          )}
        </div>

        {isLoading ? (
          <div className="text-center py-12">
            <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
            <p className="mt-4 text-gray-600">Loading sports events...</p>
          </div>
        ) : events.length === 0 ? (
          <Card>
            <CardContent className="p-12 text-center">
              <Trophy className="h-16 w-16 text-gray-400 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-900 mb-2">No Sports Events Yet</h3>
              <p className="text-gray-600">Check back soon for upcoming sports activities!</p>
            </CardContent>
          </Card>
        ) : (
          <div className="space-y-12">
            {Object.entries(groupedEvents).map(([day, dayEvents]) => (
              <div key={day}>
                <div className="flex items-center mb-6">
                  <Calendar className="h-6 w-6 text-primary-600 mr-2" />
                  <h2 className="text-2xl font-bold text-gray-900">{day}S</h2>
                  <div className="flex-1 ml-4 h-px bg-gradient-to-r from-primary-200 to-transparent"></div>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {dayEvents.map((event) => {
                    const currentStatus = participations[event.id]
                    const isIn = currentStatus === 'IN'
                    const isOut = currentStatus === 'OUT'

                    return (
                      <Card
                        key={event.id}
                        className="hover:shadow-lg transition-shadow duration-300"
                      >
                        <CardContent className="p-6">
                          <div className="flex items-start justify-between mb-4">
                            <div className="flex items-center">
                              <span className="text-4xl mr-3">{getSportIcon(event.sportName)}</span>
                              <div>
                                <h3 className="text-xl font-bold text-gray-900">{event.sportName}</h3>
                                <Badge className="mt-1 bg-blue-100 text-blue-700">
                                  {day}
                                </Badge>
                              </div>
                            </div>
                          </div>

                          <div className="space-y-3 mb-6">
                            <div className="flex items-center text-gray-600">
                              <Clock className="h-5 w-5 mr-2 flex-shrink-0" />
                              <span>{event.startTime} - {event.endTime}</span>
                            </div>
                            <div className="flex items-center text-gray-600">
                              <MapPin className="h-5 w-5 mr-2 flex-shrink-0" />
                              <span>{event.venue}</span>
                            </div>
                          </div>

                          {user ? (
                            <div className="flex gap-3">
                              <Button
                                onClick={() => handleParticipation(event, 'IN')}
                                disabled={processingEvent === event.id}
                                variant={isIn ? 'primary' : 'outline'}
                                className={`flex-1 ${isIn ? 'bg-green-600 hover:bg-green-700' : ''}`}
                              >
                                <CheckCircle className="h-4 w-4 mr-2" />
                                I'm In
                              </Button>
                              <Button
                                onClick={() => handleParticipation(event, 'OUT')}
                                disabled={processingEvent === event.id}
                                variant={isOut ? 'danger' : 'outline'}
                                className={`flex-1 ${isOut ? 'bg-red-600 hover:bg-red-700' : ''}`}
                              >
                                <XCircle className="h-4 w-4 mr-2" />
                                I'm Out
                              </Button>
                            </div>
                          ) : (
                            <div className="text-center p-3 bg-gray-50 rounded-lg">
                              <p className="text-sm text-gray-600">Sign in to participate</p>
                            </div>
                          )}
                        </CardContent>
                      </Card>
                    )
                  })}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
