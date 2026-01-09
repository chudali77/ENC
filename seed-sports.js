const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function seedSportsEvents() {
  console.log('Seeding default weekly sports events...\n');

  const defaultSports = [
    {
      sportName: 'Cricket',
      day: 'SATURDAY',
      startTime: '15:00',
      endTime: '17:00',
      venue: 'KCA',
      isActive: true,
      isRecurring: true
    },
    {
      sportName: 'Basketball',
      day: 'SATURDAY',
      startTime: '10:00',
      endTime: '11:00',
      venue: 'Hoops',
      isActive: true,
      isRecurring: true
    },
    {
      sportName: 'Badminton',
      day: 'SUNDAY',
      startTime: '16:00',
      endTime: '17:00',
      venue: 'Dhanvantari',
      isActive: true,
      isRecurring: true
    },
    {
      sportName: 'Futsal',
      day: 'SUNDAY',
      startTime: '08:00',
      endTime: '11:00',
      venue: 'Dhanvantari',
      isActive: true,
      isRecurring: true
    }
  ];

  for (const sport of defaultSports) {
    try {
      const created = await prisma.sportsEvent.create({
        data: sport
      });
      console.log(`✓ Created: ${sport.sportName} - ${sport.day} ${sport.startTime}-${sport.endTime} at ${sport.venue}`);
    } catch (error) {
      console.error(`✗ Failed to create ${sport.sportName}:`, error.message);
    }
  }

  console.log('\nSeeding completed!');
  await prisma.$disconnect();
}

seedSportsEvents()
  .catch((error) => {
    console.error('Error seeding sports events:', error);
    process.exit(1);
  });
