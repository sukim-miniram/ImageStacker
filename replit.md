# Photo Gallery Web Application

## Overview

This is a full-stack photo gallery web application built with React and Express. The app displays professional photography in a scroll-based gallery interface with smooth animations and responsive design. It features a modern UI built with shadcn/ui components and includes categorized photo collections (landscape, portrait, nature scenes). The application uses a PostgreSQL database with Drizzle ORM for data management and includes proper error handling and loading states.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript for type safety and modern development
- **Routing**: Wouter for lightweight client-side routing
- **State Management**: TanStack Query (React Query) for server state management and caching
- **Styling**: Tailwind CSS with CSS variables for theming and shadcn/ui component library
- **Build Tool**: Vite for fast development and optimized production builds
- **Component Structure**: Modular design with reusable UI components and custom hooks

### Backend Architecture
- **Runtime**: Node.js with Express.js framework
- **Language**: TypeScript with ES modules for modern JavaScript features
- **API Design**: RESTful endpoints with proper error handling and logging middleware
- **Database Integration**: Drizzle ORM for type-safe database operations
- **Development Tools**: Hot reload with Vite integration for seamless development experience

### Data Storage
- **Database**: PostgreSQL with Drizzle ORM for schema management and migrations
- **Schema Design**: Separate tables for users and photos with proper relationships
- **Data Validation**: Zod schemas for runtime type checking and validation
- **Migration System**: Drizzle Kit for database schema migrations and updates

### Gallery Features
- **Scroll-based Navigation**: Custom scroll gallery hook for smooth image transitions
- **Image Optimization**: Progressive loading with error handling and fallback states
- **Responsive Design**: Mobile-first approach with adaptive layouts
- **Performance**: Image preloading and optimized rendering for smooth user experience

### Development Setup
- **Monorepo Structure**: Shared schemas and types between client and server
- **Type Safety**: Comprehensive TypeScript configuration with strict mode
- **Development Server**: Integrated Vite dev server with Express for full-stack development
- **Error Handling**: Runtime error overlay and comprehensive error boundaries

## External Dependencies

### Database & ORM
- **Neon Database**: Serverless PostgreSQL database hosting
- **Drizzle ORM**: Type-safe database toolkit with schema management
- **Drizzle Kit**: Database migration and introspection tools

### Frontend Libraries
- **React Ecosystem**: React 18, React DOM, React Hook Form with resolvers
- **UI Framework**: Radix UI primitives with shadcn/ui component library
- **State Management**: TanStack React Query for server state and caching
- **Styling**: Tailwind CSS with PostCSS and Autoprefixer
- **Utilities**: Class Variance Authority for component variants, clsx for conditional classes

### Backend Dependencies
- **Express.js**: Web framework with middleware for routing and request handling
- **Session Management**: Express session with PostgreSQL store (connect-pg-simple)
- **Development Tools**: TSX for TypeScript execution, ESBuild for production builds

### Development Tools
- **Build System**: Vite with React plugin and runtime error modal
- **Code Quality**: TypeScript with strict configuration and ESLint integration
- **Package Management**: npm with lockfile for dependency consistency
- **Replit Integration**: Cartographer plugin and development banner for Replit environment