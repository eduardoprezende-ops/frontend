# ConectaTech Summit

## Overview

ConectaTech Summit is a full-stack event management platform that enables users to discover, browse, and register for technology events such as conferences, workshops, and networking sessions. The application provides a public event listing page, user authentication, and a personalized dashboard for managing event registrations.

**Key Features:**
- Public event browsing with search and filtering capabilities
- User authentication (registration and login) with JWT tokens
- Event registration and management
- Personalized user dashboard showing registered events
- Responsive design with dark/light theme support
- Material Design-inspired UI using shadcn/ui components

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Technology Stack:**
- **React 18** with TypeScript for type safety
- **Vite** as the build tool and development server
- **Wouter** for client-side routing (lightweight alternative to React Router)
- **TanStack Query (React Query)** for server state management and data fetching
- **React Hook Form** with Zod validation for form handling
- **Tailwind CSS** for styling with custom design tokens
- **shadcn/ui** component library (Radix UI primitives)

**Design System:**
- Material Design principles adapted for event platforms
- Custom theme system supporting light/dark modes
- Typography: Inter (primary), Poppins (headings)
- Consistent spacing using Tailwind's spacing scale (2, 4, 6, 8, 12, 16)
- Component-based architecture with reusable UI primitives

**State Management:**
- Authentication state managed via React Context (`AuthContext`)
- Server state cached and synchronized with TanStack Query
- Theme state persisted to localStorage
- Form state handled by React Hook Form

**Routing Structure:**
- `/` - Home page (event listing, protected)
- `/login` - Login page (public)
- `/register` - Registration page (public)
- `/dashboard` - User dashboard showing registered events (protected)
- Protected routes redirect unauthenticated users to login

### Backend Architecture

**Technology Stack:**
- **Express.js** as the web server framework
- **TypeScript** for type-safe server code
- **Drizzle ORM** for database operations
- **Neon Serverless PostgreSQL** as the database
- **JWT (jsonwebtoken)** for authentication tokens
- **bcryptjs** for password hashing
- **cookie-parser** for handling HTTP cookies

**API Design:**
RESTful API with the following endpoints:

**Authentication:**
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login (sets HTTP-only cookie)
- `GET /api/auth/me` - Get current user info
- `POST /api/auth/logout` - User logout (clears cookie)

**Events:**
- `GET /api/events` - List all events (includes registration status for authenticated users)
- `GET /api/events/:id` - Get single event details
- `POST /api/events` - Create event (admin functionality)
- `PUT /api/events/:id` - Update event (admin functionality)
- `DELETE /api/events/:id` - Delete event (admin functionality)

**Registrations:**
- `POST /api/registrations` - Register for an event
- `GET /api/registrations/my` - Get user's registered events
- `DELETE /api/registrations/:eventId` - Cancel event registration

**Authentication Strategy:**
- JWT tokens stored in HTTP-only cookies for security
- 7-day token expiration
- Middleware (`requireAuth`) protects authenticated routes
- Passwords hashed using bcrypt with salt rounds of 10

**Database Schema:**

Three main tables:
1. **users** - User accounts (id, username, password)
2. **events** - Event listings (id, title, description, date, location, category, image, availableSpots)
3. **registrations** - Event registrations linking users to events (id, userId, eventId, registeredAt)

Uses PostgreSQL UUID primary keys with cascade deletion for referential integrity.

### Data Storage

**Database:** PostgreSQL via Neon Serverless
- Serverless PostgreSQL optimized for edge deployments
- WebSocket-based connection pooling for Node.js
- Drizzle ORM provides type-safe query builder
- Schema migrations managed via `drizzle-kit`

**Storage Layer:**
- `DbStorage` class implements `IStorage` interface for data operations
- Abstraction allows for potential future storage backends
- Database seeding functionality for initial event data

**Data Persistence:**
- User sessions via JWT tokens (7-day expiration)
- Theme preferences in browser localStorage
- All application data in PostgreSQL

### External Dependencies

**Third-Party Services:**
- **Neon Database** - Serverless PostgreSQL hosting
- **Google Fonts** - Typography (Inter, Poppins, DM Sans, Fira Code, Geist Mono)

**Key NPM Packages:**
- **@neondatabase/serverless** - Neon database client with WebSocket support
- **drizzle-orm** - TypeScript ORM for PostgreSQL
- **@radix-ui/** - Unstyled, accessible UI component primitives (20+ components)
- **@tanstack/react-query** - Server state management
- **wouter** - Lightweight routing
- **react-hook-form** - Form state management
- **zod** - Schema validation
- **bcryptjs** - Password hashing
- **jsonwebtoken** - JWT authentication
- **date-fns** - Date formatting and manipulation
- **tailwindcss** - Utility-first CSS framework
- **class-variance-authority** - Component variant utilities

**Development Tools:**
- **Vite** with React plugin
- **TypeScript** compiler
- **esbuild** for production builds
- **tsx** for running TypeScript in development
- Replit-specific plugins for development environment integration