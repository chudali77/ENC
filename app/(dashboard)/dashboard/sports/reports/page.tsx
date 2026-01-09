'use client'

import { useState, useEffect } from 'react'
import { Download, Filter, TrendingUp, Users, Calendar, BarChart3, PieChart, Activity } from 'lucide-react'
import { Card, CardContent, CardHeader } from '@/components/ui/Card'
import Button from '@/components/ui/Button'
import Badge from '@/components/ui/Badge'

interface Participation {
  id: string
  weekStart: string
  status: string
  snapshotVenue: string
  snapshotTime: string
  timestamp: string
  user: {
    id: string
    name: string
    email: string
    department: string | null
  }
  event: {
    sportName: string
    day: string
    startTime: string
    endTime: string
    venue: string
  }
}

interface SportsEvent {
  id: string
  sportName: string
  day: string
}

interface WeekOption {
  label: string
  value: string
}

export default function SportsReportsPage() {
  const [participations, setParticipations] = useState<Participation[]>([])
  const [events, setEvents] = useState<SportsEvent[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [filters, setFilters] = useState({
    weekStart: '',
    eventId: '',
    status: '',
    day: '',
    sportName: ''
  })
  const [weekOptions, setWeekOptions] = useState<WeekOption[]>([])

  useEffect(() => {
    fetchEvents()
    generateWeekOptions()
  }, [])

  useEffect(() => {
    fetchParticipations()
  }, [filters])

  const generateWeekOptions = () => {
    const weeks: WeekOption[] = []
    const today = new Date()
    
    // Generate last 8 weeks and next 4 weeks
    for (let i = -8; i <= 4; i++) {
      const weekDate = new Date(today)
      weekDate.setDate(today.getDate() + (i * 7))
      const monday = getWeekStart(weekDate)
      const sunday = new Date(monday)
      sunday.setDate(monday.getDate() + 6)
      
      weeks.push({
        label: `${monday.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })} - ${sunday.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}`,
        value: monday.toISOString().split('T')[0]
      })
    }
    
    setWeekOptions(weeks.reverse())
  }

  const getWeekStart = (date: Date) => {
    const d = new Date(date)
    const day = d.getDay()
    const diff = d.getDate() - day + (day === 0 ? -6 : 1)
    const monday = new Date(d.setDate(diff))
    monday.setHours(0, 0, 0, 0)
    return monday
  }

  const fetchEvents = async () => {
    try {
      const res = await fetch('/api/sports')
      if (res.ok) {
        const data = await res.json()
        setEvents(data)
      }
    } catch (error) {
      console.error('Error fetching events:', error)
    }
  }

  const fetchParticipations = async () => {
    try {
      const params = new URLSearchParams()
      if (filters.weekStart) params.set('weekStart', filters.weekStart)
      if (filters.eventId) params.set('eventId', filters.eventId)
      if (filters.status) params.set('status', filters.status)

      const res = await fetch(`/api/sports/reports?${params}`)
      if (res.ok) {
        const data = await res.json()
        
        // Apply frontend filters for day and sportName
        let filtered = data
        if (filters.day) {
          filtered = filtered.filter((p: Participation) => p.event.day === filters.day)
        }
        if (filters.sportName) {
          filtered = filtered.filter((p: Participation) => p.event.sportName === filters.sportName)
        }
        
        setParticipations(filtered)
      }
    } catch (error) {
      console.error('Error fetching participations:', error)
    } finally {
      setIsLoading(false)
    }
  }

  const exportToCSV = () => {
    const headers = ['Employee Name', 'Email', 'Department', 'Sport', 'Day', 'Time', 'Venue', 'Week Start', 'Status', 'Timestamp']
    const rows = participations.map(p => [
      p.user.name,
      p.user.email,
      p.user.department || 'N/A',
      p.event.sportName,
      p.event.day,
      p.snapshotTime,
      p.snapshotVenue,
      new Date(p.weekStart).toLocaleDateString(),
      p.status,
      new Date(p.timestamp).toLocaleString()
    ])

    const csv = [headers, ...rows].map(row => row.join(',')).join('\n')
    const blob = new Blob([csv], { type: 'text/csv' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `sports-report-${new Date().toISOString().split('T')[0]}.csv`
    a.click()
    URL.revokeObjectURL(url)
  }

  const getStats = () => {
    const totalParticipations = participations.length
    const inCount = participations.filter(p => p.status === 'IN').length
    const outCount = participations.filter(p => p.status === 'OUT').length
    const uniqueEmployees = new Set(participations.map(p => p.user.id)).size

    // Sport-wise participation
    const sportStats: { [key: string]: { in: number; out: number } } = {}
    participations.forEach(p => {
      if (!sportStats[p.event.sportName]) {
        sportStats[p.event.sportName] = { in: 0, out: 0 }
      }
      if (p.status === 'IN') sportStats[p.event.sportName].in++
      else sportStats[p.event.sportName].out++
    })

    // Department-wise participation
    const deptStats: { [key: string]: number } = {}
    participations.filter(p => p.status === 'IN').forEach(p => {
      const dept = p.user.department || 'Not Specified'
      deptStats[dept] = (deptStats[dept] || 0) + 1
    })

    // Day-wise participation
    const dayStats: { [key: string]: number } = {}
    participations.filter(p => p.status === 'IN').forEach(p => {
      dayStats[p.event.day] = (dayStats[p.event.day] || 0) + 1
    })

    // Venue-wise participation
    const venueStats: { [key: string]: number } = {}
    participations.filter(p => p.status === 'IN').forEach(p => {
      venueStats[p.snapshotVenue] = (venueStats[p.snapshotVenue] || 0) + 1
    })

    // Most active employees
    const employeeStats: { [key: string]: { name: string; count: number; department: string } } = {}
    participations.filter(p => p.status === 'IN').forEach(p => {
      if (!employeeStats[p.user.id]) {
        employeeStats[p.user.id] = {
          name: p.user.name,
          count: 0,
          department: p.user.department || 'N/A'
        }
      }
      employeeStats[p.user.id].count++
    })

    return {
      totalParticipations,
      inCount,
      outCount,
      uniqueEmployees,
      sportStats,
      deptStats,
      dayStats,
      venueStats,
      topEmployees: Object.values(employeeStats).sort((a, b) => b.count - a.count).slice(0, 5)
    }
  }

  const stats = getStats()

  return (
    <div className="animate-fade-in">
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-gray-900">Sports Participation Reports</h1>
        <p className="text-gray-600 mt-2">View and analyze employee participation in sports events</p>
      </div>

      {/* Stats Overview */}
      <div className="grid md:grid-cols-4 gap-6 mb-6">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Total Responses</p>
                <p className="text-3xl font-bold text-gray-900 mt-1">{stats.totalParticipations}</p>
              </div>
              <div className="p-3 rounded-full bg-blue-100">
                <TrendingUp className="h-6 w-6 text-blue-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Opted In</p>
                <p className="text-3xl font-bold text-green-600 mt-1">{stats.inCount}</p>
              </div>
              <div className="p-3 rounded-full bg-green-100">
                <Users className="h-6 w-6 text-green-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Opted Out</p>
                <p className="text-3xl font-bold text-red-600 mt-1">{stats.outCount}</p>
              </div>
              <div className="p-3 rounded-full bg-red-100">
                <Users className="h-6 w-6 text-red-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Unique Employees</p>
                <p className="text-3xl font-bold text-purple-600 mt-1">{stats.uniqueEmployees}</p>
              </div>
              <div className="p-3 rounded-full bg-purple-100">
                <Users className="h-6 w-6 text-purple-600" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Filters */}
      <Card className="mb-6">
        <CardContent className="p-4">
          <div className="flex flex-col gap-4">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
              <div className="flex-1">
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Week
                </label>
                <select
                  value={filters.weekStart}
                  onChange={(e) => setFilters({ ...filters, weekStart: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm"
                >
                  <option value="">All Weeks</option>
                  {weekOptions.map((week) => (
                    <option key={week.value} value={week.value}>
                      {week.label}
                    </option>
                  ))}
                </select>
              </div>

              <div className="flex-1">
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Sport
                </label>
                <select
                  value={filters.sportName}
                  onChange={(e) => setFilters({ ...filters, sportName: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm"
                >
                  <option value="">All Sports</option>
                  <option value="Cricket">Cricket</option>
                  <option value="Basketball">Basketball</option>
                  <option value="Badminton">Badminton</option>
                  <option value="Futsal">Futsal</option>
                </select>
              </div>

              <div className="flex-1">
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Day
                </label>
                <select
                  value={filters.day}
                  onChange={(e) => setFilters({ ...filters, day: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm"
                >
                  <option value="">All Days</option>
                  <option value="SATURDAY">Saturday</option>
                  <option value="SUNDAY">Sunday</option>
                </select>
              </div>

              <div className="flex-1">
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Status
                </label>
                <select
                  value={filters.status}
                  onChange={(e) => setFilters({ ...filters, status: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm"
                >
                  <option value="">All Status</option>
                  <option value="IN">Opted In</option>
                  <option value="OUT">Opted Out</option>
                </select>
              </div>

              <div className="flex items-end">
                <Button onClick={exportToCSV} variant="outline" className="w-full">
                  <Download className="h-4 w-4 mr-2" />
                  Export CSV
                </Button>
              </div>
            </div>

            {Object.values(filters).some(v => v) && (
              <div className="flex items-center gap-2">
                <span className="text-sm text-gray-600">Active Filters:</span>
                <Button
                  onClick={() => setFilters({ weekStart: '', eventId: '', status: '', day: '', sportName: '' })}
                  variant="ghost"
                  size="sm"
                >
                  Clear All
                </Button>
              </div>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Analytics Grid */}
      {!isLoading && participations.length > 0 && (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-6">
          {/* Sport-wise Analytics */}
          <Card>
            <CardHeader>
              <div className="flex items-center gap-2">
                <BarChart3 className="h-5 w-5 text-blue-600" />
                <h3 className="text-lg font-semibold text-gray-900">Sport-wise Participation</h3>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {Object.entries(stats.sportStats).map(([sport, counts]) => (
                  <div key={sport} className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="text-2xl">
                        {sport === 'Cricket' ? '🏏' : sport === 'Basketball' ? '🏀' : sport === 'Badminton' ? '🏸' : '⚽'}
                      </span>
                      <span className="font-medium text-gray-900">{sport}</span>
                    </div>
                    <div className="flex gap-3">
                      <Badge variant="success">{counts.in} In</Badge>
                      <Badge variant="danger">{counts.out} Out</Badge>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Day-wise Analytics */}
          <Card>
            <CardHeader>
              <div className="flex items-center gap-2">
                <Calendar className="h-5 w-5 text-purple-600" />
                <h3 className="text-lg font-semibold text-gray-900">Day-wise Participation</h3>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {Object.entries(stats.dayStats).map(([day, count]) => (
                  <div key={day}>
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-medium text-gray-900">{day}</span>
                      <span className="text-sm font-semibold text-gray-700">{count} participants</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div
                        className="bg-purple-600 h-2 rounded-full transition-all"
                        style={{ width: `${(count / stats.inCount) * 100}%` }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Venue Analytics */}
          <Card>
            <CardHeader>
              <div className="flex items-center gap-2">
                <PieChart className="h-5 w-5 text-green-600" />
                <h3 className="text-lg font-semibold text-gray-900">Venue Popularity</h3>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {Object.entries(stats.venueStats).sort((a, b) => b[1] - a[1]).map(([venue, count]) => (
                  <div key={venue} className="flex items-center justify-between">
                    <span className="text-gray-700">{venue}</span>
                    <Badge variant="info">{count} visits</Badge>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Department Analytics */}
          <Card>
            <CardHeader>
              <div className="flex items-center gap-2">
                <Users className="h-5 w-5 text-orange-600" />
                <h3 className="text-lg font-semibold text-gray-900">Department Participation</h3>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {Object.entries(stats.deptStats).sort((a, b) => b[1] - a[1]).slice(0, 5).map(([dept, count]) => (
                  <div key={dept} className="flex items-center justify-between">
                    <span className="text-gray-700 text-sm">{dept}</span>
                    <Badge>{count}</Badge>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Top Participants */}
          <Card>
            <CardHeader>
              <div className="flex items-center gap-2">
                <Activity className="h-5 w-5 text-indigo-600" />
                <h3 className="text-lg font-semibold text-gray-900">Most Active Employees</h3>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {stats.topEmployees.map((emp, index) => (
                  <div key={emp.name} className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold ${
                        index === 0 ? 'bg-yellow-100 text-yellow-700' :
                        index === 1 ? 'bg-gray-100 text-gray-700' :
                        index === 2 ? 'bg-orange-100 text-orange-700' :
                        'bg-blue-50 text-blue-700'
                      }`}>
                        {index + 1}
                      </div>
                      <div>
                        <div className="font-medium text-gray-900 text-sm">{emp.name}</div>
                        <div className="text-xs text-gray-500">{emp.department}</div>
                      </div>
                    </div>
                    <Badge variant="success">{emp.count} times</Badge>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Participation Rate */}
          <Card>
            <CardHeader>
              <div className="flex items-center gap-2">
                <TrendingUp className="h-5 w-5 text-green-600" />
                <h3 className="text-lg font-semibold text-gray-900">Participation Rate</h3>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm text-gray-600">Acceptance Rate</span>
                    <span className="text-lg font-bold text-green-600">
                      {stats.totalParticipations > 0 ? Math.round((stats.inCount / stats.totalParticipations) * 100) : 0}%
                    </span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-3">
                    <div
                      className="bg-green-600 h-3 rounded-full transition-all"
                      style={{ width: `${stats.totalParticipations > 0 ? (stats.inCount / stats.totalParticipations) * 100 : 0}%` }}
                    ></div>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4 pt-4 border-t">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-green-600">{stats.inCount}</div>
                    <div className="text-xs text-gray-600">Opted In</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-red-600">{stats.outCount}</div>
                    <div className="text-xs text-gray-600">Opted Out</div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      {/* Participations Table */}
      <Card>
        <CardHeader>
          <h2 className="text-xl font-semibold text-gray-900">Participation Details</h2>
        </CardHeader>
        <CardContent className="p-0">
          {isLoading ? (
            <div className="p-8 text-center text-gray-500">Loading...</div>
          ) : participations.length === 0 ? (
            <div className="p-8 text-center text-gray-500">No participation records found</div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50 border-b">
                  <tr>
                    <th className="text-left px-6 py-3 text-xs font-medium text-gray-500 uppercase">
                      Employee
                    </th>
                    <th className="text-left px-6 py-3 text-xs font-medium text-gray-500 uppercase">
                      Department
                    </th>
                    <th className="text-left px-6 py-3 text-xs font-medium text-gray-500 uppercase">
                      Sport
                    </th>
                    <th className="text-left px-6 py-3 text-xs font-medium text-gray-500 uppercase">
                      Time & Venue
                    </th>
                    <th className="text-left px-6 py-3 text-xs font-medium text-gray-500 uppercase">
                      Week
                    </th>
                    <th className="text-left px-6 py-3 text-xs font-medium text-gray-500 uppercase">
                      Status
                    </th>
                    <th className="text-left px-6 py-3 text-xs font-medium text-gray-500 uppercase">
                      Timestamp
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {participations.map((participation) => (
                    <tr key={participation.id} className="hover:bg-gray-50">
                      <td className="px-6 py-4">
                        <div className="font-medium text-gray-900">{participation.user.name}</div>
                        <div className="text-sm text-gray-500">{participation.user.email}</div>
                      </td>
                      <td className="px-6 py-4 text-gray-600">
                        {participation.user.department || 'N/A'}
                      </td>
                      <td className="px-6 py-4">
                        <div className="font-medium text-gray-900">{participation.event.sportName}</div>
                        <div className="text-sm text-gray-500">{participation.event.day}</div>
                      </td>
                      <td className="px-6 py-4 text-gray-600">
                        <div>{participation.snapshotTime}</div>
                        <div className="text-sm text-gray-500">{participation.snapshotVenue}</div>
                      </td>
                      <td className="px-6 py-4 text-gray-600">
                        {new Date(participation.weekStart).toLocaleDateString()}
                      </td>
                      <td className="px-6 py-4">
                        <Badge variant={participation.status === 'IN' ? 'success' : 'danger'}>
                          {participation.status}
                        </Badge>
                      </td>
                      <td className="px-6 py-4 text-gray-600 text-sm">
                        {new Date(participation.timestamp).toLocaleString()}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
