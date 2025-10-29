# Employee Payment Management System

## Overview

This is a professional employee payment management system built with a modern full-stack architecture. The application provides comprehensive tools for managing employee records, tracking payments, and generating financial reports. It's designed as a utility-focused business application with an emphasis on clarity, efficiency, and trustworthiness in handling financial data.

The system features a dark-themed interface inspired by modern productivity tools like Linear and Notion, with a focus on information hierarchy and minimal cognitive load for routine tasks. It serves as a complete solution for payroll management, employee administration, and payment tracking.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework**: React with TypeScript using Vite as the build tool

The frontend follows a component-based architecture with clear separation of concerns:

- **UI Components**: Built on shadcn/ui design system with Radix UI primitives, providing a consistent and accessible component library
- **Styling**: Tailwind CSS with a custom design system featuring dark theme support, using CSS variables for theming flexibility
- **Typography**: Inter font for UI elements and JetBrains Mono for numerical/financial data to improve readability
- **State Management**: TanStack React Query for server state management, providing caching, background updates, and optimistic UI patterns
- **Routing**: Wouter for lightweight client-side routing
- **Form Handling**: React Hook Form with Zod validation for type-safe form management

**Design System Approach**: The application uses the "new-york" style variant of shadcn/ui with a neutral color palette, customized for dark mode with carefully crafted elevation states and hover effects. The design emphasizes clarity over decoration, with every element serving a functional purpose.

### Backend Architecture

**Runtime**: Node.js with Express.js server

The backend follows a layered architecture pattern:

- **API Layer**: RESTful endpoints organized by resource (employees, payments, dashboard, reports)
- **Storage Layer**: Abstracted data access through an `IStorage` interface, enabling flexibility in data source implementation
- **Database Layer**: Direct database operations using Drizzle ORM with prepared statements

**Key Architectural Decisions**:

- **Storage Abstraction**: The `IStorage` interface decouples business logic from data access, making the application testable and allowing for potential future migration to different storage backends
- **Validation**: Zod schemas defined in shared directory ensure consistent validation between client and server
- **Error Handling**: Centralized error handling with appropriate HTTP status codes and descriptive error messages

### Database Architecture

**ORM**: Drizzle ORM with PostgreSQL dialect (configured for Neon Database serverless)

**Schema Design**:

- **employees table**: Stores comprehensive employee information including personal details, position, salary, banking information, and status
- **payments table**: Tracks all payment transactions with foreign key relationship to employees, supporting multiple payment types and statuses
- **Relations**: One-to-many relationship between employees and payments, with cascade deletion

**Design Rationale**: The schema is normalized to reduce redundancy while maintaining query performance. The use of numeric types for financial data ensures precision. Status fields use VARCHAR for flexibility in defining business states.

### Application Structure

**Monorepo Structure**:
- `/client`: React frontend application
- `/server`: Express backend application  
- `/shared`: Shared TypeScript types and schemas used by both frontend and backend
- `/migrations`: Database migration files (Drizzle Kit)

This structure promotes code reuse and type safety across the full stack while maintaining clear boundaries between frontend and backend concerns.

### Key Features

1. **Dashboard**: Real-time statistics showing employee counts, payment status, and financial summaries
2. **Employee Management**: Full CRUD operations for employee records with comprehensive data capture
3. **Payment Tracking**: Record and manage payments with support for multiple payment types and methods
4. **Reports**: Period-based reporting with filtering by year and month
5. **Theme Support**: Dark/light mode toggle with system preference detection

## External Dependencies

### Database & ORM
- **Neon Database**: Serverless PostgreSQL database (via `@neondatabase/serverless`)
- **Drizzle ORM**: Type-safe SQL query builder and schema management
- **drizzle-zod**: Integration between Drizzle schemas and Zod validation

### UI Component Libraries
- **Radix UI**: Comprehensive set of unstyled, accessible UI primitives (accordion, dialog, dropdown, etc.)
- **shadcn/ui**: Pre-styled component system built on Radix UI
- **Tailwind CSS**: Utility-first CSS framework with custom configuration
- **class-variance-authority**: Utility for managing component variants
- **cmdk**: Command menu component for keyboard-driven navigation
- **Embla Carousel**: Carousel/slider component
- **Lucide React**: Icon library

### Data Management
- **TanStack React Query**: Server state management with caching and synchronization
- **React Hook Form**: Form state management and validation
- **Zod**: Schema validation library for runtime type checking
- **date-fns**: Date manipulation and formatting

### Development Tools
- **Vite**: Build tool and development server
- **TypeScript**: Type safety across the stack
- **PostCSS**: CSS processing with Autoprefixer
- **ESBuild**: JavaScript bundler for production builds

### Backend Infrastructure
- **Express**: Web application framework
- **connect-pg-simple**: PostgreSQL session store (for potential future session management)
- **ws**: WebSocket library for Neon Database connection

### Design Resources
- **Google Fonts**: Inter and JetBrains Mono font families
- **Custom Design Guidelines**: Documented in `design_guidelines.md` following Carbon Design System principles

The application leverages these dependencies to create a production-ready system with robust type safety, accessibility, and user experience features while maintaining a clean separation between presentation, business logic, and data layers.