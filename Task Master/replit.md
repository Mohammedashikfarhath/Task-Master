# Overview

This is a regenerated full-screen Progressive Web App (PWA) for task management built with modern full-stack architecture. The application provides an enhanced mobile-first interface optimized for Android and desktop with features like AI-powered categorization, due dates, search functionality, and comprehensive filtering. The frontend is built with React using advanced mobile UX patterns, styled with shadcn/ui components and Tailwind CSS, while the backend uses Express.js with in-memory storage.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
- **Framework**: React with TypeScript and Vite for fast development and building
- **Routing**: Wouter for lightweight client-side routing
- **State Management**: TanStack Query (React Query) for server state management and caching
- **UI Components**: shadcn/ui component library built on Radix UI primitives
- **Styling**: Tailwind CSS with CSS custom properties for theming
- **Forms**: React Hook Form with Zod validation for type-safe form handling

## Backend Architecture
- **Framework**: Express.js with TypeScript
- **Storage**: Currently uses in-memory storage (MemStorage class) with interface design for easy database integration
- **API Design**: RESTful API with CRUD operations for tasks
- **Validation**: Zod schemas for request/response validation
- **Development**: Hot reloading with Vite integration for seamless development experience

## Data Layer
- **ORM**: Drizzle ORM configured for PostgreSQL (ready for database integration)
- **Schema**: Type-safe database schema definitions with Zod integration
- **Migrations**: Drizzle Kit for database migrations and schema management
- **Current Storage**: In-memory Map-based storage implementing the IStorage interface

## Key Features
- **Full-Screen PWA**: Native app-like experience with "Add to Home Screen" support
- **Task Management**: Enhanced CRUD operations with improved mobile interactions
- **AI Categorization**: Smart automatic categorization based on task content
- **Advanced Filtering**: Multi-level filtering with enhanced visual feedback
- **Real-time Search**: Instant search across task titles and descriptions
- **Mobile Optimization**: Dynamic viewport height, safe area support, touch-optimized UI
- **Enhanced UX**: Gradient designs, micro-interactions, improved loading states
- **Offline Support**: Service Worker for caching and offline functionality
- **Quick Stats Dashboard**: Visual task counters in the header
- **Performance**: Optimized rendering with React.memo and useCallback

## Design Patterns
- **Repository Pattern**: IStorage interface allows for easy switching between storage implementations
- **Component Composition**: Reusable UI components following atomic design principles
- **Custom Hooks**: Encapsulated logic for mobile detection and toast notifications
- **Type Safety**: End-to-end TypeScript with shared schemas between client and server

# External Dependencies

- **UI Framework**: Radix UI primitives for accessible, unstyled components
- **Database**: Neon Database (serverless PostgreSQL) configured but not yet implemented
- **Styling**: Tailwind CSS for utility-first styling with custom mobile optimizations
- **Icons**: Lucide React for consistent iconography
- **Date Handling**: date-fns for date formatting and manipulation
- **Development Tools**: Vite for build tooling, tsx for TypeScript execution
- **Validation**: Zod for schema validation and type inference
- **State Management**: TanStack Query for server state and caching
- **PWA**: Service Worker for offline functionality and app-like behavior
- **Mobile**: Safe area CSS support for notched devices and dynamic viewport height

# Recent Changes (January 2025)

## Regeneration Update
- **Full-Screen PWA Implementation**: Complete transformation to Progressive Web App
- **Enhanced Mobile Experience**: Android-optimized with safe area support
- **Improved UI/UX**: Gradient designs, rounded corners, micro-interactions
- **Performance Optimizations**: React.memo, useCallback for better rendering
- **Sample Data**: Pre-populated with demonstration tasks showing AI categorization
- **Visual Enhancements**: Quick stats dashboard, improved task cards, better loading states