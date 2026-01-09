const { PrismaClient } = require('@prisma/client')
const bcrypt = require('bcryptjs')

const prisma = new PrismaClient()

async function main() {
  // Create admin user
  const adminPassword = await bcrypt.hash('admin123', 12)
  const admin = await prisma.user.upsert({
    where: { email: 'admin@infinitenepal.com' },
    update: {},
    create: {
      email: 'admin@infinitenepal.com',
      password: adminPassword,
      name: 'NEC Admin',
      role: 'ADMIN',
      department: 'Nepal Employee Committee',
    },
  })

  // Create sample employee
  const employeePassword = await bcrypt.hash('employee123', 12)
  const employee = await prisma.user.upsert({
    where: { email: 'employee@infinitenepal.com' },
    update: {},
    create: {
      email: 'employee@infinitenepal.com',
      password: employeePassword,
      name: 'John Doe',
      role: 'EMPLOYEE',
      department: 'Engineering',
    },
  })

  // Create sample hiking events
  const hikingEvent1 = await prisma.event.create({
    data: {
      title: 'Shivapuri Peak Adventure',
      description: 'Join us for an exciting hike to Shivapuri Peak! This moderate difficulty hike takes you through beautiful rhododendron forests and offers stunning views of the Kathmandu Valley and the Himalayas. Perfect for intermediate hikers looking for a weekend adventure.',
      type: 'HIKING',
      date: new Date('2026-01-20T06:00:00'),
      location: 'Shivapuri National Park',
      capacity: 25,
      status: 'APPROVED',
      difficulty: 'MODERATE',
      distance: '12 km',
      elevation: '800m',
      coordinatorId: employee.id,
    },
  })

  const hikingEvent2 = await prisma.event.create({
    data: {
      title: 'Champadevi Sunrise Hike',
      description: 'Experience a magical sunrise from Champadevi hill. This easy hike is perfect for beginners and offers panoramic views of the valley. We will start early morning to catch the sunrise.',
      type: 'HIKING',
      date: new Date('2026-02-01T05:00:00'),
      location: 'Champadevi, Kirtipur',
      capacity: 30,
      status: 'APPROVED',
      difficulty: 'EASY',
      distance: '6 km',
      elevation: '400m',
      coordinatorId: admin.id,
    },
  })

  // Create sample sports event
  const sportsEvent = await prisma.event.create({
    data: {
      title: 'Inter-Department Football Tournament',
      description: 'Annual football tournament between departments. Form your team and compete for the championship trophy! Matches will be played in knockout format.',
      type: 'SPORTS',
      date: new Date('2026-01-25T14:00:00'),
      location: 'Dasharath Stadium',
      capacity: 100,
      status: 'APPROVED',
      coordinatorId: admin.id,
    },
  })

  // Create sample company event
  const companyEvent = await prisma.event.create({
    data: {
      title: 'New Year Celebration 2026',
      description: 'Ring in the new year with your colleagues! Join us for an evening of music, dance, food, and fun. There will be performances, games, and prizes.',
      type: 'COMPANY',
      date: new Date('2026-01-15T18:00:00'),
      location: 'Head Office, Conference Hall',
      capacity: 200,
      status: 'APPROVED',
      coordinatorId: admin.id,
    },
  })

  // Create calendar events
  await prisma.calendarEvent.createMany({
    data: [
      {
        title: 'Shivapuri Peak Hike',
        description: 'Hiking event at Shivapuri National Park',
        type: 'HIKING',
        date: new Date('2026-01-20'),
        color: '#22c55e',
      },
      {
        title: 'Football Tournament',
        description: 'Inter-department football matches',
        type: 'SPORTS',
        date: new Date('2026-01-25'),
        color: '#3b82f6',
      },
      {
        title: 'New Year Celebration',
        description: 'Company-wide new year party',
        type: 'MEETING',
        date: new Date('2026-01-15'),
        color: '#8b5cf6',
      },
      {
        title: 'Team Building Workshop',
        description: 'Interactive workshop on team collaboration',
        type: 'WORKSHOP',
        date: new Date('2026-02-05'),
        color: '#f59e0b',
      },
      {
        title: 'Republic Day',
        description: 'National Holiday',
        type: 'HOLIDAY',
        date: new Date('2026-01-26'),
        color: '#ef4444',
      },
    ],
  })

  // Create blog posts
  await prisma.blogPost.createMany({
    data: [
      {
        title: 'Welcome to Infinite Nepal Employee Platform',
        slug: 'welcome-to-infinite-nepal',
        excerpt: 'Introducing our new employee engagement platform designed to bring us closer together.',
        content: `We are excited to launch the Infinite Nepal Employee Engagement Platform! This platform is designed by the Nepal Employee Committee (NEC) to help employees connect, engage, and thrive together.

Here's what you can do on this platform:

1. **Hiking Events**: Join or organize hiking trips to explore Nepal's beautiful trails with your colleagues.

2. **Sports Activities**: Participate in various sports events and tournaments.

3. **Company Events**: Stay updated about company celebrations, workshops, and team-building activities.

4. **NEC Calendar**: View all upcoming events in one place with our color-coded calendar.

5. **Blog**: Read the latest news, success stories, and announcements.

We encourage everyone to actively participate and make the most of these opportunities to connect with your colleagues outside of work.

Happy exploring!
- Nepal Employee Committee`,
        category: 'ANNOUNCEMENT',
        published: true,
        authorId: admin.id,
      },
      {
        title: 'Highlights from Our Nagarkot Sunrise Hike',
        slug: 'nagarkot-sunrise-hike-recap',
        excerpt: 'Relive the magical moments from our recent sunrise hike to Nagarkot with 40 participants.',
        content: `Last weekend, 40 of our colleagues embarked on an unforgettable journey to Nagarkot to witness the majestic sunrise over the Himalayas.

The adventure began at 4 AM when we gathered at the office for the bus ride to Nagarkot. Despite the early hour, everyone was filled with excitement and enthusiasm.

**Highlights:**
- Stunning views of the Himalayan range including Mt. Everest
- Perfect weather conditions for the hike
- Delicious breakfast at a local restaurant
- Great conversations and team bonding

A big thank you to our coordinator Ramesh for organizing such a wonderful event. Stay tuned for more hiking adventures!`,
        category: 'EVENT_RECAP',
        published: true,
        authorId: admin.id,
      },
      {
        title: 'Meet Our Employee of the Month: Priya Sharma',
        slug: 'employee-of-month-priya-sharma',
        excerpt: 'Celebrating Priya Sharma for her outstanding contributions and leadership in organizing community events.',
        content: `We are proud to announce Priya Sharma as our Employee of the Month!

Priya has been instrumental in organizing multiple successful events over the past quarter, including:

- The Annual Company Picnic with 200+ attendees
- Weekly yoga sessions for stress relief
- The book club initiative

Her dedication to employee welfare and ability to bring people together has made a significant positive impact on our workplace culture.

Congratulations, Priya! Your efforts are truly appreciated.`,
        category: 'SUCCESS_STORY',
        published: true,
        authorId: admin.id,
      },
    ],
  })

  console.log('Database seeded successfully!')
  console.log('Admin login: admin@infinitenepal.com / admin123')
  console.log('Employee login: employee@infinitenepal.com / employee123')
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
