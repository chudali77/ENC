import { redirect } from 'next/navigation'
import { getSession, isAdmin } from '@/lib/auth'
import DashboardSidebar from './DashboardSidebar'

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const session = await getSession()
  const admin = await isAdmin()

  if (!session) {
    redirect('/login')
  }

  if (!admin) {
    redirect('/')
  }

  return (
    <div className="min-h-screen bg-gray-100">
      <DashboardSidebar />
      <main className="lg:ml-64 min-h-screen">
        <div className="p-4 sm:p-6 lg:p-8 pt-20 lg:pt-8">
          {children}
        </div>
      </main>
    </div>
  )
}
