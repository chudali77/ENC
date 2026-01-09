'use client'

import { useState } from 'react'
import { ChevronDown, HelpCircle, Search } from 'lucide-react'
import { Card, CardContent } from '@/components/ui/Card'
import Badge from '@/components/ui/Badge'

// This would normally come from CMS, but for now using client-side state
const faqs = [
  {
    category: 'General',
    questions: [
      {
        q: 'What is the Nepal Employee Committee (NEC)?',
        a: 'The Nepal Employee Committee serves as the vital bridge between Infinite Computer Solutions\' leadership and our talented workforce in Nepal. We represent employee interests, organize engaging activities, and foster a thriving workplace culture.'
      },
      {
        q: 'Who can participate in NEC activities?',
        a: 'All Infinite Computer Solutions Nepal employees are welcome to participate in NEC activities. Some events may be open to family members as well—check individual event details for specifics.'
      },
      {
        q: 'How do I join the NEC team?',
        a: 'NEC members are typically volunteers from various departments. If you\'re interested in joining, reach out to any current committee member or express your interest through the contact form. We welcome passionate individuals who want to contribute to our community.'
      },
      {
        q: 'Are NEC activities mandatory?',
        a: 'No, participation in NEC activities is completely voluntary. However, we strongly encourage everyone to join and experience the benefits of community engagement, networking, and wellness activities.'
      }
    ]
  },
  {
    category: 'Events & Registration',
    questions: [
      {
        q: 'How do I register for an event?',
        a: 'Log in to your account, browse to the event you want to join (Hiking, Sports, or Company Events), and click the registration button. You\'ll receive a confirmation once your registration is processed.'
      },
      {
        q: 'Can I cancel my registration?',
        a: 'Yes, you can cancel your registration up to 48 hours before the event. Please notify the coordinators as soon as possible if you can\'t attend, as spots are limited.'
      },
      {
        q: 'What happens if an event is cancelled?',
        a: 'If an event must be cancelled due to weather, safety concerns, or other reasons, all registered participants will be notified via email and platform notifications. Any fees paid will be refunded or credited to your next event.'
      },
      {
        q: 'Are there participation fees?',
        a: 'Most events are free or heavily subsidized by the company. Some activities (like longer hikes or tournaments) may have a nominal fee to cover transportation, meals, or venue costs. Fee details are always mentioned in the event description.'
      }
    ]
  },
  {
    category: 'Hiking Events',
    questions: [
      {
        q: 'What should I bring for a hiking event?',
        a: 'Essential items include: comfortable hiking shoes, water bottle, sunscreen, hat, light snacks, and any personal medications. For longer hikes, bring a small backpack with extra clothes and a raincoat. Detailed packing lists are provided for each hike.'
      },
      {
        q: 'What if I\'m not experienced in hiking?',
        a: 'No problem! We organize hikes of varying difficulty levels—Easy, Moderate, and Difficult. Start with Easy-level hikes to build confidence and stamina. Our experienced coordinators provide guidance and support throughout.'
      },
      {
        q: 'Is insurance coverage provided?',
        a: 'Basic group insurance is arranged for all NEC hiking events. However, we recommend checking your personal health insurance for additional coverage. Safety is our top priority.'
      },
      {
        q: 'Can I bring family members?',
        a: 'Family participation policies vary by event. Check the specific event details or contact coordinators for information about family-friendly hikes.'
      }
    ]
  },
  {
    category: 'Sports Activities',
    questions: [
      {
        q: 'How do weekly sports events work?',
        a: 'We organize recurring sports activities every week (Cricket, Basketball, Badminton, Futsal). Simply opt-in for the week through the Sports page, and show up at the scheduled time and venue. You can change your participation status weekly.'
      },
      {
        q: 'Do I need to bring my own equipment?',
        a: 'Basic equipment is usually provided for most sports. However, we recommend bringing your own gear if you have preferences (e.g., personal rackets, shoes). Details are mentioned in each sport\'s description.'
      },
      {
        q: 'What if I\'m a beginner?',
        a: 'All skill levels are welcome! Our sports activities are designed to be inclusive and fun, not competitive. It\'s a great opportunity to learn, improve, and enjoy physical activity with colleagues.'
      },
      {
        q: 'Can I suggest a new sport?',
        a: 'Absolutely! We\'re always open to new ideas. Submit your suggestions through the contact form, and we\'ll evaluate the interest and feasibility of organizing that sport.'
      }
    ]
  },
  {
    category: 'Technical Support',
    questions: [
      {
        q: 'I forgot my password. How do I reset it?',
        a: 'Click on the "Forgot Password" link on the login page. Enter your registered email address, and you\'ll receive instructions to reset your password.'
      },
      {
        q: 'How do I update my profile information?',
        a: 'Log in to your account and navigate to the Profile or Settings page. You can update your contact information, profile picture, and preferences there.'
      },
      {
        q: 'I\'m not receiving email notifications',
        a: 'Check your spam/junk folder first. If you still don\'t see emails, verify that your email address is correct in your profile settings. Contact support if the issue persists.'
      },
      {
        q: 'Who do I contact for technical issues?',
        a: 'For technical problems with the platform, reach out to the NEC team through the contact form or email. We\'ll respond as quickly as possible to resolve any issues.'
      }
    ]
  }
]

export default function FAQPage() {
  const [searchQuery, setSearchQuery] = useState('')
  const [openItems, setOpenItems] = useState<string[]>([])

  const toggleItem = (id: string) => {
    setOpenItems(prev => 
      prev.includes(id) ? prev.filter(item => item !== id) : [...prev, id]
    )
  }

  const filteredFaqs = faqs.map(category => ({
    ...category,
    questions: category.questions.filter(q =>
      q.q.toLowerCase().includes(searchQuery.toLowerCase()) ||
      q.a.toLowerCase().includes(searchQuery.toLowerCase())
    )
  })).filter(category => category.questions.length > 0)

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="hero-gradient text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <HelpCircle className="h-16 w-16 mx-auto mb-6 opacity-90" />
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              Frequently Asked Questions
            </h1>
            <p className="text-xl text-white/90 max-w-3xl mx-auto">
              Find answers to common questions about NEC activities, events, and participation
            </p>
          </div>
        </div>
      </section>

      {/* Search Bar */}
      <section className="py-8 bg-white border-b">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
            <input
              type="text"
              placeholder="Search FAQs..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            />
          </div>
        </div>
      </section>

      {/* FAQ Categories */}
      <section className="py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          {filteredFaqs.length === 0 ? (
            <Card>
              <CardContent className="p-12 text-center">
                <HelpCircle className="h-16 w-16 text-gray-300 mx-auto mb-4" />
                <p className="text-gray-500 text-lg">No FAQs found matching your search.</p>
              </CardContent>
            </Card>
          ) : (
            <div className="space-y-12">
              {filteredFaqs.map((category, catIndex) => (
                <div key={catIndex}>
                  <div className="flex items-center gap-3 mb-6">
                    <Badge variant="default" className="text-lg px-4 py-2">
                      {category.category}
                    </Badge>
                    <span className="text-gray-400">
                      {category.questions.length} {category.questions.length === 1 ? 'question' : 'questions'}
                    </span>
                  </div>

                  <div className="space-y-4">
                    {category.questions.map((faq, qIndex) => {
                      const id = `${catIndex}-${qIndex}`
                      const isOpen = openItems.includes(id)

                      return (
                        <Card key={qIndex} className="overflow-hidden">
                          <button
                            onClick={() => toggleItem(id)}
                            className="w-full text-left p-6 hover:bg-gray-50 transition-colors"
                          >
                            <div className="flex items-start justify-between gap-4">
                              <h3 className="text-lg font-semibold text-gray-900 pr-8">
                                {faq.q}
                              </h3>
                              <ChevronDown
                                className={`h-5 w-5 text-gray-400 flex-shrink-0 transition-transform ${
                                  isOpen ? 'transform rotate-180' : ''
                                }`}
                              />
                            </div>
                          </button>

                          {isOpen && (
                            <CardContent className="px-6 pb-6 pt-0">
                              <div className="border-t pt-4">
                                <p className="text-gray-600 leading-relaxed">{faq.a}</p>
                              </div>
                            </CardContent>
                          )}
                        </Card>
                      )
                    })}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Still Have Questions */}
      <section className="py-12 bg-gradient-to-r from-primary-600 to-primary-800 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl md:text-3xl font-bold mb-4">
            Still Have Questions?
          </h2>
          <p className="text-lg text-white/90 mb-6">
            Can't find the answer you're looking for? Reach out to our team.
          </p>
          <a
            href="/contact"
            className="inline-block bg-white text-primary-700 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
          >
            Contact Us
          </a>
        </div>
      </section>
    </div>
  )
}
