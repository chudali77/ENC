import Link from 'next/link'
import { Mountain, Trophy, Calendar, Users, ArrowRight, Star, MapPin, Clock } from 'lucide-react'
import Button from '@/components/ui/Button'
import { Card, CardContent } from '@/components/ui/Card'
import Badge from '@/components/ui/Badge'
import { prisma } from '@/lib/prisma'
import { formatDate } from '@/lib/utils'
import { getCMSContent, getCMSValue } from '@/lib/cms'

async function getHomePageData() {
  const [upcomingEvents, stats, cmsContent] = await Promise.all([
    prisma.event.findMany({
      where: {
        status: 'APPROVED',
        date: {
          gte: new Date(),
        },
      },
      take: 3,
      orderBy: { date: 'asc' },
      select: {
        id: true,
        title: true,
        type: true,
        date: true,
        location: true,
      }
    }),
    Promise.all([
      prisma.event.count({ where: { status: 'APPROVED', type: 'HIKING' } }),
      prisma.user.count({ where: { role: 'EMPLOYEE' } }),
      prisma.event.count({ where: { status: 'APPROVED', type: 'SPORTS' } }),
      prisma.eventApplication.count({ where: { status: 'APPROVED' } }),
    ]),
    getCMSContent(),
  ])

  return {
    upcomingEvents,
    stats: {
      totalHikes: stats[0],
      totalMembers: stats[1],
      totalSports: stats[2],
      totalParticipants: stats[3],
    },
    cms: cmsContent,
  }
}

// Revalidate every 5 minutes
export const revalidate = 300

export default async function HomePage() {
  const { upcomingEvents, stats, cms } = await getHomePageData()
  return (
    <div className="animate-fade-in">
      {/* Hero Section */}
      <section className="relative hero-gradient text-white py-20 lg:py-32 overflow-hidden">
        <div className="absolute inset-0 bg-black/20" />
        <div className="absolute inset-0 bg-[url('/hero-pattern.svg')] opacity-10" />
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="animate-slide-up">
              <Badge variant="success" className="mb-4 bg-white/20 text-white">
                {getCMSValue(cms, 'hero_badge', 'Nepal Employee Committee')}
              </Badge>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
                {getCMSValue(cms, 'hero_title', 'Your Voice, Your Community, Your Growth')}
              </h1>
              <p className="text-lg md:text-xl text-white/90 mb-8 max-w-xl">
                {getCMSValue(cms, 'hero_subtitle', 'The Nepal Employee Committee connects you with leadership and colleagues through engaging activities, meaningful conversations, and unforgettable experiences.')}
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link href="/events">
                  <Button size="lg" className="bg-white text-primary-700 hover:bg-gray-100 w-full sm:w-auto">
                    {getCMSValue(cms, 'hero_primary_cta', 'Discover Activities')}
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Button>
                </Link>
                <Link href="/signup">
                  <Button size="lg" variant="outline" className="border-white text-white hover:bg-white/10 w-full sm:w-auto">
                    {getCMSValue(cms, 'hero_secondary_cta', 'Join Our Community')}
                  </Button>
                </Link>
              </div>
            </div>
            
            <div className="hidden lg:block">
              <div className="relative">
                <div className="absolute -top-4 -left-4 w-72 h-72 bg-white/10 rounded-full blur-3xl" />
                <div className="absolute -bottom-4 -right-4 w-72 h-72 bg-white/10 rounded-full blur-3xl" />
                <div className="relative grid grid-cols-2 gap-4">
                  <div className="space-y-4">
                    <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 transform hover:scale-105 transition-transform">
                      <Mountain className="h-10 w-10 mb-3" />
                      <h3 className="font-semibold text-lg">{stats.totalHikes}+ Hikes</h3>
                      <p className="text-white/80 text-sm">Organized this year</p>
                    </div>
                    <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 transform hover:scale-105 transition-transform">
                      <Users className="h-10 w-10 mb-3" />
                      <h3 className="font-semibold text-lg">{stats.totalMembers}+ Members</h3>
                      <p className="text-white/80 text-sm">Active employees</p>
                    </div>
                  </div>
                  <div className="space-y-4 mt-8">
                    <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 transform hover:scale-105 transition-transform">
                      <Trophy className="h-10 w-10 mb-3" />
                      <h3 className="font-semibold text-lg">{stats.totalSports}+ Sports</h3>
                      <p className="text-white/80 text-sm">Events organized</p>
                    </div>
                    <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 transform hover:scale-105 transition-transform">
                      <Star className="h-10 w-10 mb-3" />
                      <h3 className="font-semibold text-lg">{stats.totalParticipants}+ Active</h3>
                      <p className="text-white/80 text-sm">Participants</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-12 sm:py-16 lg:py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8 sm:mb-12 lg:mb-16">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 mb-3 sm:mb-4">
              {getCMSValue(cms, 'features_title', 'How We Connect & Engage')}
            </h2>
            <p className="text-base sm:text-lg text-gray-600 max-w-2xl mx-auto">
              {getCMSValue(cms, 'features_subtitle', 'The Nepal Employee Committee organizes diverse activities to strengthen bonds, amplify voices, and create a thriving workplace culture where every employee matters.')}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 lg:gap-8">
            <Card hover className="text-center">
              <CardContent className="py-6 sm:py-8">
                <div className="w-12 h-12 sm:w-16 sm:h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-3 sm:mb-4">
                  <Mountain className="h-6 w-6 sm:h-8 sm:w-8 text-primary-600" />
                </div>
                <h3 className="text-lg sm:text-xl font-semibold text-gray-900 mb-2">
                  {getCMSValue(cms, 'feature_1_title', 'Hiking Events')}
                </h3>
                <p className="text-gray-600 text-sm sm:text-base">
                  {getCMSValue(cms, 'feature_1_description', 'Connect with colleagues while exploring Nepal\'s stunning landscapes. Build lasting friendships on the trails.')}
                </p>
                <Link href="/hiking" className="inline-flex items-center text-primary-600 font-medium mt-4 hover:text-primary-700 text-sm sm:text-base">
                  View Hikes <ArrowRight className="ml-1 h-4 w-4" />
                </Link>
              </CardContent>
            </Card>

            <Card hover className="text-center">
              <CardContent className="py-6 sm:py-8">
                <div className="w-12 h-12 sm:w-16 sm:h-16 bg-secondary-100 rounded-full flex items-center justify-center mx-auto mb-3 sm:mb-4">
                  <Trophy className="h-6 w-6 sm:h-8 sm:w-8 text-secondary-600" />
                </div>
                <h3 className="text-lg sm:text-xl font-semibold text-gray-900 mb-2">
                  {getCMSValue(cms, 'feature_2_title', 'Sports Activities')}
                </h3>
                <p className="text-gray-600 text-sm sm:text-base">
                  {getCMSValue(cms, 'feature_2_description', 'Strengthen teamwork and wellness through friendly competitions and tournaments across various sports.')}
                </p>
                <Link href="/sports" className="inline-flex items-center text-secondary-600 font-medium mt-4 hover:text-secondary-700 text-sm sm:text-base">
                  View Sports <ArrowRight className="ml-1 h-4 w-4" />
                </Link>
              </CardContent>
            </Card>

            <Card hover className="text-center">
              <CardContent className="py-6 sm:py-8">
                <div className="w-12 h-12 sm:w-16 sm:h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-3 sm:mb-4">
                  <Users className="h-6 w-6 sm:h-8 sm:w-8 text-blue-600" />
                </div>
                <h3 className="text-lg sm:text-xl font-semibold text-gray-900 mb-2">
                  {getCMSValue(cms, 'feature_3_title', 'Community Events')}
                </h3>
                <p className="text-gray-600 text-sm sm:text-base">
                  {getCMSValue(cms, 'feature_3_description', 'Celebrate together with workshops, team-building activities, and cultural celebrations that unite us.')}
                </p>
                <Link href="/events" className="inline-flex items-center text-blue-600 font-medium mt-4 hover:text-blue-700 text-sm sm:text-base">
                  View Events <ArrowRight className="ml-1 h-4 w-4" />
                </Link>
              </CardContent>
            </Card>

            <Card hover className="text-center">
              <CardContent className="py-6 sm:py-8">
                <div className="w-12 h-12 sm:w-16 sm:h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-3 sm:mb-4">
                  <Calendar className="h-6 w-6 sm:h-8 sm:w-8 text-orange-600" />
                </div>
                <h3 className="text-lg sm:text-xl font-semibold text-gray-900 mb-2">
                  {getCMSValue(cms, 'feature_4_title', 'Event Calendar')}
                </h3>
                <p className="text-gray-600 text-sm sm:text-base">
                  {getCMSValue(cms, 'feature_4_description', 'Never miss an opportunity to connect. Stay informed about all upcoming activities and gatherings.')}
                </p>
                <Link href="/calendar" className="inline-flex items-center text-orange-600 font-medium mt-4 hover:text-orange-700 text-sm sm:text-base">
                  View Calendar <ArrowRight className="ml-1 h-4 w-4" />
                </Link>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* About Nepal Employee Committee Section */}
      <section className="py-12 sm:py-16 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-8 sm:gap-10 lg:gap-12 items-center">
            <div>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 mb-4 sm:mb-6">
                {getCMSValue(cms, 'about_title', 'About Nepal Employee Committee')}
              </h2>
              <p className="text-base sm:text-lg text-gray-600 mb-4">
                {getCMSValue(cms, 'about_paragraph_1', 'The Nepal Employee Committee serves as the vital bridge between Infinite Computer Solutions\' leadership and our talented workforce in Nepal.')}
              </p>
              <p className="text-lg text-gray-600 mb-6">
                {getCMSValue(cms, 'about_paragraph_2', 'Our mission is to create a workplace where every employee feels heard, valued, and connected.')}
              </p>
              <div className="grid grid-cols-2 gap-6">
                <div>
                  <div className="text-3xl font-bold text-primary-600 mb-2">{getCMSValue(cms, 'about_value_1_title', 'Bridge')}</div>
                  <p className="text-gray-600">{getCMSValue(cms, 'about_value_1_desc', 'Leadership & Employees')}</p>
                </div>
                <div>
                  <div className="text-3xl font-bold text-primary-600 mb-2">{getCMSValue(cms, 'about_value_2_title', 'Voice')}</div>
                  <p className="text-gray-600">{getCMSValue(cms, 'about_value_2_desc', 'Amplifying your concerns')}</p>
                </div>
                <div>
                  <div className="text-3xl font-bold text-primary-600 mb-2">{getCMSValue(cms, 'about_value_3_title', 'Community')}</div>
                  <p className="text-gray-600">{getCMSValue(cms, 'about_value_3_desc', 'Building connections')}</p>
                </div>
                <div>
                  <div className="text-3xl font-bold text-primary-600 mb-2">{getCMSValue(cms, 'about_value_4_title', 'Growth')}</div>
                  <p className="text-gray-600">{getCMSValue(cms, 'about_value_4_desc', 'Professional & personal')}</p>
                </div>
              </div>
            </div>
            <div className="bg-gradient-to-br from-primary-50 to-secondary-50 rounded-2xl p-8">
              <h3 className="text-2xl font-bold text-gray-900 mb-6">{getCMSValue(cms, 'about_what_title', 'What We Do')}</h3>
              <div className="space-y-4">
                <div className="flex items-start">
                  <div className="w-2 h-2 bg-primary-600 rounded-full mt-2 mr-3"></div>
                  <div>
                    <h4 className="font-semibold text-gray-900">{getCMSValue(cms, 'about_what_1_title', 'Employee Advocacy')}</h4>
                    <p className="text-gray-600 text-sm">{getCMSValue(cms, 'about_what_1_desc', 'Represent employee interests and facilitate communication with management')}</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <div className="w-2 h-2 bg-primary-600 rounded-full mt-2 mr-3"></div>
                  <div>
                    <h4 className="font-semibold text-gray-900">{getCMSValue(cms, 'about_what_2_title', 'Engagement Activities')}</h4>
                    <p className="text-gray-600 text-sm">{getCMSValue(cms, 'about_what_2_desc', 'Organize hiking, sports, and cultural events that bring our team together')}</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <div className="w-2 h-2 bg-primary-600 rounded-full mt-2 mr-3"></div>
                  <div>
                    <h4 className="font-semibold text-gray-900">{getCMSValue(cms, 'about_what_3_title', 'Workplace Culture')}</h4>
                    <p className="text-gray-600 text-sm">{getCMSValue(cms, 'about_what_3_desc', 'Foster an inclusive, supportive environment where everyone thrives')}</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <div className="w-2 h-2 bg-primary-600 rounded-full mt-2 mr-3"></div>
                  <div>
                    <h4 className="font-semibold text-gray-900">{getCMSValue(cms, 'about_what_4_title', 'Wellness & Development')}</h4>
                    <p className="text-gray-600 text-sm">{getCMSValue(cms, 'about_what_4_desc', 'Promote health, learning, and professional growth opportunities')}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Company Info Section */}
      <section className="py-16 bg-gradient-to-br from-primary-50 to-secondary-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              {getCMSValue(cms, 'company_title', 'Part of Infinite Computer Solutions')}
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              {getCMSValue(cms, 'company_subtitle', 'A global leader in digital engineering serving clients across Healthcare, Financial Services, Insurance, and more.')}
            </p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <div className="bg-white rounded-lg p-6 text-center shadow-sm">
              <div className="text-2xl font-bold text-primary-600 mb-1">{getCMSValue(cms, 'company_stat_1_value', 'Global')}</div>
              <p className="text-gray-600 text-sm">{getCMSValue(cms, 'company_stat_1_label', '4 Continents')}</p>
            </div>
            <div className="bg-white rounded-lg p-6 text-center shadow-sm">
              <div className="text-2xl font-bold text-primary-600 mb-1">{getCMSValue(cms, 'company_stat_2_value', '11,000+')}</div>
              <p className="text-gray-600 text-sm">{getCMSValue(cms, 'company_stat_2_label', 'Employees Worldwide')}</p>
            </div>
            <div className="bg-white rounded-lg p-6 text-center shadow-sm">
              <div className="text-2xl font-bold text-primary-600 mb-1">{getCMSValue(cms, 'company_stat_3_value', '500M+')}</div>
              <p className="text-gray-600 text-sm">{getCMSValue(cms, 'company_stat_3_label', 'Lives Impacted')}</p>
            </div>
            <div className="bg-white rounded-lg p-6 text-center shadow-sm">
              <div className="text-2xl font-bold text-primary-600 mb-1">{getCMSValue(cms, 'company_stat_4_value', 'Nepal')}</div>
              <p className="text-gray-600 text-sm">{getCMSValue(cms, 'company_stat_4_label', 'Growing Team')}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Upcoming Events Preview */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center mb-12">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">
                {getCMSValue(cms, 'upcoming_title', 'Join Us Next')}
              </h2>
              <p className="text-lg text-gray-600">
                {getCMSValue(cms, 'upcoming_subtitle', 'Upcoming opportunities to connect, engage, and grow together')}
              </p>
            </div>
            <Link href="/events">
              <Button variant="outline">
                {getCMSValue(cms, 'upcoming_cta', 'View All Activities')}
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {upcomingEvents.length > 0 ? (
              upcomingEvents.map((event: any) => (
                <Link key={event.id} href={`/${event.type.toLowerCase()}/${event.id}`}>
                  <Card hover className="overflow-hidden h-full">
                    <div className="h-48 bg-gradient-to-br from-primary-400 to-primary-600 flex items-center justify-center">
                      {event.type === 'HIKING' && <Mountain className="h-16 w-16 text-white/50" />}
                      {event.type === 'SPORTS' && <Trophy className="h-16 w-16 text-white/50" />}
                      {event.type === 'COMPANY' && <Users className="h-16 w-16 text-white/50" />}
                    </div>
                    <CardContent>
                      <Badge 
                        variant={event.type === 'HIKING' ? 'default' : event.type === 'SPORTS' ? 'info' : 'default'}
                        className="mb-3"
                      >
                        {event.type}
                      </Badge>
                      <h3 className="text-xl font-semibold text-gray-900 mb-2">{event.title}</h3>
                      <div className="space-y-2 text-gray-600 text-sm">
                        <div className="flex items-center">
                          <Clock className="h-4 w-4 mr-2" />
                          {formatDate(event.date)}
                        </div>
                        <div className="flex items-center">
                          <MapPin className="h-4 w-4 mr-2" />
                          {event.location}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </Link>
              ))
            ) : (
              <div className="col-span-3 text-center py-12">
                <Calendar className="h-16 w-16 text-gray-300 mx-auto mb-4" />
                <p className="text-gray-500 text-lg">{getCMSValue(cms, 'upcoming_empty_message', 'No upcoming events at the moment.')}</p>
                <p className="text-gray-400 mt-2">{getCMSValue(cms, 'upcoming_empty_submessage', 'Check back soon for exciting activities!')}</p>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-primary-700 to-primary-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            {getCMSValue(cms, 'cta_title', 'Be Part of Something Bigger')}
          </h2>
          <p className="text-lg text-white/90 mb-8 max-w-2xl mx-auto">
            {getCMSValue(cms, 'cta_subtitle', 'Join your colleagues in creating a workplace where every voice matters, every connection counts, and every day brings new opportunities to grow together.')}
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/signup">
              <Button size="lg" className="bg-white text-primary-700 hover:bg-gray-100 w-full sm:w-auto">
                {getCMSValue(cms, 'cta_primary_button', 'Join Our Community')}
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
            <Link href="/login">
              <Button size="lg" variant="outline" className="border-white text-white hover:bg-white/10 w-full sm:w-auto">
                {getCMSValue(cms, 'cta_secondary_button', 'Sign In')}
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
