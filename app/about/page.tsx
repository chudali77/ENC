import { Users, Target, Heart, Lightbulb, Award, Handshake } from 'lucide-react'
import { Card, CardContent } from '@/components/ui/Card'
import { getCMSContent, getCMSValue } from '@/lib/cms'

export default async function AboutPage() {
  const cms = await getCMSContent('ABOUT_PAGE')

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="hero-gradient text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              {getCMSValue(cms, 'about_page_hero_title', 'About Nepal Employee Committee')}
            </h1>
            <p className="text-xl text-white/90 max-w-3xl mx-auto">
              {getCMSValue(cms, 'about_page_hero_subtitle', 'Your Voice, Your Advocate, Your Community Builder')}
            </p>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12">
            <Card className="border-2 border-primary-200">
              <CardContent className="p-8">
                <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mb-6">
                  <Target className="h-8 w-8 text-primary-600" />
                </div>
                <h2 className="text-3xl font-bold text-gray-900 mb-4">
                  {getCMSValue(cms, 'about_mission_title', 'Our Mission')}
                </h2>
                <p className="text-lg text-gray-600 leading-relaxed">
                  {getCMSValue(cms, 'about_mission_text', 'To serve as the vital bridge between Infinite Computer Solutions\' leadership and our talented workforce in Nepal, ensuring every employee\'s voice is heard, valued, and acted upon.')}
                </p>
              </CardContent>
            </Card>

            <Card className="border-2 border-secondary-200">
              <CardContent className="p-8">
                <div className="w-16 h-16 bg-secondary-100 rounded-full flex items-center justify-center mb-6">
                  <Lightbulb className="h-8 w-8 text-secondary-600" />
                </div>
                <h2 className="text-3xl font-bold text-gray-900 mb-4">
                  {getCMSValue(cms, 'about_vision_title', 'Our Vision')}
                </h2>
                <p className="text-lg text-gray-600 leading-relaxed">
                  {getCMSValue(cms, 'about_vision_text', 'To create a workplace where every employee feels heard, valued, and connected—fostering a culture of belonging, growth, and collaboration that drives both personal and organizational success.')}
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-16 bg-gradient-to-br from-primary-50 to-secondary-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              {getCMSValue(cms, 'about_values_title', 'Our Core Values')}
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              {getCMSValue(cms, 'about_values_subtitle', 'The principles that guide everything we do')}
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <Card hover>
              <CardContent className="p-6 text-center">
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Users className="h-8 w-8 text-blue-600" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">
                  {getCMSValue(cms, 'about_value_1_title', 'Employee-Centric')}
                </h3>
                <p className="text-gray-600">
                  {getCMSValue(cms, 'about_value_1_desc', 'We put employee needs, concerns, and well-being at the heart of every decision and initiative.')}
                </p>
              </CardContent>
            </Card>

            <Card hover>
              <CardContent className="p-6 text-center">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Heart className="h-8 w-8 text-green-600" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">
                  {getCMSValue(cms, 'about_value_2_title', 'Inclusivity')}
                </h3>
                <p className="text-gray-600">
                  {getCMSValue(cms, 'about_value_2_desc', 'We celebrate diversity and ensure every voice is heard, regardless of role, department, or background.')}
                </p>
              </CardContent>
            </Card>

            <Card hover>
              <CardContent className="p-6 text-center">
                <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Handshake className="h-8 w-8 text-purple-600" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">
                  {getCMSValue(cms, 'about_value_3_title', 'Transparency')}
                </h3>
                <p className="text-gray-600">
                  {getCMSValue(cms, 'about_value_3_desc', 'We maintain open, honest communication between management and employees, building trust through clarity.')}
                </p>
              </CardContent>
            </Card>

            <Card hover>
              <CardContent className="p-6 text-center">
                <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Award className="h-8 w-8 text-orange-600" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">
                  {getCMSValue(cms, 'about_value_4_title', 'Excellence')}
                </h3>
                <p className="text-gray-600">
                  {getCMSValue(cms, 'about_value_4_desc', 'We strive for excellence in every activity, event, and initiative we organize for our community.')}
                </p>
              </CardContent>
            </Card>

            <Card hover>
              <CardContent className="p-6 text-center">
                <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Heart className="h-8 w-8 text-red-600" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">
                  {getCMSValue(cms, 'about_value_5_title', 'Collaboration')}
                </h3>
                <p className="text-gray-600">
                  {getCMSValue(cms, 'about_value_5_desc', 'We work together across teams and departments to create a unified, supportive workplace.')}
                </p>
              </CardContent>
            </Card>

            <Card hover>
              <CardContent className="p-6 text-center">
                <div className="w-16 h-16 bg-indigo-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Lightbulb className="h-8 w-8 text-indigo-600" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">
                  {getCMSValue(cms, 'about_value_6_title', 'Innovation')}
                </h3>
                <p className="text-gray-600">
                  {getCMSValue(cms, 'about_value_6_desc', 'We continuously seek new ways to engage, inspire, and support our community.')}
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* What We Do */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              {getCMSValue(cms, 'about_what_we_do_title', 'What We Do')}
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              {getCMSValue(cms, 'about_what_we_do_subtitle', 'Our key responsibilities and initiatives')}
            </p>
          </div>

          <div className="space-y-6">
            {[1, 2, 3, 4, 5].map((i) => (
              <Card key={i} className="border-l-4 border-primary-500">
                <CardContent className="p-6">
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">
                    {getCMSValue(cms, `about_responsibility_${i}_title`, `Responsibility ${i}`)}
                  </h3>
                  <p className="text-gray-600">
                    {getCMSValue(cms, `about_responsibility_${i}_desc`, `Description for responsibility ${i}`)}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Team Structure */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              {getCMSValue(cms, 'about_team_title', 'Committee Structure')}
            </h2>
            <p className="text-lg text-gray-600">
              {getCMSValue(cms, 'about_team_subtitle', 'Dedicated volunteers serving our employee community')}
            </p>
          </div>

          <Card>
            <CardContent className="p-8">
              <div className="prose max-w-none">
                <p className="text-gray-600 text-lg leading-relaxed whitespace-pre-wrap">
                  {getCMSValue(cms, 'about_team_description', 'The Nepal Employee Committee is composed of dedicated volunteers from various departments who work together to represent employee interests and organize engaging activities. Our team meets regularly to discuss concerns, plan events, and ensure effective communication between staff and leadership.')}
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  )
}
