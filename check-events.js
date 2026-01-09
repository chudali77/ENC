const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

(async () => {
  try {
    console.log('Checking database events...\n');
    
    // Check approved events
    const events = await prisma.event.findMany({
      where: { status: 'APPROVED' },
      select: {
        id: true,
        title: true,
        type: true,
        date: true,
        status: true,
        finalListPublished: true
      }
    });
    console.log('Approved Events:', events.length);
    events.forEach(e => {
      console.log(`  - ${e.title} (${e.type}) - Date: ${e.date} - Final List: ${e.finalListPublished}`);
    });
    
    // Check calendar events
    const calEvents = await prisma.calendarEvent.findMany({
      select: {
        id: true,
        title: true,
        type: true,
        date: true,
        color: true
      }
    });
    console.log('\nCalendar Events:', calEvents.length);
    calEvents.forEach(e => {
      console.log(`  - ${e.title} (${e.type}) - Date: ${e.date}`);
    });
    
    await prisma.$disconnect();
  } catch (error) {
    console.error('Error:', error);
    await prisma.$disconnect();
    process.exit(1);
  }
})();
