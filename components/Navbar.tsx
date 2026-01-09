'use client'

import Link from 'next/link'
import Image from 'next/image'
import { useState, useEffect, useCallback, memo } from 'react'
import { Menu, X, Mountain, User, LogOut } from 'lucide-react'
import { usePathname } from 'next/navigation'

interface UserData {
  name: string
  role: string
}

function Navbar() {
  const pathname = usePathname()
  const [isOpen, setIsOpen] = useState(false)
  const [user, setUser] = useState<UserData | null>(null)
  const [isCheckingAuth, setIsCheckingAuth] = useState(true)

  useEffect(() => {
    // Check for user session - only show EMPLOYEE users in public navbar
    const checkAuth = async () => {
      try {
        const res = await fetch('/api/auth/me', {
          credentials: 'include',
          cache: 'no-store'
        })
        if (res.ok) {
          const data = await res.json()
          // Only show employee users in public navbar, not admins
          if (data.user.role === 'EMPLOYEE') {
            setUser(data.user)
          } else {
            setUser(null)
          }
        } else {
          setUser(null)
        }
      } catch {
        setUser(null)
      } finally {
        setIsCheckingAuth(false)
      }
    }
    checkAuth()
  }, [pathname])

  const handleLogout = useCallback(async () => {
    try {
      await fetch('/api/auth/logout', { 
        method: 'POST',
        credentials: 'include'
      })
      setUser(null)
      window.location.href = '/'
    } catch (error) {
      console.error('Logout failed:', error)
    }
  }, [])

  const toggleMenu = useCallback(() => {
    setIsOpen(prev => !prev)
  }, [])

  // Hide navbar inside admin dashboard to keep the UI clean
  if (pathname?.startsWith('/dashboard')) {
    return null
  }

  const navLinks = [
    { href: '/', label: 'Home' },
    { href: '/hiking', label: 'Hiking' },
    { href: '/sports/weekly', label: 'Weekly Sports' },
    { href: '/sports', label: 'Sports Events' },
    { href: '/events', label: 'Events' },
    { href: '/calendar', label: 'Event Calendar' },
    { href: '/blog', label: 'Blog' },
  ]

  const isActive = (href: string) => {
    if (href === '/') return pathname === '/'
    return pathname.startsWith(href)
  }

  return (
    <nav className="bg-primary-700 shadow-lg sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-14 sm:h-16">
          {/* Logo */}
          <div className="flex items-center min-w-0 flex-shrink-0">
            <Link href="/" className="flex items-center space-x-2 sm:space-x-3">
              <img src="/logo.svg" alt="Infinite Computer Solutions" className="h-8 sm:h-10 w-auto brightness-0 invert flex-shrink-0" />
              <div className="flex flex-col min-w-0">
                <span className="text-[10px] sm:text-xs text-white/80 font-medium truncate">Nepal Employee Committee</span>
              </div>
            </Link>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-1 xl:space-x-4">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`px-2 xl:px-3 py-2 rounded-md text-sm font-medium transition-colors whitespace-nowrap ${
                  isActive(link.href)
                    ? 'text-white bg-primary-800'
                    : 'text-white/90 hover:text-white hover:bg-primary-600'
                }`}
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* Auth Buttons */}
          <div className="hidden lg:flex items-center space-x-2 xl:space-x-3">
            {user ? (
              <div className="flex items-center space-x-2 xl:space-x-3">
                <div className="flex items-center space-x-2 px-2 xl:px-3 py-2 bg-primary-800 rounded-md">
                  <User className="h-4 w-4 text-white flex-shrink-0" />
                  <span className="text-sm font-medium text-white truncate max-w-[100px] xl:max-w-none">{user.name}</span>
                </div>
                <button
                  onClick={handleLogout}
                  className="flex items-center space-x-1 px-2 xl:px-3 py-2 text-sm font-medium text-white hover:bg-primary-600 rounded-md transition-colors"
                >
                  <LogOut className="h-4 w-4" />
                  <span className="hidden xl:inline">Logout</span>
                </button>
              </div>
            ) : (
              <>
                <Link
                  href="/login"
                  className="px-3 xl:px-4 py-2 text-sm font-medium text-white hover:text-white/80 transition-colors"
                >
                  Login
                </Link>
                <Link
                  href="/signup"
                  className="px-3 xl:px-4 py-2 text-sm font-medium text-primary-700 bg-white rounded-md hover:bg-gray-100 transition-colors"
                >
                  Sign Up
                </Link>
              </>
            )}
          </div>

          {/* Mobile menu button */}
          <div className="lg:hidden flex items-center">
            <button
              onClick={toggleMenu}
              className="p-2 rounded-md text-white hover:bg-primary-600"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation */}
      {isOpen && (
        <div className="lg:hidden animate-slide-down">
          <div className="px-2 pt-2 pb-3 space-y-1 bg-white border-t">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className={`block px-3 py-2 rounded-md text-base font-medium ${
                  isActive(link.href)
                    ? 'text-primary-600 bg-primary-50'
                    : 'text-gray-700 hover:text-primary-600 hover:bg-gray-50'
                }`}
              >
                {link.label}
              </Link>
            ))}
            <div className="border-t pt-3 mt-3">
              {user ? (
                <>
                  <div className="px-3 py-2 text-sm text-gray-500 font-medium">
                    Signed in as {user.name}
                  </div>
                  <button
                    onClick={handleLogout}
                    className="block w-full text-left px-3 py-2 text-base font-medium text-red-600"
                  >
                    Logout
                  </button>
                </>
              ) : (
                <>
                  <Link
                    href="/login"
                    onClick={() => setIsOpen(false)}
                    className="block px-3 py-2 text-base font-medium text-gray-700"
                  >
                    Login
                  </Link>
                  <Link
                    href="/signup"
                    onClick={() => setIsOpen(false)}
                    className="block px-3 py-2 text-base font-medium text-primary-600"
                  >
                    Sign Up
                  </Link>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </nav>
  )
}

export default memo(Navbar)
