export default function EventDetailLoading() {
  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8 animate-pulse">
      <div className="max-w-4xl mx-auto">
        {/* Back Button Skeleton */}
        <div className="h-6 w-32 bg-gray-200 rounded mb-6"></div>

        {/* Event Card Skeleton */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden mb-6">
          {/* Image Skeleton */}
          <div className="h-64 w-full bg-gray-200"></div>
          
          <div className="p-6">
            {/* Status Badge Skeleton */}
            <div className="h-6 w-24 bg-gray-200 rounded-full mb-4"></div>

            {/* Title Skeleton */}
            <div className="h-8 w-3/4 bg-gray-200 rounded mb-4"></div>

            {/* Details Grid Skeleton */}
            <div className="grid sm:grid-cols-2 gap-4 mb-6">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="flex items-center">
                  <div className="h-5 w-5 bg-gray-200 rounded mr-2"></div>
                  <div>
                    <div className="h-4 w-24 bg-gray-200 rounded mb-1"></div>
                    <div className="h-4 w-32 bg-gray-200 rounded"></div>
                  </div>
                </div>
              ))}
            </div>

            {/* Participate Button Skeleton */}
            <div className="h-12 w-full bg-gray-200 rounded mb-6"></div>
          </div>
        </div>

        {/* Event Details Card Skeleton */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="h-6 w-48 bg-gray-200 rounded mb-4"></div>
          <div className="space-y-3">
            <div className="h-4 w-full bg-gray-200 rounded"></div>
            <div className="h-4 w-full bg-gray-200 rounded"></div>
            <div className="h-4 w-3/4 bg-gray-200 rounded"></div>
          </div>

          <div className="mt-6 pt-6 border-t">
            <div className="h-4 w-32 bg-gray-200 rounded mb-2"></div>
            <div className="h-4 w-48 bg-gray-200 rounded"></div>
          </div>
        </div>
      </div>
    </div>
  )
}
