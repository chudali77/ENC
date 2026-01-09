import { Loader2 } from 'lucide-react'
import { Card, CardContent } from '@/components/ui/Card'

export function StatsSkeleton() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
      {[1, 2, 3, 4].map((i) => (
        <Card key={i} className="animate-pulse">
          <CardContent className="p-6 text-center">
            <div className="h-12 w-12 bg-primary-100 rounded-full mx-auto mb-4"></div>
            <div className="h-6 bg-gray-200 rounded w-16 mx-auto mb-2"></div>
            <div className="h-4 bg-gray-100 rounded w-24 mx-auto"></div>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}

export function EventsSkeleton() {
  return (
    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
      {[1, 2, 3].map((i) => (
        <Card key={i} className="animate-pulse">
          <CardContent className="p-6">
            <div className="h-6 bg-gray-200 rounded w-3/4 mb-4"></div>
            <div className="space-y-3">
              <div className="flex items-center gap-2">
                <div className="h-4 w-4 bg-gray-200 rounded"></div>
                <div className="h-4 bg-gray-200 rounded w-32"></div>
              </div>
              <div className="flex items-center gap-2">
                <div className="h-4 w-4 bg-gray-200 rounded"></div>
                <div className="h-4 bg-gray-200 rounded w-24"></div>
              </div>
            </div>
            <div className="h-10 bg-gray-200 rounded mt-4"></div>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}

export function HeroSkeleton() {
  return (
    <section className="relative hero-gradient text-white py-16 sm:py-20 lg:py-24 overflow-hidden">
      <div className="absolute inset-0 bg-black/20" />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="animate-pulse">
          <div className="h-12 bg-white/20 rounded w-3/4 mx-auto mb-6"></div>
          <div className="h-6 bg-white/10 rounded w-1/2 mx-auto mb-8"></div>
          <div className="flex justify-center gap-4">
            <div className="h-12 w-32 bg-white/20 rounded"></div>
            <div className="h-12 w-32 bg-white/10 rounded"></div>
          </div>
        </div>
      </div>
    </section>
  )
}

export function LoadingSpinner() {
  return (
    <div className="flex items-center justify-center py-12">
      <Loader2 className="h-8 w-8 animate-spin text-primary-600" />
    </div>
  )
}
