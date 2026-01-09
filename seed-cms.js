const { PrismaClient } = require('@prisma/client')

const prisma = new PrismaClient()

const defaultCMSContent = [
  // Hero Section
  { key: 'hero_badge', value: 'Nepal Employee Committee', section: 'HERO', type: 'TEXT', order: 1 },
  { key: 'hero_title', value: 'Your Voice, Your Community, Your Growth', section: 'HERO', type: 'TEXT', order: 2 },
  { key: 'hero_subtitle', value: 'The Nepal Employee Committee connects you with leadership and colleagues through engaging activities, meaningful conversations, and unforgettable experiences. We\'re here to amplify your voice and strengthen our community.', section: 'HERO', type: 'TEXT', order: 3 },
  { key: 'hero_primary_cta', value: 'Discover Activities', section: 'HERO', type: 'TEXT', order: 4 },
  { key: 'hero_secondary_cta', value: 'Join Our Community', section: 'HERO', type: 'TEXT', order: 5 },
  
  // Features Section
  { key: 'features_title', value: 'How We Connect & Engage', section: 'FEATURES', type: 'TEXT', order: 1 },
  { key: 'features_subtitle', value: 'The Nepal Employee Committee organizes diverse activities to strengthen bonds, amplify voices, and create a thriving workplace culture where every employee matters.', section: 'FEATURES', type: 'TEXT', order: 2 },
  { key: 'feature_1_title', value: 'Hiking Events', section: 'FEATURES', type: 'TEXT', order: 3 },
  { key: 'feature_1_description', value: 'Connect with colleagues while exploring Nepal\'s stunning landscapes. Build lasting friendships on the trails.', section: 'FEATURES', type: 'TEXT', order: 4 },
  { key: 'feature_2_title', value: 'Sports Activities', section: 'FEATURES', type: 'TEXT', order: 5 },
  { key: 'feature_2_description', value: 'Strengthen teamwork and wellness through friendly competitions and tournaments across various sports.', section: 'FEATURES', type: 'TEXT', order: 6 },
  { key: 'feature_3_title', value: 'Community Events', section: 'FEATURES', type: 'TEXT', order: 7 },
  { key: 'feature_3_description', value: 'Celebrate together with workshops, team-building activities, and cultural celebrations that unite us.', section: 'FEATURES', type: 'TEXT', order: 8 },
  { key: 'feature_4_title', value: 'Event Calendar', section: 'FEATURES', type: 'TEXT', order: 9 },
  { key: 'feature_4_description', value: 'Never miss an opportunity to connect. Stay informed about all upcoming activities and gatherings.', section: 'FEATURES', type: 'TEXT', order: 10 },
  
  // About Section
  { key: 'about_title', value: 'About Nepal Employee Committee', section: 'ABOUT', type: 'TEXT', order: 1 },
  { key: 'about_paragraph_1', value: 'The Nepal Employee Committee serves as the vital bridge between Infinite Computer Solutions\' leadership and our talented workforce in Nepal. We are your voice, your advocate, and your community builder.', section: 'ABOUT', type: 'TEXT', order: 2 },
  { key: 'about_paragraph_2', value: 'Our mission is to create a workplace where every employee feels heard, valued, and connected. Through diverse activities, open dialogues, and meaningful initiatives, we strengthen the bond between management and team members while fostering a culture of belonging, growth, and collaboration.', section: 'ABOUT', type: 'TEXT', order: 3 },
  { key: 'about_value_1_title', value: 'Bridge', section: 'ABOUT', type: 'TEXT', order: 4 },
  { key: 'about_value_1_desc', value: 'Leadership & Employees', section: 'ABOUT', type: 'TEXT', order: 5 },
  { key: 'about_value_2_title', value: 'Voice', section: 'ABOUT', type: 'TEXT', order: 6 },
  { key: 'about_value_2_desc', value: 'Amplifying your concerns', section: 'ABOUT', type: 'TEXT', order: 7 },
  { key: 'about_value_3_title', value: 'Community', section: 'ABOUT', type: 'TEXT', order: 8 },
  { key: 'about_value_3_desc', value: 'Building connections', section: 'ABOUT', type: 'TEXT', order: 9 },
  { key: 'about_value_4_title', value: 'Growth', section: 'ABOUT', type: 'TEXT', order: 10 },
  { key: 'about_value_4_desc', value: 'Professional & personal', section: 'ABOUT', type: 'TEXT', order: 11 },
  { key: 'about_what_title', value: 'What We Do', section: 'ABOUT', type: 'TEXT', order: 12 },
  { key: 'about_what_1_title', value: 'Employee Advocacy', section: 'ABOUT', type: 'TEXT', order: 13 },
  { key: 'about_what_1_desc', value: 'Represent employee interests and facilitate communication with management', section: 'ABOUT', type: 'TEXT', order: 14 },
  { key: 'about_what_2_title', value: 'Engagement Activities', section: 'ABOUT', type: 'TEXT', order: 15 },
  { key: 'about_what_2_desc', value: 'Organize hiking, sports, and cultural events that bring our team together', section: 'ABOUT', type: 'TEXT', order: 16 },
  { key: 'about_what_3_title', value: 'Workplace Culture', section: 'ABOUT', type: 'TEXT', order: 17 },
  { key: 'about_what_3_desc', value: 'Foster an inclusive, supportive environment where everyone thrives', section: 'ABOUT', type: 'TEXT', order: 18 },
  { key: 'about_what_4_title', value: 'Wellness & Development', section: 'ABOUT', type: 'TEXT', order: 19 },
  { key: 'about_what_4_desc', value: 'Promote health, learning, and professional growth opportunities', section: 'ABOUT', type: 'TEXT', order: 20 },
  
  // Company Section
  { key: 'company_title', value: 'Part of Infinite Computer Solutions', section: 'COMPANY', type: 'TEXT', order: 1 },
  { key: 'company_subtitle', value: 'A global leader in digital engineering serving clients across Healthcare, Financial Services, Insurance, and more. Our Nepal office is home to talented professionals driving innovation and excellence.', section: 'COMPANY', type: 'TEXT', order: 2 },
  { key: 'company_stat_1_value', value: 'Global', section: 'COMPANY', type: 'TEXT', order: 3 },
  { key: 'company_stat_1_label', value: '4 Continents', section: 'COMPANY', type: 'TEXT', order: 4 },
  { key: 'company_stat_2_value', value: '11,000+', section: 'COMPANY', type: 'TEXT', order: 5 },
  { key: 'company_stat_2_label', value: 'Employees Worldwide', section: 'COMPANY', type: 'TEXT', order: 6 },
  { key: 'company_stat_3_value', value: '500M+', section: 'COMPANY', type: 'TEXT', order: 7 },
  { key: 'company_stat_3_label', value: 'Lives Impacted', section: 'COMPANY', type: 'TEXT', order: 8 },
  { key: 'company_stat_4_value', value: 'Nepal', section: 'COMPANY', type: 'TEXT', order: 9 },
  { key: 'company_stat_4_label', value: 'Growing Team', section: 'COMPANY', type: 'TEXT', order: 10 },
  
  // Upcoming Events Section
  { key: 'upcoming_title', value: 'Join Us Next', section: 'EVENTS', type: 'TEXT', order: 1 },
  { key: 'upcoming_subtitle', value: 'Upcoming opportunities to connect, engage, and grow together', section: 'EVENTS', type: 'TEXT', order: 2 },
  { key: 'upcoming_cta', value: 'View All Activities', section: 'EVENTS', type: 'TEXT', order: 3 },
  { key: 'upcoming_empty_message', value: 'No upcoming events at the moment.', section: 'EVENTS', type: 'TEXT', order: 4 },
  { key: 'upcoming_empty_submessage', value: 'Check back soon for exciting activities!', section: 'EVENTS', type: 'TEXT', order: 5 },
  
  // CTA Section
  { key: 'cta_title', value: 'Be Part of Something Bigger', section: 'CTA', type: 'TEXT', order: 1 },
  { key: 'cta_subtitle', value: 'Join your colleagues in creating a workplace where every voice matters, every connection counts, and every day brings new opportunities to grow together.', section: 'CTA', type: 'TEXT', order: 2 },
  { key: 'cta_primary_button', value: 'Join Our Community', section: 'CTA', type: 'TEXT', order: 3 },
  { key: 'cta_secondary_button', value: 'Sign In', section: 'CTA', type: 'TEXT', order: 4 },
  
  // Footer
  { key: 'footer_tagline', value: 'DIGITALLY ENGINEERING TOMORROW, TODAY', section: 'FOOTER', type: 'TEXT', order: 1 },
  { key: 'footer_about_title', value: 'About', section: 'FOOTER', type: 'TEXT', order: 2 },
  { key: 'footer_about_text', value: 'The Nepal Employee Committee is dedicated to fostering a vibrant, engaged workplace culture at Infinite Computer Solutions Nepal.', section: 'FOOTER', type: 'TEXT', order: 3 },
  { key: 'footer_quick_links_title', value: 'Quick Links', section: 'FOOTER', type: 'TEXT', order: 4 },
  { key: 'footer_activities_title', value: 'Activities', section: 'FOOTER', type: 'TEXT', order: 5 },
  { key: 'footer_contact_title', value: 'Contact', section: 'FOOTER', type: 'TEXT', order: 6 },
  { key: 'footer_address', value: 'Hattisar Sadak 429, Ward No. 1\\nKathmandu, Nepal - 44600', section: 'FOOTER', type: 'TEXT', order: 7 },
  { key: 'footer_copyright', value: '© 2026 Infinite Computer Solutions. All rights reserved.', section: 'FOOTER', type: 'TEXT', order: 8 },
  
  // About Page
  { key: 'about_page_hero_title', value: 'About Nepal Employee Committee', section: 'ABOUT_PAGE', type: 'TEXT', order: 1 },
  { key: 'about_page_hero_subtitle', value: 'Your Voice, Your Advocate, Your Community Builder', section: 'ABOUT_PAGE', type: 'TEXT', order: 2 },
  { key: 'about_mission_title', value: 'Our Mission', section: 'ABOUT_PAGE', type: 'TEXT', order: 3 },
  { key: 'about_mission_text', value: 'To serve as the vital bridge between Infinite Computer Solutions\' leadership and our talented workforce in Nepal, ensuring every employee\'s voice is heard, valued, and acted upon.', section: 'ABOUT_PAGE', type: 'TEXT', order: 4 },
  { key: 'about_vision_title', value: 'Our Vision', section: 'ABOUT_PAGE', type: 'TEXT', order: 5 },
  { key: 'about_vision_text', value: 'To create a workplace where every employee feels heard, valued, and connected—fostering a culture of belonging, growth, and collaboration that drives both personal and organizational success.', section: 'ABOUT_PAGE', type: 'TEXT', order: 6 },
  { key: 'about_values_title', value: 'Our Core Values', section: 'ABOUT_PAGE', type: 'TEXT', order: 7 },
  { key: 'about_values_subtitle', value: 'The principles that guide everything we do', section: 'ABOUT_PAGE', type: 'TEXT', order: 8 },
  { key: 'about_value_1_title', value: 'Employee-Centric', section: 'ABOUT_PAGE', type: 'TEXT', order: 9 },
  { key: 'about_value_1_desc', value: 'We put employee needs, concerns, and well-being at the heart of every decision and initiative.', section: 'ABOUT_PAGE', type: 'TEXT', order: 10 },
  { key: 'about_value_2_title', value: 'Inclusivity', section: 'ABOUT_PAGE', type: 'TEXT', order: 11 },
  { key: 'about_value_2_desc', value: 'We celebrate diversity and ensure every voice is heard, regardless of role, department, or background.', section: 'ABOUT_PAGE', type: 'TEXT', order: 12 },
  { key: 'about_value_3_title', value: 'Transparency', section: 'ABOUT_PAGE', type: 'TEXT', order: 13 },
  { key: 'about_value_3_desc', value: 'We maintain open, honest communication between management and employees, building trust through clarity.', section: 'ABOUT_PAGE', type: 'TEXT', order: 14 },
  { key: 'about_value_4_title', value: 'Excellence', section: 'ABOUT_PAGE', type: 'TEXT', order: 15 },
  { key: 'about_value_4_desc', value: 'We strive for excellence in every activity, event, and initiative we organize for our community.', section: 'ABOUT_PAGE', type: 'TEXT', order: 16 },
  { key: 'about_value_5_title', value: 'Collaboration', section: 'ABOUT_PAGE', type: 'TEXT', order: 17 },
  { key: 'about_value_5_desc', value: 'We work together across teams and departments to create a unified, supportive workplace.', section: 'ABOUT_PAGE', type: 'TEXT', order: 18 },
  { key: 'about_value_6_title', value: 'Innovation', section: 'ABOUT_PAGE', type: 'TEXT', order: 19 },
  { key: 'about_value_6_desc', value: 'We continuously seek new ways to engage, inspire, and support our community.', section: 'ABOUT_PAGE', type: 'TEXT', order: 20 },
  { key: 'about_what_we_do_title', value: 'What We Do', section: 'ABOUT_PAGE', type: 'TEXT', order: 21 },
  { key: 'about_what_we_do_subtitle', value: 'Our key responsibilities and initiatives', section: 'ABOUT_PAGE', type: 'TEXT', order: 22 },
  { key: 'about_responsibility_1_title', value: 'Employee Advocacy & Representation', section: 'ABOUT_PAGE', type: 'TEXT', order: 23 },
  { key: 'about_responsibility_1_desc', value: 'We serve as the voice of employees, representing concerns, ideas, and feedback to management. Our committee ensures two-way communication between leadership and staff, fostering transparency and trust.', section: 'ABOUT_PAGE', type: 'TEXT', order: 24 },
  { key: 'about_responsibility_2_title', value: 'Organizing Engagement Activities', section: 'ABOUT_PAGE', type: 'TEXT', order: 25 },
  { key: 'about_responsibility_2_desc', value: 'From hiking adventures and sports tournaments to cultural celebrations and team-building workshops, we organize diverse activities that bring our community together, strengthen bonds, and create memorable experiences.', section: 'ABOUT_PAGE', type: 'TEXT', order: 26 },
  { key: 'about_responsibility_3_title', value: 'Wellness & Health Initiatives', section: 'ABOUT_PAGE', type: 'TEXT', order: 27 },
  { key: 'about_responsibility_3_desc', value: 'We promote physical and mental well-being through regular sports activities, wellness challenges, and health awareness programs. A healthy team is a happy and productive team.', section: 'ABOUT_PAGE', type: 'TEXT', order: 28 },
  { key: 'about_responsibility_4_title', value: 'Professional Development Support', section: 'ABOUT_PAGE', type: 'TEXT', order: 29 },
  { key: 'about_responsibility_4_desc', value: 'We facilitate knowledge-sharing sessions, skill-building workshops, and mentorship opportunities that support career growth and continuous learning within our organization.', section: 'ABOUT_PAGE', type: 'TEXT', order: 30 },
  { key: 'about_responsibility_5_title', value: 'Building Workplace Culture', section: 'ABOUT_PAGE', type: 'TEXT', order: 31 },
  { key: 'about_responsibility_5_desc', value: 'Through inclusive celebrations, recognition programs, and community-building initiatives, we cultivate a positive workplace culture where everyone feels valued, respected, and motivated to contribute their best.', section: 'ABOUT_PAGE', type: 'TEXT', order: 32 },
  { key: 'about_team_title', value: 'Committee Structure', section: 'ABOUT_PAGE', type: 'TEXT', order: 33 },
  { key: 'about_team_subtitle', value: 'Dedicated volunteers serving our employee community', section: 'ABOUT_PAGE', type: 'TEXT', order: 34 },
  { key: 'about_team_description', value: 'The Nepal Employee Committee is composed of dedicated volunteers from various departments who work together to represent employee interests and organize engaging activities. Our team meets regularly to discuss concerns, plan events, and ensure effective communication between staff and leadership.', section: 'ABOUT_PAGE', type: 'TEXT', order: 35 },
  
  // Guidelines Page
  { key: 'guidelines_hero_title', value: 'Event Guidelines', section: 'GUIDELINES_PAGE', type: 'TEXT', order: 1 },
  { key: 'guidelines_hero_subtitle', value: 'Essential rules and best practices for participating in NEC activities', section: 'GUIDELINES_PAGE', type: 'TEXT', order: 2 },
  { key: 'guidelines_general_title', value: 'General Event Guidelines', section: 'GUIDELINES_PAGE', type: 'TEXT', order: 3 },
  { key: 'guidelines_general_subtitle', value: 'These guidelines apply to all NEC-organized activities', section: 'GUIDELINES_PAGE', type: 'TEXT', order: 4 },
  { key: 'guidelines_general_1_title', value: 'Register in Advance', section: 'GUIDELINES_PAGE', type: 'TEXT', order: 5 },
  { key: 'guidelines_general_1_desc', value: 'Always register through the platform before the registration deadline. Walk-ins may not be accommodated due to capacity and planning constraints.', section: 'GUIDELINES_PAGE', type: 'TEXT', order: 6 },
  { key: 'guidelines_general_2_title', value: 'Respect Event Timings', section: 'GUIDELINES_PAGE', type: 'TEXT', order: 7 },
  { key: 'guidelines_general_2_desc', value: 'Arrive on time for departures and activities. Late arrivals may miss transportation or scheduled activities and could impact the entire group.', section: 'GUIDELINES_PAGE', type: 'TEXT', order: 8 },
  { key: 'guidelines_general_3_title', value: 'Follow Coordinator Instructions', section: 'GUIDELINES_PAGE', type: 'TEXT', order: 9 },
  { key: 'guidelines_general_3_desc', value: 'Event coordinators are responsible for safety and organization. Please follow their guidance at all times during activities.', section: 'GUIDELINES_PAGE', type: 'TEXT', order: 10 },
  { key: 'guidelines_general_4_title', value: 'Cancellation Policy', section: 'GUIDELINES_PAGE', type: 'TEXT', order: 11 },
  { key: 'guidelines_general_4_desc', value: 'If you must cancel, notify coordinators at least 48 hours in advance. Last-minute cancellations without valid reasons may affect future participation eligibility.', section: 'GUIDELINES_PAGE', type: 'TEXT', order: 12 },
  { key: 'guidelines_general_5_title', value: 'Respectful Behavior', section: 'GUIDELINES_PAGE', type: 'TEXT', order: 13 },
  { key: 'guidelines_general_5_desc', value: 'Treat fellow participants, coordinators, and venue staff with respect. Inappropriate behavior, harassment, or discrimination will not be tolerated.', section: 'GUIDELINES_PAGE', type: 'TEXT', order: 14 },
  { key: 'guidelines_general_6_title', value: 'Environmental Responsibility', section: 'GUIDELINES_PAGE', type: 'TEXT', order: 15 },
  { key: 'guidelines_general_6_desc', value: 'Help preserve natural environments and venues. Dispose of waste properly, avoid littering, and respect local communities and ecosystems.', section: 'GUIDELINES_PAGE', type: 'TEXT', order: 16 },
  { key: 'guidelines_hiking_title', value: 'Hiking-Specific Guidelines', section: 'GUIDELINES_PAGE', type: 'TEXT', order: 17 },
  { key: 'guidelines_hiking_1_title', value: 'Physical Fitness Assessment', section: 'GUIDELINES_PAGE', type: 'TEXT', order: 18 },
  { key: 'guidelines_hiking_1_desc', value: 'Choose hikes appropriate for your fitness level. Review difficulty ratings (Easy, Moderate, Difficult) and distance before registering. Consult coordinators if unsure about suitability.', section: 'GUIDELINES_PAGE', type: 'TEXT', order: 19 },
  { key: 'guidelines_hiking_2_title', value: 'Essential Gear & Equipment', section: 'GUIDELINES_PAGE', type: 'TEXT', order: 20 },
  { key: 'guidelines_hiking_2_desc', value: 'Wear proper hiking shoes with good grip. Bring water (minimum 1.5L), snacks, sunscreen, hat, light jacket, and personal first-aid items. Detailed packing lists are provided for each hike.', section: 'GUIDELINES_PAGE', type: 'TEXT', order: 21 },
  { key: 'guidelines_hiking_3_title', value: 'Stay with the Group', section: 'GUIDELINES_PAGE', type: 'TEXT', order: 22 },
  { key: 'guidelines_hiking_3_desc', value: 'Never wander off alone or ahead of the group. Follow the designated trail and pace set by coordinators. Use the buddy system and inform coordinators if you need to stop.', section: 'GUIDELINES_PAGE', type: 'TEXT', order: 23 },
  { key: 'guidelines_hiking_4_title', value: 'Weather Awareness', section: 'GUIDELINES_PAGE', type: 'TEXT', order: 24 },
  { key: 'guidelines_hiking_4_desc', value: 'Check weather forecasts before departure. Hikes may be cancelled or rescheduled due to unsafe conditions. Follow coordinator decisions regarding weather-related changes.', section: 'GUIDELINES_PAGE', type: 'TEXT', order: 25 },
  { key: 'guidelines_hiking_5_title', value: 'Medical Disclosure', section: 'GUIDELINES_PAGE', type: 'TEXT', order: 26 },
  { key: 'guidelines_hiking_5_desc', value: 'Inform coordinators of any medical conditions, allergies, or medications before the hike. Carry necessary medications and inform your buddy of their location and usage.', section: 'GUIDELINES_PAGE', type: 'TEXT', order: 27 },
  { key: 'guidelines_sports_title', value: 'Sports Activity Guidelines', section: 'GUIDELINES_PAGE', type: 'TEXT', order: 28 },
  { key: 'guidelines_sports_1_title', value: 'Weekly Participation System', section: 'GUIDELINES_PAGE', type: 'TEXT', order: 29 },
  { key: 'guidelines_sports_1_desc', value: 'Update your participation status weekly through the platform. Your opt-in confirms your attendance for that specific week. Opt-out if you cannot make it to allow others to plan accordingly.', section: 'GUIDELINES_PAGE', type: 'TEXT', order: 30 },
  { key: 'guidelines_sports_2_title', value: 'Punctuality is Key', section: 'GUIDELINES_PAGE', type: 'TEXT', order: 31 },
  { key: 'guidelines_sports_2_desc', value: 'Arrive at the venue at least 10 minutes before the scheduled start time. Warm up properly and be ready to play. Venues have time slots that must be respected.', section: 'GUIDELINES_PAGE', type: 'TEXT', order: 32 },
  { key: 'guidelines_sports_3_title', value: 'Fair Play & Sportsmanship', section: 'GUIDELINES_PAGE', type: 'TEXT', order: 33 },
  { key: 'guidelines_sports_3_desc', value: 'Remember, it\'s about fun and fitness, not just winning. Play fair, respect opponents and referees, and maintain a positive attitude. Aggressive or unsportsmanlike behavior will not be tolerated.', section: 'GUIDELINES_PAGE', type: 'TEXT', order: 34 },
  { key: 'guidelines_sports_4_title', value: 'Equipment Care', section: 'GUIDELINES_PAGE', type: 'TEXT', order: 35 },
  { key: 'guidelines_sports_4_desc', value: 'Handle shared equipment with care. Report any damage immediately. If you bring personal gear, mark it clearly and take responsibility for it.', section: 'GUIDELINES_PAGE', type: 'TEXT', order: 36 },
  { key: 'guidelines_sports_5_title', value: 'Injury Prevention', section: 'GUIDELINES_PAGE', type: 'TEXT', order: 37 },
  { key: 'guidelines_sports_5_desc', value: 'Warm up before playing and cool down after. Know your limits and take breaks when needed. Report any injuries immediately to coordinators, no matter how minor they seem.', section: 'GUIDELINES_PAGE', type: 'TEXT', order: 38 },
  { key: 'guidelines_safety_title', value: 'Safety First', section: 'GUIDELINES_PAGE', type: 'TEXT', order: 39 },
  { key: 'guidelines_safety_1', value: 'Always prioritize personal and group safety over activity completion', section: 'GUIDELINES_PAGE', type: 'TEXT', order: 40 },
  { key: 'guidelines_safety_2', value: 'Inform coordinators immediately of any safety concerns or incidents', section: 'GUIDELINES_PAGE', type: 'TEXT', order: 41 },
  { key: 'guidelines_safety_3', value: 'Carry emergency contact information and any necessary medications', section: 'GUIDELINES_PAGE', type: 'TEXT', order: 42 },
  { key: 'guidelines_safety_4', value: 'Follow all safety protocols and emergency procedures explained by coordinators', section: 'GUIDELINES_PAGE', type: 'TEXT', order: 43 },
  { key: 'guidelines_conduct_title', value: 'Code of Conduct', section: 'GUIDELINES_PAGE', type: 'TEXT', order: 44 },
  { key: 'guidelines_conduct_1', value: 'Be inclusive and welcoming to all participants regardless of skill level', section: 'GUIDELINES_PAGE', type: 'TEXT', order: 45 },
  { key: 'guidelines_conduct_2', value: 'Maintain professional behavior as representatives of Infinite Computer Solutions', section: 'GUIDELINES_PAGE', type: 'TEXT', order: 46 },
  { key: 'guidelines_conduct_3', value: 'Support and encourage fellow participants throughout the activity', section: 'GUIDELINES_PAGE', type: 'TEXT', order: 47 },
  { key: 'guidelines_conduct_4', value: 'Provide constructive feedback to improve future events and experiences', section: 'GUIDELINES_PAGE', type: 'TEXT', order: 48 },
  { key: 'guidelines_registration_title', value: 'Registration & Cancellation Policy', section: 'GUIDELINES_PAGE', type: 'TEXT', order: 49 },
  { key: 'guidelines_registration_1', value: 'Register only if you are committed to attending. Frequent no-shows may result in temporary suspension from future events.', section: 'GUIDELINES_PAGE', type: 'TEXT', order: 50 },
  { key: 'guidelines_registration_2', value: 'Check eligibility requirements before registering (some events may have skill level or experience prerequisites).', section: 'GUIDELINES_PAGE', type: 'TEXT', order: 51 },
  { key: 'guidelines_registration_3', value: 'Provide accurate information during registration including emergency contacts and any special requirements.', section: 'GUIDELINES_PAGE', type: 'TEXT', order: 52 },
  { key: 'guidelines_cancellation_1', value: 'Cancel your registration at least 48 hours before the event to allow others to join from the waitlist.', section: 'GUIDELINES_PAGE', type: 'TEXT', order: 53 },
  { key: 'guidelines_cancellation_2', value: 'Emergency cancellations should be communicated to coordinators immediately via phone or direct message.', section: 'GUIDELINES_PAGE', type: 'TEXT', order: 54 },
  { key: 'guidelines_cancellation_3', value: 'Refunds for paid events will be processed within 7 business days for cancellations made 48+ hours in advance.', section: 'GUIDELINES_PAGE', type: 'TEXT', order: 55 },
  { key: 'guidelines_footer_note', value: 'These guidelines are subject to change. Please check regularly for updates. For questions, contact the NEC team.', section: 'GUIDELINES_PAGE', type: 'TEXT', order: 56 },
  
  // Contact Page
  { key: 'contact_hero_title', value: 'Get In Touch', section: 'CONTACT_PAGE', type: 'TEXT', order: 1 },
  { key: 'contact_hero_subtitle', value: 'Have questions, suggestions, or feedback? We\'re here to listen and help.', section: 'CONTACT_PAGE', type: 'TEXT', order: 2 },
  { key: 'contact_address_title', value: 'Office Address', section: 'CONTACT_PAGE', type: 'TEXT', order: 3 },
  { key: 'contact_address', value: 'Hattisar Sadak 429, Ward No. 1\\nKathmandu, Nepal - 44600', section: 'CONTACT_PAGE', type: 'TEXT', order: 4 },
  { key: 'contact_email_title', value: 'Email Us', section: 'CONTACT_PAGE', type: 'TEXT', order: 5 },
  { key: 'contact_email', value: 'nec@infinite.com', section: 'CONTACT_PAGE', type: 'TEXT', order: 6 },
  { key: 'contact_phone_title', value: 'Call Us', section: 'CONTACT_PAGE', type: 'TEXT', order: 7 },
  { key: 'contact_phone', value: '+977-1-XXXXXXX', section: 'CONTACT_PAGE', type: 'TEXT', order: 8 },
  { key: 'contact_hours_title', value: 'Office Hours', section: 'CONTACT_PAGE', type: 'TEXT', order: 9 },
  { key: 'contact_hours_weekday', value: 'Monday - Friday: 9:00 AM - 6:00 PM', section: 'CONTACT_PAGE', type: 'TEXT', order: 10 },
  { key: 'contact_hours_weekend', value: 'Saturday - Sunday: Event-based', section: 'CONTACT_PAGE', type: 'TEXT', order: 11 },
  { key: 'contact_form_title', value: 'Send Us a Message', section: 'CONTACT_PAGE', type: 'TEXT', order: 12 },
  { key: 'contact_form_subtitle', value: 'Fill out the form below and we\'ll get back to you as soon as possible.', section: 'CONTACT_PAGE', type: 'TEXT', order: 13 },
  { key: 'contact_tips_title', value: 'Before You Contact Us', section: 'CONTACT_PAGE', type: 'TEXT', order: 14 },
  { key: 'contact_tip_1', value: 'Check the FAQ page for quick answers', section: 'CONTACT_PAGE', type: 'TEXT', order: 15 },
  { key: 'contact_tip_2', value: 'Review event guidelines for participation rules', section: 'CONTACT_PAGE', type: 'TEXT', order: 16 },
  { key: 'contact_tip_3', value: 'For urgent matters, call during office hours', section: 'CONTACT_PAGE', type: 'TEXT', order: 17 },
  { key: 'contact_tip_4', value: 'Include relevant details for faster response', section: 'CONTACT_PAGE', type: 'TEXT', order: 18 },
  { key: 'contact_map_title', value: 'Find Us', section: 'CONTACT_PAGE', type: 'TEXT', order: 19 },
  { key: 'contact_map_placeholder', value: 'Map integration coming soon', section: 'CONTACT_PAGE', type: 'TEXT', order: 20 },
]

async function seedCMS() {
  console.log('🌱 Seeding CMS content...')

  for (const content of defaultCMSContent) {
    await prisma.cMSContent.upsert({
      where: { key: content.key },
      update: {
        value: content.value,
        section: content.section,
        type: content.type,
        order: content.order,
        isActive: true,
      },
      create: content,
    })
  }

  console.log('✅ CMS content seeded successfully!')
}

seedCMS()
  .catch((error) => {
    console.error('Error seeding CMS:', error)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
