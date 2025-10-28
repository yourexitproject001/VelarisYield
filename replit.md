# VelarisX402 - Autonomous Yield Platform

## Overview

VelarisX402 is an autonomous yield optimization platform designed for Solana blockchain, integrating the x402 internet-native payment protocol. The application provides AI-powered DeFi yield strategies with a focus on security, performance, and user experience. Built as a full-stack web application, it features a modern React frontend with a dark, sophisticated design aesthetic and an Express.js backend prepared for database integration.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Technology Stack:**
- **Framework:** React 18 with TypeScript, using Vite as the build tool
- **Routing:** Wouter for lightweight client-side routing
- **State Management:** TanStack Query (React Query) for server state management
- **UI Framework:** Radix UI primitives with shadcn/ui components
- **Styling:** Tailwind CSS with custom design system
- **Animations:** Framer Motion for interactive animations and transitions

**Design System:**
- Dark-mode-first approach with sophisticated, modern aesthetics
- Primary color: `#191F99` (Deep blue for trust and technology)
- Custom color palette defined in CSS variables supporting both light and dark themes
- Typography: Roboto font family
- Component library built on Radix UI primitives for accessibility
- Responsive design with mobile-first approach

**Key Architectural Decisions:**
- Single-page application (SPA) structure with component-based architecture
- Modular component design with separation of UI components from business logic
- Design guidelines documented separately for consistent visual language
- Path aliases configured (`@/`, `@shared/`, `@assets/`) for clean imports

### Backend Architecture

**Technology Stack:**
- **Runtime:** Node.js with TypeScript
- **Framework:** Express.js for HTTP server
- **Database ORM:** Drizzle ORM configured for PostgreSQL
- **Session Management:** Prepared with connect-pg-simple for PostgreSQL-backed sessions
- **Build Tool:** esbuild for production builds

**Server Structure:**
- Modular route registration system (`server/routes.ts`)
- Abstract storage interface pattern (`server/storage.ts`) with in-memory implementation
- Currently implements MemStorage class for development, ready to swap with database storage
- Middleware for request logging and error handling
- Development/production environment separation

**API Design:**
- RESTful API pattern with `/api` prefix for all endpoints
- Credential-based authentication flow prepared (session cookies)
- JSON request/response format
- Type-safe request handlers with TypeScript

### Database Architecture

**Schema Design (Drizzle ORM):**
- PostgreSQL as the primary database (configured via Neon serverless driver)
- User table with UUID primary keys, username/password authentication
- Zod schemas for validation derived from Drizzle schema
- Migration-based schema evolution with `drizzle-kit`

**Data Access Pattern:**
- Storage interface abstraction allows swapping implementations
- Currently uses in-memory storage for development
- Prepared for PostgreSQL integration via Neon serverless

**Key Decisions:**
- Non-custodial approach aligns with crypto wallet-based authentication (to be implemented)
- Schema includes basic user management as foundation
- Environment-based database configuration

### Development Workflow

**Build & Development:**
- Development: Vite dev server with HMR, proxied through Express
- Production: Static asset serving with pre-built React application
- TypeScript compilation checking separate from build process
- Database schema updates via `db:push` script

**Environment Configuration:**
- Environment-specific behavior (development vs production)
- Database URL configuration via environment variables
- Vite plugins conditionally loaded in development (Replit-specific tooling)

## External Dependencies

### Core Infrastructure
- **Neon Database:** PostgreSQL serverless database provider
- **Drizzle ORM:** Type-safe database ORM with PostgreSQL dialect

### Frontend Libraries
- **Radix UI:** Comprehensive suite of accessible UI primitives (accordion, dialog, dropdown, popover, select, tabs, toast, tooltip, and more)
- **Framer Motion:** Animation library for interactive UI elements
- **Embla Carousel:** Carousel component for content slides
- **TanStack Query:** Server state management and data fetching
- **Wouter:** Lightweight routing library
- **date-fns:** Date manipulation library

### UI & Styling
- **Tailwind CSS:** Utility-first CSS framework
- **shadcn/ui:** Pre-built component library using Radix UI
- **class-variance-authority:** Variant-based component styling
- **tailwind-merge & clsx:** Class name utilities

### Development Tools
- **Vite:** Build tool and dev server
- **esbuild:** JavaScript bundler for production builds
- **TypeScript:** Type safety across the stack
- **Replit Plugins:** Development tooling for Replit environment (cartographer, dev banner, runtime error modal)

### Form & Validation
- **React Hook Form:** Form state management
- **Zod:** Schema validation
- **@hookform/resolvers:** Integration between React Hook Form and Zod

### Future Integration Points
- Web3 wallet connection (for Solana)
- x402 internet-native payment protocol integration
- DeFi protocol integrations on Solana
- AI/ML services for yield optimization
- Real-time data feeds for crypto markets

## Platform Concept

VelarisX402 leverages the x402 internet-native payment protocol to provide seamless, autonomous yield optimization on the Solana blockchain. The platform combines AI-driven strategies with the speed and low costs of Solana to maximize user returns in the DeFi ecosystem.

### Key Features
- **Autonomous Yield Optimization:** AI-powered strategies that work 24/7
- **x402 Protocol Integration:** Internet-native payment protocol for seamless transactions
- **Solana-Native:** Built for Solana's high-speed, low-cost infrastructure
- **Non-Custodial:** Users maintain full control of their assets
- **Security-First:** Audited smart contracts and transparent operations
