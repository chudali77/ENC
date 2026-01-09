const { PrismaClient: PrismaClientSQLite } = require('@prisma/client');
const { PrismaClient: PrismaClientPostgres } = require('@prisma/client');
const path = require('path');

// SQLite client
const sqliteClient = new PrismaClientSQLite({
  datasources: {
    db: {
      url: 'file:./prisma/dev.db'
    }
  }
});

// PostgreSQL client (uses .env DATABASE_URL)
const postgresClient = new PrismaClientPostgres();

async function migrateData() {
  console.log('🚀 Starting data migration from SQLite to PostgreSQL...\n');

  try {
    // Migrate Users
    console.log('📊 Migrating Users...');
    const users = await sqliteClient.user.findMany();
    console.log(`Found ${users.length} users`);
    
    for (const user of users) {
      await postgresClient.user.upsert({
        where: { id: user.id },
        update: user,
        create: user,
      });
    }
    console.log('✅ Users migrated\n');

    // Migrate Events
    console.log('📊 Migrating Events...');
    const events = await sqliteClient.event.findMany();
    console.log(`Found ${events.length} events`);
    
    for (const event of events) {
      await postgresClient.event.upsert({
        where: { id: event.id },
        update: event,
        create: event,
      });
    }
    console.log('✅ Events migrated\n');

    // Migrate Event Applications
    console.log('📊 Migrating Event Applications...');
    const applications = await sqliteClient.eventApplication.findMany();
    console.log(`Found ${applications.length} applications`);
    
    for (const app of applications) {
      await postgresClient.eventApplication.upsert({
        where: { id: app.id },
        update: app,
        create: app,
      });
    }
    console.log('✅ Event Applications migrated\n');

    // Migrate Event Participations
    console.log('📊 Migrating Event Participations...');
    const participations = await sqliteClient.eventParticipation.findMany();
    console.log(`Found ${participations.length} participations`);
    
    for (const participation of participations) {
      await postgresClient.eventParticipation.upsert({
        where: { id: participation.id },
        update: participation,
        create: participation,
      });
    }
    console.log('✅ Event Participations migrated\n');

    // Migrate Coordinator Calls
    console.log('📊 Migrating Coordinator Calls...');
    const coordinatorCalls = await sqliteClient.coordinatorCall.findMany();
    console.log(`Found ${coordinatorCalls.length} coordinator calls`);
    
    for (const call of coordinatorCalls) {
      await postgresClient.coordinatorCall.upsert({
        where: { id: call.id },
        update: call,
        create: call,
      });
    }
    console.log('✅ Coordinator Calls migrated\n');

    // Migrate Blog Posts
    console.log('📊 Migrating Blog Posts...');
    const blogPosts = await sqliteClient.blogPost.findMany();
    console.log(`Found ${blogPosts.length} blog posts`);
    
    for (const post of blogPosts) {
      await postgresClient.blogPost.upsert({
        where: { id: post.id },
        update: post,
        create: post,
      });
    }
    console.log('✅ Blog Posts migrated\n');

    // Migrate Blog Comments
    console.log('📊 Migrating Blog Comments...');
    const blogComments = await sqliteClient.blogComment.findMany();
    console.log(`Found ${blogComments.length} blog comments`);
    
    for (const comment of blogComments) {
      await postgresClient.blogComment.upsert({
        where: { id: comment.id },
        update: comment,
        create: comment,
      });
    }
    console.log('✅ Blog Comments migrated\n');

    // Migrate Blog Likes
    console.log('📊 Migrating Blog Likes...');
    const blogLikes = await sqliteClient.blogLike.findMany();
    console.log(`Found ${blogLikes.length} blog likes`);
    
    for (const like of blogLikes) {
      await postgresClient.blogLike.upsert({
        where: { id: like.id },
        update: like,
        create: like,
      });
    }
    console.log('✅ Blog Likes migrated\n');

    // Migrate Calendar Events
    console.log('📊 Migrating Calendar Events...');
    const calendarEvents = await sqliteClient.calendarEvent.findMany();
    console.log(`Found ${calendarEvents.length} calendar events`);
    
    for (const event of calendarEvents) {
      await postgresClient.calendarEvent.upsert({
        where: { id: event.id },
        update: event,
        create: event,
      });
    }
    console.log('✅ Calendar Events migrated\n');

    console.log('🎉 Migration completed successfully!');
    console.log('\n📈 Summary:');
    console.log(`   Users: ${users.length}`);
    console.log(`   Events: ${events.length}`);
    console.log(`   Applications: ${applications.length}`);
    console.log(`   Participations: ${participations.length}`);
    console.log(`   Coordinator Calls: ${coordinatorCalls.length}`);
    console.log(`   Blog Posts: ${blogPosts.length}`);
    console.log(`   Blog Comments: ${blogComments.length}`);
    console.log(`   Blog Likes: ${blogLikes.length}`);
    console.log(`   Calendar Events: ${calendarEvents.length}`);

  } catch (error) {
    console.error('❌ Migration failed:', error);
    throw error;
  } finally {
    await sqliteClient.$disconnect();
    await postgresClient.$disconnect();
  }
}

migrateData()
  .then(() => {
    console.log('\n✨ All done! Your data is now in PostgreSQL.');
    process.exit(0);
  })
  .catch((error) => {
    console.error('\n💥 Fatal error:', error);
    process.exit(1);
  });
