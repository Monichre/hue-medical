# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

Hue Medical is a Next.js 15 healthcare application that provides mental health and addiction management services. The application features an AI-powered medical assistant built with Vercel AI SDK v5, integrated with Mem0 for persistent patient memory, and includes comprehensive appointment scheduling capabilities.

## Development Commands

```bash
# Development server (uses Turbopack for faster compilation)
npm run dev

# Production build
npm run build

# Production server
npm start

# Linting
npm run lint
```

## Architecture Overview

### Core Framework Stack
- **Next.js 15** with App Router and TypeScript
- **React 19** with modern concurrent features
- **Tailwind CSS 4** for styling with custom design system
- **Vercel AI SDK v5** for AI integration
- **Mem0** for persistent AI memory
- **Framer Motion** for animations

### AI System Architecture

The application uses a sophisticated AI system centered around healthcare assistance:

**AI Agent (`src/ai/agents/hue-ai.ts`)**:
- `HueMedicalAI` class provides intelligent appointment scheduling and patient management
- Integrates with Mem0 for persistent patient memory across sessions
- Uses intent detection to route requests appropriately
- Supports tool calling for medical operations

**Medical Tools (`src/lib/medical-tools.ts`)**:
- `savePatientInfo()` - Securely store patient information in Mem0
- `retrievePatientInfo()` - Search and retrieve relevant patient data
- `scheduleAppointment()` - Book appointments with automatic specialty detection

**Memory System (`src/lib/mem0.ts`)**:
- `HealthcareMemoryService` class manages patient data persistence
- Supports patient info, appointment history, and preferences storage
- Includes privacy compliance features (data deletion)

### API Architecture

**Chat API (`src/app/api/chat/route.ts`)**: 
- Handles general chat interactions with the AI assistant
- Uses Vercel AI SDK's streamText for real-time responses

**Assistant API (`src/app/api/assistant/route.ts`)**:
- Dedicated endpoint for healthcare-specific AI interactions
- Integrates with medical tools for appointment booking and patient management

### Component Architecture

**Landing Page Components**: Modular React components for marketing site
- `Hero`, `About`, `Services`, `ExpertQA`, `MythFact`, `StoryCarousel`, `BookingForm`
- All components use Tailwind for styling with custom sage color palette

**Interactive Components**:
- `Chatbot` - AI chat interface
- `Calendar` - Appointment scheduling interface
- `Booking` - Appointment booking workflow
- `InteractiveGradient` - Dynamic background effects

### Font System

The application loads multiple Google Fonts for flexible typography:
- Primary fonts: Space Mono, Geist Sans/Mono, League Gothic, Oswald
- Secondary fonts: Nunito Sans, Roboto variants, Inter, Poppins, Lora
- All fonts are configured with CSS variables for easy theming

## Key Development Notes

### Environment Variables Required
```bash
MEM0_API_KEY=           # Required for patient memory functionality
ANTHROPIC_API_KEY=      # For Claude integration
OPENAI_API_KEY=         # For OpenAI models
PERPLEXITY_API_KEY=     # For Perplexity integration
```

### Composio Integration
The project includes Composio AI integration with comprehensive documentation in `.cursor/rules/composio-ai.mdc`. Reference this file when working with external tool integrations.

### Medical Data Handling
- All patient data is handled through Mem0's secure memory system
- Medical tools include proper error handling and privacy safeguards
- Appointment scheduling includes automatic specialty detection based on visit reason

### AI Integration Patterns
- Use Vercel AI SDK's `streamText` for real-time chat responses
- Medical tools return structured data for consistent API responses
- Intent detection routes user requests to appropriate handlers
- All AI interactions maintain conversation context through Mem0

### Styling Conventions
- Custom Tailwind configuration with sage color palette
- CSS variables for font families enable easy theming
- Responsive design with mobile-first approach
- Framer Motion for smooth animations and transitions

### Testing & Quality
- TypeScript strict mode enabled for type safety
- ESLint configured with Next.js recommended rules
- Component architecture supports easy unit testing