# Infinite Computer Solutions - Nepal Employee Engagement Platform

A full-stack Next.js application for employee engagement at Infinite Computer Solutions Nepal office, managed by the Nepal Employee Committee (NEC).

![Next.js](https://img.shields.io/badge/Next.js-14-black)
![TypeScript](https://img.shields.io/badge/TypeScript-5.3-blue)
![Prisma](https://img.shields.io/badge/Prisma-5.10-green)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.4-cyan)

## About Infinite Computer Solutions

Infinite Computer Solutions is a global leader in digital engineering and enterprise solutions, partnering with clients across Healthcare, Financial Services, Insurance, Telecommunications, and other industries to build future-ready enterprises. Our Nepal office in Kathmandu is home to talented professionals dedicated to innovation, collaboration, and excellence.

**Nepal Office**: Hattisar Sadak 429, Ward No. 1, Kathmandu, Nepal - 44600

## Features

### 🏔️ Hiking Events
- Employees can propose hiking events as coordinators
- Admin approval workflow for hiking requests
- Employees can apply to join approved hikes
- Difficulty levels, distance, and elevation tracking

### 🏆 Sports Activities
- Football, cricket, badminton, and more
- Tournament organization and participation
- Team building through sports

### 🎉 Company Events
- Celebrations, workshops, and team-building activities
- Company-wide event management
- Employee participation tracking

### 📅 NEC Calendar
- Color-coded event calendar
- Filter by event type
- Monthly view with event details

### 📝 Blog Section
- Company news and announcements
- Event recaps and success stories
- Admin-managed content

### 👨‍💼 Admin Dashboard
- Event approval and management
- User management and role assignment
- Statistics and engagement metrics

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Database**: SQLite with Prisma ORM
- **Styling**: Tailwind CSS
- **Authentication**: JWT tokens (HTTP-only cookies)
- **Icons**: Lucide React

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd Hiking_Management_System
```

2. Install dependencies:
```bash
npm install
```

3. Set up environment variables:
```bash
cp .env.example .env
```

4. Initialize the database:
```bash
npx prisma generate
npx prisma db push
```

5. Seed the database with sample data:
```bash
node prisma/seed.js
```

6. Start the development server:
```bash
npm run dev
```

7. Open [http://localhost:3000](http://localhost:3000) in your browser.

### Default Login Credentials

After seeding the database:

- **Admin Account**
  - Email: `admin@infinitenepal.com`
  - Password: `admin123`

- **Employee Account**
  - Email: `employee@infinitenepal.com`
  - Password: `employee123`

## Project Structure

```
├── app/
│   ├── (auth)/              # Authentication pages (login, signup)
│   ├── (dashboard)/         # Admin dashboard pages
│   ├── api/                 # API routes
│   │   ├── auth/            # Auth endpoints
│   │   ├── events/          # Event CRUD
│   │   ├── blog/            # Blog CRUD
│   │   ├── calendar/        # Calendar events
│   │   └── users/           # User management
│   ├── blog/                # Blog pages
│   ├── calendar/            # NEC Calendar
│   ├── events/              # Company events
│   ├── hiking/              # Hiking events
│   ├── sports/              # Sports events
│   └── page.tsx             # Landing page
├── components/              # Reusable components
│   ├── ui/                  # UI components (Button, Card, etc.)
│   ├── Navbar.tsx           # Navigation component
│   └── Footer.tsx           # Footer component
├── lib/                     # Utilities
│   ├── prisma.ts            # Prisma client
│   ├── auth.ts              # Auth utilities
│   └── utils.ts             # Helper functions
├── prisma/
│   ├── schema.prisma        # Database schema
│   └── seed.js              # Database seed script
└── public/                  # Static assets
```

## API Endpoints

### Authentication
- `POST /api/auth/signup` - Register new user
- `POST /api/auth/login` - Login user
- `POST /api/auth/logout` - Logout user
- `GET /api/auth/me` - Get current user

### Events
- `GET /api/events` - List all events
- `POST /api/events` - Create event (authenticated)
- `GET /api/events/[id]` - Get event details
- `PATCH /api/events/[id]` - Update event (admin/coordinator)
- `DELETE /api/events/[id]` - Delete event (admin/coordinator)
- `POST /api/events/[id]/apply` - Apply to event (authenticated)

### Blog
- `GET /api/blog` - List blog posts
- `POST /api/blog` - Create blog post (admin)

### Calendar
- `GET /api/calendar` - Get calendar events
- `POST /api/calendar` - Create calendar event (admin)

### Users
- `GET /api/users` - List all users (admin)
- `PATCH /api/users/[id]` - Update user role (admin)

## Development Commands

```bash
# Start development server
npm run dev

# Build for production
npm run build

# Start production server
npm start

# Run linting
npm run lint

# Open Prisma Studio (database GUI)
npx prisma studio

# Push schema changes to database
npx prisma db push

# Generate Prisma client
npx prisma generate
```

## Contributing

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Open a Pull Request

## License

This project is proprietary and confidential to Infinite Nepal.

---

Built with ❤️ by the Nepal Employee Committee (NEC)
