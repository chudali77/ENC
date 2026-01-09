const sqlite3 = require('better-sqlite3');
const { Client } = require('pg');

const sqliteDb = new sqlite3('./prisma/dev.db', { readonly: true });
const pgClient = new Client({
  host: 'localhost',
  port: 5432,
  database: 'infinite_nepal',
  user: 'postgres',
  password: '@dm1n',
});

async function migrate() {
  console.log('🚀 Starting SQLite to PostgreSQL migration...\n');
  
  try {
    await pgClient.connect();
    console.log('✅ Connected to PostgreSQL\n');

    // Helper function to convert SQLite timestamp to ISO date
    const toISODate = (timestamp) => {
      if (!timestamp) return null;
      return new Date(parseInt(timestamp)).toISOString();
    };

    // Migrate Users
    console.log('📊 Migrating Users...');
    const users = sqliteDb.prepare('SELECT * FROM User').all();
    console.log(`Found ${users.length} users`);
    
    for (const user of users) {
      await pgClient.query(`
        INSERT INTO "User" (id, email, password, name, role, avatar, department, "createdAt", "updatedAt")
        VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9)
        ON CONFLICT (id) DO UPDATE SET
          email = EXCLUDED.email,
          password = EXCLUDED.password,
          name = EXCLUDED.name,
          role = EXCLUDED.role,
          avatar = EXCLUDED.avatar,
          department = EXCLUDED.department,
          "updatedAt" = EXCLUDED."updatedAt"
      `, [user.id, user.email, user.password, user.name, user.role, user.avatar, user.department, toISODate(user.createdAt), toISODate(user.updatedAt)]);
    }
    console.log('✅ Users migrated\n');

    // Migrate CoordinatorCall
    console.log('📊 Migrating Coordinator Calls...');
    const coordinatorCalls = sqliteDb.prepare('SELECT * FROM CoordinatorCall').all();
    console.log(`Found ${coordinatorCalls.length} coordinator calls`);
    
    for (const call of coordinatorCalls) {
      await pgClient.query(`
        INSERT INTO "CoordinatorCall" (id, "isOpen", "openDate", "closeDate", description, "createdAt", "updatedAt")
        VALUES ($1, $2, $3, $4, $5, $6, $7)
        ON CONFLICT (id) DO UPDATE SET
          "isOpen" = EXCLUDED."isOpen",
          "openDate" = EXCLUDED."openDate",
          "closeDate" = EXCLUDED."closeDate",
          description = EXCLUDED.description,
          "updatedAt" = EXCLUDED."updatedAt"
      `, [call.id, call.isOpen, toISODate(call.openDate), toISODate(call.closeDate), call.description, toISODate(call.createdAt), toISODate(call.updatedAt)]);
    }
    console.log('✅ Coordinator Calls migrated\n');

    // Migrate Events
    console.log('📊 Migrating Events...');
    const events = sqliteDb.prepare('SELECT * FROM Event').all();
    console.log(`Found ${events.length} events`);
    
    for (const event of events) {
      await pgClient.query(`
        INSERT INTO "Event" (
          id, title, description, type, date, "endDate", location, capacity, image, status,
          difficulty, distance, elevation, "hikeType", "geoLocation", latitude, longitude,
          duration, "importantItems", "vanRoute", "tentativeDates",
          "participationEnabled", "participationStartTime", "participationEndTime",
          "maxParticipants", "finalListPublished", "coordinatorId", "createdAt", "updatedAt"
        )
        VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, $14, $15, $16, $17, $18, $19, $20, $21, $22, $23, $24, $25, $26, $27, $28, $29)
        ON CONFLICT (id) DO UPDATE SET
          title = EXCLUDED.title,
          description = EXCLUDED.description,
          status = EXCLUDED.status,
          "updatedAt" = EXCLUDED."updatedAt"
      `, [
        event.id, event.title, event.description, event.type, toISODate(event.date), toISODate(event.endDate),
        event.location, event.capacity, event.image, event.status, event.difficulty,
        event.distance, event.elevation, event.hikeType, event.geoLocation, event.latitude,
        event.longitude, event.duration, event.importantItems, event.vanRoute,
        event.tentativeDates, event.participationEnabled, toISODate(event.participationStartTime),
        toISODate(event.participationEndTime), event.maxParticipants, event.finalListPublished,
        event.coordinatorId, toISODate(event.createdAt), toISODate(event.updatedAt)
      ]);
    }
    console.log('✅ Events migrated\n');

    // Migrate Event Applications
    console.log('📊 Migrating Event Applications...');
    const applications = sqliteDb.prepare('SELECT * FROM EventApplication').all();
    console.log(`Found ${applications.length} applications`);
    
    for (const app of applications) {
      await pgClient.query(`
        INSERT INTO "EventApplication" (id, status, message, "eventId", "userId", "createdAt", "updatedAt")
        VALUES ($1, $2, $3, $4, $5, $6, $7)
        ON CONFLICT (id) DO UPDATE SET
          status = EXCLUDED.status,
          message = EXCLUDED.message,
          "updatedAt" = EXCLUDED."updatedAt"
      `, [app.id, app.status, app.message, app.eventId, app.userId, toISODate(app.createdAt), toISODate(app.updatedAt)]);
    }
    console.log('✅ Event Applications migrated\n');

    // Migrate Event Participations
    console.log('📊 Migrating Event Participations...');
    const participations = sqliteDb.prepare('SELECT * FROM EventParticipation').all();
    console.log(`Found ${participations.length} participations`);
    
    for (const participation of participations) {
      await pgClient.query(`
        INSERT INTO "EventParticipation" (id, "clickedAt", selected, "selectionOrder", "eventId", "userId", "createdAt", "updatedAt")
        VALUES ($1, $2, $3, $4, $5, $6, $7, $8)
        ON CONFLICT (id) DO UPDATE SET
          selected = EXCLUDED.selected,
          "selectionOrder" = EXCLUDED."selectionOrder",
          "updatedAt" = EXCLUDED."updatedAt"
      `, [participation.id, toISODate(participation.clickedAt), participation.selected, participation.selectionOrder, participation.eventId, participation.userId, toISODate(participation.createdAt), toISODate(participation.updatedAt)]);
    }
    console.log('✅ Event Participations migrated\n');

    // Migrate Blog Posts
    console.log('📊 Migrating Blog Posts...');
    const blogPosts = sqliteDb.prepare('SELECT * FROM BlogPost').all();
    console.log(`Found ${blogPosts.length} blog posts`);
    
    for (const post of blogPosts) {
      await pgClient.query(`
        INSERT INTO "BlogPost" (
          id, title, slug, excerpt, content, image, category, published, visibility,
          "commentsDisabled", attachments, "editedAt", "isDeleted", "authorId", "createdAt", "updatedAt"
        )
        VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, $14, $15, $16)
        ON CONFLICT (id) DO UPDATE SET
          title = EXCLUDED.title,
          content = EXCLUDED.content,
          "editedAt" = EXCLUDED."editedAt",
          "updatedAt" = EXCLUDED."updatedAt"
      `, [
        post.id, post.title, post.slug, post.excerpt, post.content, post.image,
        post.category, post.published, post.visibility, post.commentsDisabled,
        post.attachments, toISODate(post.editedAt), post.isDeleted, post.authorId,
        toISODate(post.createdAt), toISODate(post.updatedAt)
      ]);
    }
    console.log('✅ Blog Posts migrated\n');

    // Migrate Blog Comments
    console.log('📊 Migrating Blog Comments...');
    const blogComments = sqliteDb.prepare('SELECT * FROM BlogComment').all();
    console.log(`Found ${blogComments.length} blog comments`);
    
    for (const comment of blogComments) {
      await pgClient.query(`
        INSERT INTO "BlogComment" (id, content, "postId", "userId", "editedAt", "isDeleted", "createdAt", "updatedAt")
        VALUES ($1, $2, $3, $4, $5, $6, $7, $8)
        ON CONFLICT (id) DO UPDATE SET
          content = EXCLUDED.content,
          "editedAt" = EXCLUDED."editedAt",
          "updatedAt" = EXCLUDED."updatedAt"
      `, [comment.id, comment.content, comment.postId, comment.userId, toISODate(comment.editedAt), comment.isDeleted, toISODate(comment.createdAt), toISODate(comment.updatedAt)]);
    }
    console.log('✅ Blog Comments migrated\n');

    // Migrate Blog Likes
    console.log('📊 Migrating Blog Likes...');
    const blogLikes = sqliteDb.prepare('SELECT * FROM BlogLike').all();
    console.log(`Found ${blogLikes.length} blog likes`);
    
    for (const like of blogLikes) {
      await pgClient.query(`
        INSERT INTO "BlogLike" (id, "postId", "userId", "createdAt")
        VALUES ($1, $2, $3, $4)
        ON CONFLICT (id) DO NOTHING
      `, [like.id, like.postId, like.userId, toISODate(like.createdAt)]);
    }
    console.log('✅ Blog Likes migrated\n');

    // Migrate Calendar Events
    console.log('📊 Migrating Calendar Events...');
    const calendarEvents = sqliteDb.prepare('SELECT * FROM CalendarEvent').all();
    console.log(`Found ${calendarEvents.length} calendar events`);
    
    for (const event of calendarEvents) {
      await pgClient.query(`
        INSERT INTO "CalendarEvent" (id, title, description, type, date, "endDate", color, "createdAt", "updatedAt")
        VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9)
        ON CONFLICT (id) DO UPDATE SET
          title = EXCLUDED.title,
          description = EXCLUDED.description,
          "updatedAt" = EXCLUDED."updatedAt"
      `, [event.id, event.title, event.description, event.type, toISODate(event.date), toISODate(event.endDate), event.color, toISODate(event.createdAt), toISODate(event.updatedAt)]);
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
    sqliteDb.close();
    await pgClient.end();
  }
}

migrate()
  .then(() => {
    console.log('\n✨ All done! Your data is now in PostgreSQL.');
    process.exit(0);
  })
  .catch((error) => {
    console.error('\n💥 Fatal error:', error);
    process.exit(1);
  });
