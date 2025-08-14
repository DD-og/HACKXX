# HackX National Hackathon Platform

## Overview

HackX is a modern, full-stack web application for a national-level hackathon titled "Industry Problem Solvers" focused on bridging the gap between academic innovation and industry needs. The platform serves as the primary registration and information hub for a three-stage competition held at Nirma University, Ahmedabad, culminating in the AISYWLC Conference. The application features a futuristic tech aesthetic with dynamic animations, real-time registration tracking, comprehensive event information management, and includes the official HackX cyberpunk-style logo with electric cyan and neon green design elements.

### Recent Changes (August 2025)
- Successfully migrated from Replit Agent to standard Replit environment
- Integrated official HackX logo throughout the application
- Updated hackathon process to reflect final three-stage structure:
  - Stage 1: Problem Identification (Institute Level) - Aug 15-Sep 15, 2025
  - Stage 2: Solution Design & Screening (State Level) - Sep 30-Oct 25, 2025  
  - Stage 3: Proof-of-Concept & Demonstration (AISYWLC Conference)
- Enhanced industry partnership details with specific domain focus areas
- Added entrepreneurial development and incubation support information

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript using Vite as the build tool
- **UI Library**: Radix UI primitives with shadcn/ui components for consistent, accessible design
- **Styling**: Tailwind CSS with custom CSS variables for a cyberpunk/tech aesthetic
- **Color Scheme**: Deep blue backgrounds (#0D1B2A), electric cyan (#00F5FF), and neon green (#39FF14) accents
- **Routing**: Wouter for client-side routing with a single-page application structure
- **State Management**: TanStack Query (React Query) for server state management
- **Form Handling**: React Hook Form with Zod validation for type-safe form processing
- **Animations**: Custom CSS animations and interactive particle backgrounds for enhanced UX

### Backend Architecture
- **Runtime**: Node.js with Express.js framework
- **Language**: TypeScript with ES modules
- **API Design**: RESTful endpoints with JSON responses
- **Validation**: Zod schemas for request/response validation
- **Error Handling**: Centralized error handling middleware with structured error responses
- **Development**: Hot reload with Vite middleware integration

### Data Storage Solutions
- **Database**: PostgreSQL with Drizzle ORM for type-safe database operations
- **Connection**: Neon Database serverless PostgreSQL instance
- **Schema Management**: Drizzle Kit for migrations and schema synchronization
- **Storage Interface**: Abstracted storage layer supporting both in-memory (development) and PostgreSQL (production)

### Authentication and Authorization
- **Current State**: Basic structure in place with user schema defined
- **Implementation**: Username/password authentication with session management
- **Session Storage**: PostgreSQL-based session storage using connect-pg-simple

### API Structure
The application exposes several key endpoints:
- **Registration Management**: `/api/registrations` for participant registration and count tracking
- **Contact System**: `/api/contact` for handling user inquiries
- **Newsletter**: `/api/newsletter/subscribe` for email subscriptions
- **Validation**: All endpoints use Zod schemas for input validation and error handling

### Component Architecture
- **Page Structure**: Single home page with multiple sections (Hero, About, Stages, Registration, etc.)
- **Reusable Components**: Modular UI components following shadcn/ui patterns
- **Form Components**: Specialized forms for registration, contact, and newsletter subscription
- **Interactive Elements**: Animated backgrounds, countdown timers, and particle effects

## External Dependencies

### Database Services
- **Neon Database**: Serverless PostgreSQL hosting with connection pooling
- **Drizzle ORM**: Type-safe database operations and schema management
- **connect-pg-simple**: PostgreSQL session store for Express sessions

### Frontend Libraries
- **Radix UI**: Comprehensive set of accessible, unstyled UI primitives
- **TanStack Query**: Server state management with caching and synchronization
- **React Hook Form**: Performance-optimized form handling with validation
- **Zod**: Schema validation for both client and server-side data validation
- **date-fns**: Date manipulation and formatting utilities
- **Tailwind CSS**: Utility-first CSS framework with custom design tokens

### Development Tools
- **Vite**: Fast build tool with hot module replacement
- **TypeScript**: Type safety across the entire application
- **ESBuild**: Fast bundling for production builds
- **Replit Integration**: Development environment optimization with runtime error overlays

### UI Enhancement Libraries
- **Embla Carousel**: Touch-friendly carousel components
- **Class Variance Authority**: Type-safe variant management for components
- **Lucide React**: Modern icon library
- **React Icons**: Additional icon sets for social media and branding

The application architecture prioritizes type safety, performance, and maintainability while delivering a visually striking user experience suitable for a high-profile national hackathon event.