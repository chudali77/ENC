'use client'

import { useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { usePathname } from 'next/navigation'
import { 
  LayoutDashboard, 
  Mountain, 
  Trophy, 
  Calendar, 
  Users, 
  BookOpen,
  Settings,
  LogOut,
  Home,
  UserPlus,
  Menu,
  X
} from 'lucide-react'

const sidebarLinkGroups = [
  {
    title: 'Overview',
    links: [
      { href: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
    ]
  },
  {
    title: 'Activities Management',
    links: [
      { href: '/dashboard/hiking', label: 'Hiking', icon: Mountain },
      { href: '/dashboard/sports', label: 'Sports Events', icon: Trophy },
      { href: '/dashboard/events', label: 'Other Events', icon: Calendar },
    ]
  },
  {
    title: 'Reports & Analytics',
    links: [
      { href: '/dashboard/sports/reports', label: 'Sports Reports', icon: Trophy },
    ]
  },
  {
    title: 'Content Management',
    links: [
      { href: '/dashboard/cms', label: 'Homepage CMS', icon: BookOpen },
      { href: '/dashboard/blog', label: 'Blog Posts', icon: BookOpen },
      { href: '/dashboard/calendar', label: 'Calendar Events', icon: Calendar },
    ]
  },
  {
    title: 'User Management',
    links: [
      { href: '/dashboard/users', label: 'Users', icon: Users },
    ]
  }
]

export default function DashboardSidebar() {
  const pathname = usePathname()
  const [isOpen, setIsOpen] = useState(false)

  const handleLogout = async () => {
    await fetch('/api/auth/logout', { method: 'POST', credentials: 'include' })
    window.location.href = '/login'
  }

  const closeSidebar = () => setIsOpen(false)

  return (
    <>
      {/* Mobile Header */}
      <div className="lg:hidden fixed top-0 left-0 right-0 z-50 bg-gradient-to-r from-gray-900 via-blue-900 to-indigo-900 shadow-lg">
        <div className="flex items-center justify-between p-4">
          <Link href="/" className="flex items-center space-x-2">
            <Mountain className="h-8 w-8 text-blue-400" />
            <span className="text-lg font-bold text-white">Infinite Nepal</span>
          </Link>
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="p-2 rounded-lg text-white hover:bg-white/10 transition-colors"
          >
            {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Overlay */}
      {isOpen && (
        <div 
          className="lg:hidden fixed inset-0 bg-black/50 z-40"
          onClick={closeSidebar}
        />
      )}

      {/* Sidebar */}
      <aside className={`fixed left-0 top-0 h-screen w-64 bg-gradient-to-b from-gray-900 via-blue-900 to-indigo-900 text-white shadow-2xl z-50 transition-transform duration-300 lg:translate-x-0 ${
        isOpen ? 'translate-x-0' : '-translate-x-full'
      }`}>
        {/* Animated Background Effect */}
        <div className="absolute inset-0 bg-gradient-to-br from-blue-600/10 via-transparent to-indigo-600/10 animate-pulse"></div>
        
        <div className="relative p-4 lg:p-6">
          <Link href="/" className="flex items-center space-x-3 group" onClick={closeSidebar}>
            <div className="relative flex-shrink-0">
              <Image
                src="/logo.svg" 
                alt="Infinite Computer Solutions" 
                width={120}
                height={40}
                className="h-8 lg:h-10 w-auto brightness-0 invert group-hover:opacity-90 transition-opacity duration-300" 
              />
              <div className="absolute -inset-1 bg-blue-500/20 rounded-lg blur-md group-hover:bg-blue-400/30 transition-all"></div>
            </div>
            <div>
              <span className="text-lg lg:text-xl font-bold bg-gradient-to-r from-blue-300 to-indigo-300 bg-clip-text text-transparent">
                Infinite Nepal
              </span>
              <div className="text-xs text-blue-300/70">Admin Portal</div>
            </div>
          </Link>
        </div>

        <nav className="relative px-3 lg:px-4 space-y-6 mt-4 lg:mt-8 overflow-y-auto max-h-[calc(100vh-200px)]">
          {sidebarLinkGroups.map((group) => (
            <div key={group.title}>
              <div className="px-3 mb-2">
                <h3 className="text-xs font-semibold text-blue-300/60 uppercase tracking-wider">
                  {group.title}
                </h3>
              </div>
              <div className="space-y-1">
                {group.links.map((link) => {
                  const Icon = link.icon
                  const isActive = pathname === link.href
                  
                  return (
                    <Link
                      key={link.href}
                      href={link.href}
                      onClick={closeSidebar}
                      className={`group relative flex items-center space-x-3 px-3 lg:px-4 py-2.5 lg:py-3 rounded-xl transition-all duration-300 ${
                        isActive
                          ? 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-lg shadow-blue-500/50'
                          : 'text-gray-300 hover:bg-white/10 hover:text-white'
                      }`}
                    >
                      {isActive && (
                        <div className="absolute inset-0 bg-gradient-to-r from-blue-400/20 to-indigo-400/20 rounded-xl blur-sm"></div>
                      )}
                      <Icon className={`h-5 w-5 relative z-10 flex-shrink-0 ${isActive ? 'animate-pulse' : ''}`} />
                      <span className="relative z-10 font-medium text-sm lg:text-base truncate">{link.label}</span>
                      {isActive && (
                        <div className="absolute right-3 w-2 h-2 bg-blue-300 rounded-full animate-pulse"></div>
                      )}
                    </Link>
                  )
                })}
              </div>
            </div>
          ))}
        </nav>

        <div className="absolute bottom-0 left-0 right-0 p-3 lg:p-4 border-t border-white/10 backdrop-blur-sm bg-black/20">
          <Link
            href="/"
            onClick={closeSidebar}
            className="flex items-center space-x-3 px-3 lg:px-4 py-2.5 lg:py-3 rounded-xl text-gray-300 hover:bg-white/10 hover:text-white transition-all duration-300 mb-2 group"
          >
            <Home className="h-5 w-5 group-hover:scale-110 transition-transform flex-shrink-0" />
            <span className="font-medium text-sm lg:text-base">Back to Site</span>
          </Link>
          <button
            onClick={handleLogout}
            className="w-full flex items-center space-x-3 px-3 lg:px-4 py-2.5 lg:py-3 rounded-xl bg-gradient-to-r from-red-500/20 to-red-600/20 text-red-300 hover:from-red-500/30 hover:to-red-600/30 hover:text-red-200 transition-all duration-300 group border border-red-500/30"
          >
            <LogOut className="h-5 w-5 group-hover:scale-110 transition-transform flex-shrink-0" />
            <span className="font-medium text-sm lg:text-base">Logout</span>
          </button>
        </div>
      </aside>
    </>
  )
}
