'use client'

import { useState } from 'react'
import Link from 'next/link'
import { MapPin, Calendar, Users, Clock, Settings, ChevronRight } from 'lucide-react'
import Button from '@/components/ui/Button'

interface Event {
  id: string
  title: string
  description: string
  location: string | null
  date: string | null
  hikeType: string | null
  difficulty: string | null
  duration: string | null
  participationEnabled: boolean
  finalListPublished: boolean
  maxParticipants: number | null
  coordinator: {
    name: string
    email: string
  }
  _count: {
    participations: number
  }
}

export default function ApprovedHikingEvents({ events }: { events: Event[] }) {
  return (
    <div>
      <div className="backdrop-blur-xl bg-white/70 rounded-xl shadow-lg border border-white/20 overflow-hidden">
        <div className="bg-gradient-to-r from-green-500 to-emerald-600 p-4">
          <h2 className="text-xl font-bold text-white">
            ✅ Approved Events ({events.length})
          </h2>
          <p className="text-green-100 text-sm">Manage participation windows and view participants</p>
        </div>

        <div className="p-4">
          {events.length === 0 ? (
            <div className="text-center py-12">
              <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Calendar className="w-8 h-8 text-gray-400" />
              </div>
              <p className="text-gray-600 font-medium">No approved events yet</p>
              <p className="text-gray-500 text-sm mt-1">Approve coordinator applications to get started</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {events.map((event) => (
                <div
                  key={event.id}
                  className="group relative overflow-hidden border-2 border-gray-200 rounded-xl bg-white hover:border-blue-300 transition-all duration-300 hover:shadow-xl"
                >
                  {/* Status Badge */}
                  <div className="absolute top-4 right-4 z-10">
                    {event.finalListPublished ? (
                      <span className="px-3 py-1 bg-gradient-to-r from-green-500 to-green-600 text-white rounded-full text-xs font-semibold shadow-lg">
                        Published
                      </span>
                    ) : event.participationEnabled ? (
                      <span className="px-3 py-1 bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-full text-xs font-semibold shadow-lg animate-pulse">
                        Active
                      </span>
                    ) : (
                      <span className="px-3 py-1 bg-gray-200 text-gray-700 rounded-full text-xs font-semibold">
                        Draft
                      </span>
                    )}
                  </div>

                  <div className="p-6">
                    {/* Event Header */}
                    <h3 className="text-xl font-bold text-gray-900 mb-3 pr-24">
                      {event.title}
                    </h3>

                    {/* Event Meta */}
                    <div className="space-y-2 mb-4">
                      {event.date && (
                        <div className="flex items-center gap-2 text-gray-600">
                          <Calendar className="w-4 h-4 text-blue-500" />
                          <span className="text-sm">
                            {new Date(event.date).toLocaleDateString('en-US', {
                              weekday: 'short',
                              year: 'numeric',
                              month: 'short',
                              day: 'numeric'
                            })}
                          </span>
                        </div>
                      )}

                      {event.location && (
                        <div className="flex items-center gap-2 text-gray-600">
                          <MapPin className="w-4 h-4 text-red-500" />
                          <span className="text-sm">{event.location}</span>
                        </div>
                      )}

                      {event.duration && (
                        <div className="flex items-center gap-2 text-gray-600">
                          <Clock className="w-4 h-4 text-orange-500" />
                          <span className="text-sm">{event.duration}</span>
                        </div>
                      )}
                    </div>

                    {/* Tags */}
                    <div className="flex flex-wrap gap-2 mb-4">
                      {event.hikeType && (
                        <span className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-xs font-medium">
                          {event.hikeType}
                        </span>
                      )}
                      {event.difficulty && (
                        <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                          event.difficulty === 'EASY' ? 'bg-green-100 text-green-700' :
                          event.difficulty === 'MODERATE' ? 'bg-yellow-100 text-yellow-700' :
                          'bg-red-100 text-red-700'
                        }`}>
                          {event.difficulty}
                        </span>
                      )}
                    </div>

                    {/* Participation Stats */}
                    <div className="flex items-center gap-3 p-4 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl mb-4">
                      <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-lg flex items-center justify-center">
                        <Users className="w-5 h-5 text-white" />
                      </div>
                      <div className="flex-1">
                        <div className="text-2xl font-bold text-gray-900">
                          {event._count.participations}
                          <span className="text-sm text-gray-500 font-normal ml-1">
                            / {event.maxParticipants || 14}
                          </span>
                        </div>
                        <div className="text-xs text-gray-600">Participants</div>
                      </div>
                    </div>

                    {/* Coordinator */}
                    <div className="flex items-center gap-3 mb-4 p-3 bg-gray-50 rounded-xl">
                      <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-full flex items-center justify-center text-white font-semibold">
                        {event.coordinator.name.charAt(0).toUpperCase()}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="text-sm font-medium text-gray-900 truncate">
                          {event.coordinator.name}
                        </div>
                        <div className="text-xs text-gray-500 truncate">Coordinator</div>
                      </div>
                    </div>

                    {/* Action Buttons */}
                    <div className="flex gap-2">
                      <Link href={`/dashboard/events/${event.id}`} className="flex-1">
                        <Button className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 rounded-xl shadow-lg shadow-blue-500/30">
                          <Settings className="w-4 h-4" />
                          Manage Event
                        </Button>
                      </Link>
                      <Link href={`/dashboard/events/${event.id}/participants`}>
                        <Button className="bg-gradient-to-r from-indigo-600 to-blue-600 hover:from-indigo-700 hover:to-blue-700 rounded-xl shadow-lg shadow-indigo-500/30">
                          <Users className="w-4 h-4" />
                          <span className="hidden sm:inline">Participants</span>
                        </Button>
                      </Link>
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
