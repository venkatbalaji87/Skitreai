# Overview

InterviewAI is a full-stack web application that provides AI-powered analysis and feedback for interview recordings. Users can upload audio files of interviews and receive detailed analysis tailored to their role (interviewee or recruiter). The application uses OpenAI's services for transcription and analysis, providing actionable insights for improving interview performance.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
The client-side is built with React and TypeScript, utilizing modern React patterns:
- **UI Framework**: React with TypeScript and Vite for development
- **Styling**: TailwindCSS with shadcn/ui component library for consistent design
- **Routing**: Wouter for lightweight client-side routing
- **State Management**: TanStack Query for server state management and caching
- **Form Handling**: React Hook Form with Zod validation for type-safe forms
- **File Uploads**: Native HTML5 file input with drag-and-drop support

## Backend Architecture
The server follows a REST API pattern built with Express.js:
- **Runtime**: Node.js with TypeScript using ESM modules
- **Framework**: Express.js for HTTP server and routing
- **File Handling**: Multer middleware for multipart file uploads with size limits (500MB)
- **Development**: Hot reload with Vite integration for seamless development experience
- **Storage**: In-memory storage implementation with interface for future database integration

## Data Storage
The application uses a flexible storage architecture:
- **Current Implementation**: In-memory storage for development and testing
- **Database Schema**: Drizzle ORM with PostgreSQL schema definitions ready for production
- **File Storage**: Local filesystem storage for uploaded audio files
- **Session Management**: Connect-pg-simple for PostgreSQL session storage (configured but not actively used)

## Authentication and Authorization
Currently implements a basic role-based system:
- **Role Selection**: Users choose between 'interviewee' or 'recruiter' roles
- **No Authentication**: Application runs without user authentication for simplicity
- **Future Ready**: Session management infrastructure in place for adding authentication

## External Dependencies

### AI Services
- **OpenAI API**: Primary service for audio transcription and interview analysis
- **Models**: Uses GPT-4o for text generation and analysis
- **Audio Processing**: Whisper API for speech-to-text transcription

### Database
- **Neon Database**: Serverless PostgreSQL hosting service
- **Drizzle ORM**: Type-safe database queries and migrations
- **Connection**: Configured for PostgreSQL with connection pooling

### File Processing
- **Supported Formats**: WebM and M4A audio files
- **Size Limits**: 500MB maximum file size
- **Storage**: Local filesystem with configurable upload directory

### UI Libraries
- **Radix UI**: Accessible component primitives for complex UI elements
- **Lucide React**: Icon library for consistent iconography
- **TailwindCSS**: Utility-first CSS framework for styling
- **shadcn/ui**: Pre-built component library built on Radix UI and TailwindCSS

### Development Tools
- **Vite**: Build tool and development server
- **TypeScript**: Type safety across frontend and backend
- **ESBuild**: Fast JavaScript bundler for production builds
- **PostCSS**: CSS processing with Autoprefixer