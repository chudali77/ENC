import { Mail, MapPin, Phone, Send, MessageSquare } from 'lucide-react'
import { Card, CardContent } from '@/components/ui/Card'
import Button from '@/components/ui/Button'
import { getCMSContent, getCMSValue } from '@/lib/cms'

export default async function ContactPage() {
  const cms = await getCMSContent('CONTACT_PAGE')

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="hero-gradient text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <MessageSquare className="h-16 w-16 mx-auto mb-6 opacity-90" />
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              {getCMSValue(cms, 'contact_hero_title', 'Get In Touch')}
            </h1>
            <p className="text-xl text-white/90 max-w-3xl mx-auto">
              {getCMSValue(cms, 'contact_hero_subtitle', 'Have questions, suggestions, or feedback? We\'re here to listen and help.')}
            </p>
          </div>
        </div>
      </section>

      {/* Contact Info & Form */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Contact Information */}
            <div className="lg:col-span-1 space-y-6">
              <Card className="border-2 border-primary-200">
                <CardContent className="p-6">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-primary-100 rounded-full flex items-center justify-center flex-shrink-0">
                      <MapPin className="h-6 w-6 text-primary-600" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900 mb-2">
                        {getCMSValue(cms, 'contact_address_title', 'Office Address')}
                      </h3>
                      <p className="text-gray-600 whitespace-pre-line">
                        {getCMSValue(cms, 'contact_address', 'Hattisar Sadak 429, Ward No. 1\nKathmandu, Nepal - 44600')}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-2 border-secondary-200">
                <CardContent className="p-6">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-secondary-100 rounded-full flex items-center justify-center flex-shrink-0">
                      <Mail className="h-6 w-6 text-secondary-600" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900 mb-2">
                        {getCMSValue(cms, 'contact_email_title', 'Email Us')}
                      </h3>
                      <a 
                        href={`mailto:${getCMSValue(cms, 'contact_email', 'nec@infinite.com')}`}
                        className="text-secondary-600 hover:text-secondary-700 break-all"
                      >
                        {getCMSValue(cms, 'contact_email', 'nec@infinite.com')}
                      </a>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-2 border-blue-200">
                <CardContent className="p-6">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
                      <Phone className="h-6 w-6 text-blue-600" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900 mb-2">
                        {getCMSValue(cms, 'contact_phone_title', 'Call Us')}
                      </h3>
                      <a 
                        href={`tel:${getCMSValue(cms, 'contact_phone', '+977-1-XXXXXXX')}`}
                        className="text-blue-600 hover:text-blue-700"
                      >
                        {getCMSValue(cms, 'contact_phone', '+977-1-XXXXXXX')}
                      </a>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-gradient-to-br from-primary-50 to-secondary-50">
                <CardContent className="p-6">
                  <h3 className="font-semibold text-gray-900 mb-3">
                    {getCMSValue(cms, 'contact_hours_title', 'Office Hours')}
                  </h3>
                  <div className="space-y-2 text-gray-600">
                    <p>{getCMSValue(cms, 'contact_hours_weekday', 'Monday - Friday: 9:00 AM - 6:00 PM')}</p>
                    <p>{getCMSValue(cms, 'contact_hours_weekend', 'Saturday - Sunday: Event-based')}</p>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Contact Form */}
            <div className="lg:col-span-2">
              <Card>
                <CardContent className="p-8">
                  <h2 className="text-2xl font-bold text-gray-900 mb-6">
                    {getCMSValue(cms, 'contact_form_title', 'Send Us a Message')}
                  </h2>
                  <p className="text-gray-600 mb-8">
                    {getCMSValue(cms, 'contact_form_subtitle', 'Fill out the form below and we\'ll get back to you as soon as possible.')}
                  </p>

                  <form className="space-y-6">
                    <div className="grid md:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Full Name *
                        </label>
                        <input
                          type="text"
                          required
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                          placeholder="Your name"
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Email Address *
                        </label>
                        <input
                          type="email"
                          required
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                          placeholder="your.email@infinite.com"
                        />
                      </div>
                    </div>

                    <div className="grid md:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Department
                        </label>
                        <input
                          type="text"
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                          placeholder="Your department"
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Subject *
                        </label>
                        <select
                          required
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                        >
                          <option value="">Select a subject</option>
                          <option value="general">General Inquiry</option>
                          <option value="event">Event Question</option>
                          <option value="suggestion">Suggestion</option>
                          <option value="feedback">Feedback</option>
                          <option value="technical">Technical Issue</option>
                          <option value="other">Other</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Message *
                      </label>
                      <textarea
                        required
                        rows={6}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                        placeholder="Tell us more about your inquiry..."
                      />
                    </div>

                    <Button
                      type="submit"
                      size="lg"
                      className="w-full md:w-auto bg-gradient-to-r from-primary-600 to-primary-700"
                    >
                      <Send className="h-5 w-5 mr-2" />
                      Send Message
                    </Button>
                  </form>
                </CardContent>
              </Card>

              {/* Quick Tips */}
              <Card className="mt-6 bg-blue-50 border-blue-200">
                <CardContent className="p-6">
                  <h3 className="font-semibold text-gray-900 mb-3">
                    {getCMSValue(cms, 'contact_tips_title', 'Before You Contact Us')}
                  </h3>
                  <ul className="space-y-2 text-gray-600">
                    <li>✓ {getCMSValue(cms, 'contact_tip_1', 'Check the FAQ page for quick answers')}</li>
                    <li>✓ {getCMSValue(cms, 'contact_tip_2', 'Review event guidelines for participation rules')}</li>
                    <li>✓ {getCMSValue(cms, 'contact_tip_3', 'For urgent matters, call during office hours')}</li>
                    <li>✓ {getCMSValue(cms, 'contact_tip_4', 'Include relevant details for faster response')}</li>
                  </ul>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Map Section (Optional) */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">
            {getCMSValue(cms, 'contact_map_title', 'Find Us')}
          </h2>
          <Card className="overflow-hidden">
            <div className="aspect-video bg-gray-200 flex items-center justify-center">
              <div className="text-center">
                <MapPin className="h-16 w-16 text-gray-400 mx-auto mb-4" />
                <p className="text-gray-500">
                  {getCMSValue(cms, 'contact_map_placeholder', 'Map integration coming soon')}
                </p>
              </div>
            </div>
          </Card>
        </div>
      </section>
    </div>
  )
}
