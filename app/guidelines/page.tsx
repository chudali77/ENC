import { CheckCircle, AlertCircle, Shield, FileText, Calendar, Users } from 'lucide-react'
import { Card, CardContent } from '@/components/ui/Card'
import Badge from '@/components/ui/Badge'
import { getCMSContent, getCMSValue } from '@/lib/cms'

export default async function GuidelinesPage() {
  const cms = await getCMSContent('GUIDELINES_PAGE')

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="hero-gradient text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              {getCMSValue(cms, 'guidelines_hero_title', 'Event Guidelines')}
            </h1>
            <p className="text-xl text-white/90 max-w-3xl mx-auto">
              {getCMSValue(cms, 'guidelines_hero_subtitle', 'Essential rules and best practices for participating in NEC activities')}
            </p>
          </div>
        </div>
      </section>

      {/* General Guidelines */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              {getCMSValue(cms, 'guidelines_general_title', 'General Event Guidelines')}
            </h2>
            <p className="text-lg text-gray-600">
              {getCMSValue(cms, 'guidelines_general_subtitle', 'These guidelines apply to all NEC-organized activities')}
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <Card key={i} hover>
                <CardContent className="p-6">
                  <div className="flex items-start gap-4">
                    <div className="flex-shrink-0">
                      <CheckCircle className="h-6 w-6 text-green-600" />
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-gray-900 mb-2">
                        {getCMSValue(cms, `guidelines_general_${i}_title`, `Guideline ${i}`)}
                      </h3>
                      <p className="text-gray-600">
                        {getCMSValue(cms, `guidelines_general_${i}_desc`, `Description for general guideline ${i}`)}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Hiking Guidelines */}
      <section className="py-16 bg-gradient-to-br from-primary-50 to-secondary-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3 mb-8">
            <Badge variant="default" className="text-lg px-4 py-2">Hiking Events</Badge>
            <h2 className="text-3xl font-bold text-gray-900">
              {getCMSValue(cms, 'guidelines_hiking_title', 'Hiking-Specific Guidelines')}
            </h2>
          </div>

          <Card>
            <CardContent className="p-8">
              <div className="space-y-6">
                {[1, 2, 3, 4, 5].map((i) => (
                  <div key={i} className="flex items-start gap-4 pb-6 border-b border-gray-200 last:border-0 last:pb-0">
                    <div className="flex-shrink-0 w-8 h-8 bg-primary-100 rounded-full flex items-center justify-center">
                      <span className="text-primary-700 font-semibold">{i}</span>
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-gray-900 mb-2">
                        {getCMSValue(cms, `guidelines_hiking_${i}_title`, `Hiking Rule ${i}`)}
                      </h3>
                      <p className="text-gray-600">
                        {getCMSValue(cms, `guidelines_hiking_${i}_desc`, `Description for hiking guideline ${i}`)}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Sports Guidelines */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3 mb-8">
            <Badge variant="info" className="text-lg px-4 py-2">Sports Events</Badge>
            <h2 className="text-3xl font-bold text-gray-900">
              {getCMSValue(cms, 'guidelines_sports_title', 'Sports Activity Guidelines')}
            </h2>
          </div>

          <Card>
            <CardContent className="p-8">
              <div className="space-y-6">
                {[1, 2, 3, 4, 5].map((i) => (
                  <div key={i} className="flex items-start gap-4 pb-6 border-b border-gray-200 last:border-0 last:pb-0">
                    <div className="flex-shrink-0 w-8 h-8 bg-secondary-100 rounded-full flex items-center justify-center">
                      <span className="text-secondary-700 font-semibold">{i}</span>
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-gray-900 mb-2">
                        {getCMSValue(cms, `guidelines_sports_${i}_title`, `Sports Rule ${i}`)}
                      </h3>
                      <p className="text-gray-600">
                        {getCMSValue(cms, `guidelines_sports_${i}_desc`, `Description for sports guideline ${i}`)}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Safety & Conduct */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <div className="flex items-center gap-3 mb-6">
                <Shield className="h-8 w-8 text-red-600" />
                <h2 className="text-2xl font-bold text-gray-900">
                  {getCMSValue(cms, 'guidelines_safety_title', 'Safety First')}
                </h2>
              </div>
              <Card className="border-2 border-red-200">
                <CardContent className="p-6">
                  <ul className="space-y-3">
                    {[1, 2, 3, 4].map((i) => (
                      <li key={i} className="flex items-start gap-3">
                        <AlertCircle className="h-5 w-5 text-red-600 flex-shrink-0 mt-0.5" />
                        <span className="text-gray-700">
                          {getCMSValue(cms, `guidelines_safety_${i}`, `Safety rule ${i}`)}
                        </span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            </div>

            <div>
              <div className="flex items-center gap-3 mb-6">
                <Users className="h-8 w-8 text-blue-600" />
                <h2 className="text-2xl font-bold text-gray-900">
                  {getCMSValue(cms, 'guidelines_conduct_title', 'Code of Conduct')}
                </h2>
              </div>
              <Card className="border-2 border-blue-200">
                <CardContent className="p-6">
                  <ul className="space-y-3">
                    {[1, 2, 3, 4].map((i) => (
                      <li key={i} className="flex items-start gap-3">
                        <CheckCircle className="h-5 w-5 text-blue-600 flex-shrink-0 mt-0.5" />
                        <span className="text-gray-700">
                          {getCMSValue(cms, `guidelines_conduct_${i}`, `Conduct rule ${i}`)}
                        </span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Registration & Cancellation */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3 mb-8">
            <Calendar className="h-8 w-8 text-primary-600" />
            <h2 className="text-3xl font-bold text-gray-900">
              {getCMSValue(cms, 'guidelines_registration_title', 'Registration & Cancellation Policy')}
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <Card>
              <CardContent className="p-6">
                <h3 className="text-xl font-semibold text-gray-900 mb-4">Registration</h3>
                <div className="space-y-3 text-gray-600">
                  <p>{getCMSValue(cms, 'guidelines_registration_1', 'Registration rule 1')}</p>
                  <p>{getCMSValue(cms, 'guidelines_registration_2', 'Registration rule 2')}</p>
                  <p>{getCMSValue(cms, 'guidelines_registration_3', 'Registration rule 3')}</p>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <h3 className="text-xl font-semibold text-gray-900 mb-4">Cancellation</h3>
                <div className="space-y-3 text-gray-600">
                  <p>{getCMSValue(cms, 'guidelines_cancellation_1', 'Cancellation rule 1')}</p>
                  <p>{getCMSValue(cms, 'guidelines_cancellation_2', 'Cancellation rule 2')}</p>
                  <p>{getCMSValue(cms, 'guidelines_cancellation_3', 'Cancellation rule 3')}</p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Footer Note */}
      <section className="py-12 bg-gradient-to-r from-primary-600 to-primary-800 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <FileText className="h-12 w-12 mx-auto mb-4 opacity-80" />
          <p className="text-lg">
            {getCMSValue(cms, 'guidelines_footer_note', 'These guidelines are subject to change. Please check regularly for updates. For questions, contact the NEC team.')}
          </p>
        </div>
      </section>
    </div>
  )
}
