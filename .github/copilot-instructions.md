# Infinite Computer Solutions - Nepal Employee Engagement Platform

## Project Overview
Full-stack Next.js application for employee engagement at Infinite Computer Solutions Nepal office, managed by Nepal Employee Committee (NEC).

## Company Information
- **Company**: Infinite Computer Solutions
- **Global Presence**: Operations across USA, Canada, Europe, India, Southeast Asia, Middle East
- **Industry Focus**: Healthcare, Banking & Financial Services, Insurance, Telecom, Life Sciences, Technology
- **Core Services**: AI Solutions, Digital Engineering, Cloud & Infrastructure, Data & Analytics, Cybersecurity
- **Nepal Office**: Hattisar Sadak 429, Ward No. 1, Kathmandu, Nepal - 44600
- **Website**: https://www.infinite.com
- **Tagline**: "DIGITALLY ENGINEERING TOMORROW, TODAY"

## Design System
- **Primary Color**: Professional Blue (#2563eb, #1d4ed8, #1e40af)
- **Secondary Color**: Sky Blue (#0ea5e9, #0284c7)
- **Theme**: Modern corporate tech aesthetic
- **Typography**: Inter font family
- **Style**: Clean, professional, technology-focused

## Tech Stack
- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Database**: SQLite with Prisma ORM
- **Styling**: Tailwind CSS
- **Authentication**: JWT tokens
- **Icons**: Lucide React

## Project Structure
```
├── app/
│   ├── (auth)/           # Authentication pages
│   ├── (dashboard)/      # Admin dashboard
│   ├── api/              # API routes
│   ├── blog/             # Blog pages
│   ├── calendar/         # NEC Calendar
│   ├── events/           # Events pages
│   ├── hiking/           # Hiking events
│   ├── sports/           # Sports events
│   └── layout.tsx        # Root layout
├── components/           # Reusable components
├── lib/                  # Utilities and helpers
├── prisma/               # Database schema
└── public/               # Static assets
```

## Key Features
1. **User Roles**: Admin (NEC) and Employee roles
2. **Authentication**: JWT-based login/signup
3. **Event Management**: Hiking, Sports, Company events
4. **NEC Calendar**: Color-coded event calendar
5. **Blog**: Company news and articles
6. **Admin Dashboard**: Full control panel

## Development Commands
- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npx prisma studio` - Open database GUI
- `npx prisma db push` - Push schema changes
