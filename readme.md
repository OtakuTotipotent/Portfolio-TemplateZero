# Portfolio Website - Afnan Muhammad

## Overview

This is a modern, responsive portfolio website built with a full-stack architecture. The application showcases a developer's work through a clean, animated dark-themed interface using Robin Egg Blue and Black Olive colors. It features project displays, contact functionality, and a comprehensive tech stack presentation with a modern agency aesthetic.

## User Preferences

Preferred communication style: Simple, everyday language.
Color scheme: Robin Egg Blue (#71adb0) and Black Olive (#414833) - dark theme with Black Olive backgrounds and Robin Egg Blue cards/buttons containing Black Olive text.
No dark/light mode toggle - single dark theme experience.

## System Architecture

### Frontend Architecture

- **Framework**: React 18 with TypeScript
- **Styling**: Tailwind CSS with shadcn/ui component library
- **Animations**: Framer Motion for smooth page transitions and scroll-triggered animations
- **State Management**: TanStack Query (React Query) for server state management
- **Form Handling**: React Hook Form with Zod validation
- **Routing**: Wouter (lightweight React router)
- **Theme**: Custom light/dark mode implementation

### Backend Architecture

- **Runtime**: Node.js with Express.js server
- **Language**: TypeScript throughout the stack
- **API Design**: RESTful API with structured error handling
- **Development Setup**: Vite for development with hot module replacement

### Database & ORM

- **Database**: PostgreSQL (configured for Neon Database)
- **ORM**: Drizzle ORM with Drizzle Kit for migrations
- **Schema**: Strongly typed with Zod validation schemas
- **Tables**: Users, Projects, Contact Submissions

## Key Components

### Frontend Components

- **Layout Components**: Navbar with scroll spy, Footer, Theme Provider
- **Section Components**: Hero with typing animation, About, Tech Stack with icons, Projects grid, Contact form
- **UI Components**: Complete shadcn/ui component library (buttons, forms, dialogs, etc.)
- **Utility Components**: Scroll to top, toast notifications, theme toggle

### Backend Services

- **Storage Layer**: Abstract storage interface with in-memory implementation (includes sample data)
- **API Routes**: Projects CRUD, Contact form submission, Featured projects endpoint
- **Middleware**: Request logging, JSON parsing, error handling

### Shared Resources

- **Schema Definitions**: Centralized TypeScript types and Zod validation schemas
- **Type Safety**: End-to-end type safety between frontend and backend

## Data Flow

1. **Client Requests**: React components use TanStack Query for API calls
2. **API Layer**: Express routes handle requests with validation
3. **Storage Layer**: Abstract storage interface allows for easy database swapping
4. **Response Handling**: Structured JSON responses with error handling
5. **UI Updates**: Optimistic updates and cache invalidation via React Query

## External Dependencies

### Core Technologies

- **UI Framework**: React with TypeScript
- **Database**: PostgreSQL via Neon Database
- **Email Service**: EmailJS for contact form submissions (configured but needs API keys)
- **Icons**: Lucide React icons, React Icons for tech stack logos

### Development Tools

- **Build Tool**: Vite for fast development and optimized builds
- **Styling**: Tailwind CSS with PostCSS
- **Code Quality**: TypeScript strict mode, ESLint configuration ready

### Production Dependencies

- **Animation**: Framer Motion for sophisticated animations
- **Forms**: React Hook Form with Hookform Resolvers
- **Validation**: Zod for runtime type validation
- **State Management**: TanStack Query for server state
- **UI Library**: Radix UI primitives via shadcn/ui

## Deployment Strategy

### Build Process

- **Frontend**: Vite builds optimized static assets to `dist/public`
- **Backend**: ESBuild bundles server code to `dist/index.js`
- **Database**: Drizzle Kit handles schema migrations

### Environment Configuration

- **Development**: Uses Vite dev server with Express API proxy
- **Production**: Serves static files from Express with API routes
- **Database**: Requires `DATABASE_URL` environment variable for PostgreSQL connection

### Hosting Requirements

- **Node.js**: Runtime environment for Express server
- **PostgreSQL**: Database (Neon Database recommended)
- **Environment Variables**: Database URL, EmailJS configuration (optional)

### Key Features for Production

- **Static File Serving**: Express serves built React application
- **API Integration**: Backend and frontend unified in single deployment
- **Database Migrations**: Automated via Drizzle Kit
- **Error Handling**: Comprehensive error boundaries and API error responses
