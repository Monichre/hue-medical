# Hue Medical - Comprehensive Project Documentation Index

## 📋 Table of Contents

1. [Project Overview](#project-overview)
2. [Tech Stack & Dependencies](#tech-stack--dependencies)
3. [Directory Structure](#directory-structure)
4. [Architecture Overview](#architecture-overview)
5. [API Documentation](#api-documentation)
6. [Component Catalog](#component-catalog)
7. [AI System Architecture](#ai-system-architecture)
8. [Memory System (Mem0)](#memory-system-mem0)
9. [Development Workflow](#development-workflow)
10. [Configuration](#configuration)
11. [Environment Setup](#environment-setup)
12. [Styling System](#styling-system)
13. [Font System](#font-system)
14. [Key Features](#key-features)
15. [Development Guidelines](#development-guidelines)

---

## 📖 Project Overview

**Hue Medical** is a Next.js 15 healthcare application specializing in mental health and addiction management services. The application features an AI-powered medical assistant built with Vercel AI SDK v5, integrated with Mem0 for persistent patient memory, and includes comprehensive appointment scheduling capabilities.

### Mission Statement
"Mental Health and Addiction Management. There will be help along the way."

### Core Purpose
- Provide accessible mental health and addiction recovery services
- Enable AI-assisted appointment scheduling and patient management
- Maintain persistent, secure patient memory across sessions
- Offer crisis support and resource guidance
- Create a supportive, non-judgmental healthcare experience

---

## 🛠 Tech Stack & Dependencies

### Core Framework
```json
{
  "framework": "Next.js 15",
  "runtime": "React 19",
  "language": "TypeScript",
  "styling": "Tailwind CSS 4",
  "build": "Turbopack"
}
```

### AI & Memory
- **Vercel AI SDK v5** (`ai: ^5.0.5`) - AI integration and streaming
- **Mem0 AI** (`mem0ai: ^2.1.37`) - Persistent patient memory
- **@mem0/vercel-ai-provider** (`^2.0.0`) - Vercel AI SDK integration
- **Multiple AI Providers**:
  - Anthropic Claude (`@ai-sdk/anthropic: ^2.0.1`)
  - OpenAI (`@ai-sdk/openai: ^2.0.4`)
  - Perplexity (`@ai-sdk/perplexity: ^2.0.1`)

### Animation & Interactions
- **Framer Motion** (`framer-motion: ^12.23.12`)
- **GSAP** (`gsap: ^3.13.0`, `@gsap/react: ^2.1.2`)
- **Lenis** (`lenis: ^1.3.8`) - Smooth scrolling

### UI Components
- **Radix UI** - Accessible component primitives
- **Lucide React** (`lucide-react: ^0.536.0`) - Icons
- **Class Variance Authority** (`class-variance-authority: ^0.7.1`)

### Backend Services
- **Composio** (`@composio/core: ^0.1.36`, `@composio/vercel: ^0.1.40`) - Tool integrations
- **Convex** (`convex: ^1.25.4`) - Backend services
- **BCMS** (`@thebcms/cli: ^1.4.0`) - Content management
- **React Email** (`react-email: ^4.2.8`) - Email templates
- **Resend** (`resend: ^5.0.0`) - Email delivery

---

## 📁 Directory Structure

```
hue-medical/
├── 📁 .specstory/              # Spec documentation history
├── 📁 convex/                  # Convex backend configuration
├── 📁 docs/                    # Business documentation
│   ├── Business Model Canvas Analysis.md
│   ├── Product Requirements Document (PRD).md
│   ├── Go-To-Market Digital Strategy & SEO Analysis.md
│   └── 📁 prompts/            # Strategic prompts
├── 📁 public/                  # Static assets
│   ├── logo.svg
│   ├── logo-white.svg
│   └── *.png, *.jpg           # Image assets
├── 📁 src/                     # Source code
│   ├── 📁 ai/                 # AI system components
│   │   ├── 📁 agents/         # AI agent implementations
│   │   └── 📁 integrations/   # AI service integrations
│   ├── 📁 app/                # Next.js App Router
│   │   ├── 📁 api/           # API routes
│   │   ├── layout.tsx        # Root layout
│   │   ├── page.tsx         # Home page
│   │   └── globals.css      # Global styles
│   ├── 📁 components/        # React components
│   │   ├── 📁 assistant/     # AI assistant components
│   │   ├── 📁 home/         # Landing page sections
│   │   ├── 📁 ui/           # Reusable UI components
│   │   └── *.tsx            # Individual components
│   ├── 📁 emails/           # Email templates
│   ├── 📁 hooks/            # Custom React hooks
│   └── 📁 lib/              # Utility libraries
├── 📄 package.json
├── 📄 tailwind.config.ts
├── 📄 tsconfig.json
├── 📄 next.config.ts
├── 📄 CLAUDE.md             # AI assistant guidance
└── 📄 README.md
```

---

## 🏗 Architecture Overview

### Application Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                    Frontend (Next.js 15)                   │
│  ┌─────────────┐  ┌─────────────┐  ┌─────────────────────┐ │
│  │   Landing   │  │    Chat     │  │     Booking         │ │
│  │    Pages    │  │  Interface  │  │    System           │ │
│  └─────────────┘  └─────────────┘  └─────────────────────┘ │
└─────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────────┐
│                     API Layer (Edge)                       │
│  ┌─────────────┐  ┌─────────────┐  ┌─────────────────────┐ │
│  │    Chat     │  │  Assistant  │  │     Contact         │ │
│  │     API     │  │     API     │  │   Newsletter        │ │
│  └─────────────┘  └─────────────┘  └─────────────────────┘ │
└─────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────────┐
│                    AI System Layer                         │
│  ┌─────────────┐  ┌─────────────┐  ┌─────────────────────┐ │
│  │   Hue AI    │  │  Medical    │  │    Memory           │ │
│  │   Agent     │  │   Tools     │  │   Service           │ │
│  └─────────────┘  └─────────────┘  └─────────────────────┘ │
└─────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────────┐
│                 External Services                          │
│  ┌─────────────┐  ┌─────────────┐  ┌─────────────────────┐ │
│  │    Mem0     │  │  AI Models  │  │     Email           │ │
│  │  (Memory)   │  │ (Multiple)  │  │   Services          │ │
│  └─────────────┘  └─────────────┘  └─────────────────────┘ │
└─────────────────────────────────────────────────────────────┘
```

### Data Flow

```
User Input → Frontend Component → API Route → AI Agent → Medical Tools
                                                    ↓
External Services ← Memory Service ← Tool Response ← Agent Response
```

---

## 🔌 API Documentation

### `/api/chat` - General Chat Interface

**Method:** `POST`  
**Runtime:** `edge`  
**Model:** `gpt-4o-mini` (OpenAI)

#### System Prompt Features:
- Mental health and addiction management specialist
- Crisis intervention protocols
- HIPAA compliant interactions
- Trauma-informed communication

#### Available Tools:

##### Memory Management
- `storePatientInfo` - Store patient information securely
- `retrievePatientInfo` - Retrieve patient history and data  
- `storePatientPreferences` - Save appointment preferences
- `storeAppointmentHistory` - Record appointment details

##### Appointment Management
- `checkAvailability` - Find available appointment slots
- `scheduleAppointment` - Book appointments with full patient intake
- `cancelAppointment` - Cancel with feedback collection
- `rescheduleAppointment` - Move appointments to new slots
- `sendReminder` - Schedule appointment reminders

#### Crisis Resources:
- 988 Suicide & Crisis Lifeline
- National Substance Abuse Helpline: 1-800-662-HELP
- Crisis Text Line: Text HOME to 741741
- National Domestic Violence Hotline: 1-800-799-7233

### `/api/assistant` - Healthcare Assistant

**Method:** `POST`  
**Runtime:** `edge`  
**Purpose:** Dedicated healthcare-specific AI interactions

#### Features:
- Integrates with medical tools for appointment booking
- Patient management and memory integration
- Healthcare-specific intent detection

### `/api/contact` - Contact Form

**Method:** `POST`  
**Purpose:** Handle contact form submissions and email delivery

### `/api/newsletter` - Newsletter Signup

**Method:** `POST`  
**Purpose:** Newsletter subscription management

---

## 🧩 Component Catalog

### 🏠 Home Page Components

#### Core Layout
- **`Hero`** - Main landing section with call-to-action
- **`Navbar`** - Navigation with responsive design
- **`Footer`** - Site footer with links and contact info

#### Content Sections
- **`RecoveryReImagined`** - Recovery philosophy section
- **`MeetAngelica`** - Staff introduction section
- **`ExpertApproach`** - Treatment methodology
- **`Services`** - Service offerings overview
- **`BeginYourJourney`** - Journey initiation section
- **`ExpertQA`** - FAQ section with expert responses
- **`MythFact`** - Mental health myth-busting section

#### Interactive Elements  
- **`StoryCarousel`** - Patient success stories
- **`BookingForm`** - Appointment booking interface
- **`NewsletterSignup`** - Email subscription form

### 🤖 AI Assistant Components

#### Core Assistant
- **`MedicalAssistant`** - Main AI assistant interface (fixed position)
- **`HueMedicalChat`** - Chat interface component
- **`AssistantBottomDrawer`** - Mobile-optimized chat drawer
- **`AIInput`** - AI chat input component

#### Specialized Components
- **`Chatbot`** - General chatbot interface
- **`HueMedicalChatExample`** - Demo chat interface

### 📅 Booking & Scheduling

#### Calendar Components
- **`Calendar`** - Base calendar component
- **`CalendarUI`** - Enhanced calendar interface
- **`InteractiveCalendar`** - Interactive appointment calendar
- **`Booking`** - Booking workflow management
- **`ScheduleButton`** - Quick schedule action

### 🎨 UI & Visual Components

#### Interactive Effects
- **`InteractiveGradient`** - Dynamic background effects
- **`SiriOrb`** - Animated orb component (Siri-like)
- **`ClickRipple`** - Click animation effects
- **`LoadingScreen`** - App loading screen with animations

#### Base UI Components (Shadcn/UI)
- **`Button`** - Customizable button component
- **`Card`** - Container card component
- **`Input`** - Form input component
- **`Label`** - Form label component
- **`Textarea`** - Multi-line text input
- **`DropdownMenu`** - Dropdown menu component

### 🎯 Utility Components

#### Hooks
- **`useParallax`** - Parallax scrolling effects

#### Utility
- **`Landing`** - Landing page orchestrator (deprecated)

---

## 🧠 AI System Architecture

### Core AI Agent: `HueMedicalAI`

**Location:** `/src/ai/agents/hue-ai.ts`

#### Class Structure
```typescript
export class HueMedicalAI {
  private config: AIAgentConfig
  private conversationHistory: ConversationMessage[]
  
  // Core Methods
  processMessage(userMessage, patientId?, context?)
  analyzeUserIntent(message)
  getConversationHistory()
  clearConversationHistory()
  getAvailableTools()
}
```

#### Intent Detection System
```typescript
// Intent Categories
type Intent = 
  | 'schedule_appointment'
  | 'save_patient_info'
  | 'retrieve_patient_info'
  | 'general_conversation'
```

#### Specialized Handlers
- **`handleAppointmentScheduling`** - Appointment booking workflow
- **`handlePatientInfoSaving`** - Secure patient data storage  
- **`handlePatientInfoRetrieval`** - Patient history access
- **`handleGeneralConversation`** - General healthcare guidance

#### System Prompt Features
- Healthcare-specific knowledge base
- Crisis intervention protocols
- HIPAA compliance awareness
- Empathetic communication style
- Tool usage coordination

### Medical Tools Integration

**Location:** `/src/lib/medical-tools.ts`

#### Core Functions
```typescript
// Patient Information Management
savePatientInfo(params: { information: string, patientId: string })
retrievePatientInfo(params: { query: string, patientId: string })

// Appointment Management  
scheduleAppointment(params: {
  date: string,
  time: string, 
  reason: string,
  patientId: string,
  appointmentType?: 'in-person' | 'virtual' | 'phone'
})
```

#### Specialty Detection
Automatic medical specialty routing based on visit reason:
- Cardiology (heart, cardiac)
- Dermatology (skin, dermatology)  
- Mental Health (mental, therapy)
- Pediatrics (child, pediatric)
- General Practice (default)

#### Error Handling
- Comprehensive try-catch blocks
- Graceful degradation on service failures
- User-friendly error messages
- Logging for debugging

---

## 💾 Memory System (Mem0)

### Healthcare Memory Service

**Location:** `/src/lib/mem0.ts`

#### Core Class: `HealthcareMemoryService`

```typescript
export class HealthcareMemoryService {
  private client: MemoryClient
  
  // Core Methods
  storePatientInfo(patientId, patientInfo)
  storeAppointmentHistory(patientId, appointment)
  storePatientPreferences(patientId, preferences)
  getPatientMemories(patientId, query?)
  updatePatientInfo(memoryId, updates)
  deletePatientMemories(patientId) // GDPR compliance
}
```

#### Data Types Stored

##### Patient Information
```typescript
interface PatientInfo {
  fullName: string
  dateOfBirth: string
  phone: string
  email: string
  address?: string
  isNewPatient: boolean
  insuranceProvider?: string
  emergencyContact?: string
}
```

##### Appointment History
```typescript
interface AppointmentRecord {
  appointmentId: string
  provider: string
  specialty: string
  date: string
  time: string
  reasonForVisit: string
  type: string
  status: 'scheduled' | 'completed' | 'cancelled' | 'rescheduled'
}
```

##### Patient Preferences
```typescript
interface PatientPreferences {
  preferredProvider?: string
  preferredSpecialty?: string
  preferredAppointmentType: 'in-person' | 'virtual' | 'either'
  preferredTimes?: string[]
  specialRequests?: string
  communicationPreference: 'email' | 'sms' | 'phone'
}
```

#### Privacy & Compliance Features
- User-scoped memory isolation
- Metadata tagging for data categorization
- Complete patient data deletion (GDPR compliance)
- Secure search with user ID filtering
- Audit trail through metadata

---

## ⚙️ Development Workflow

### Available Scripts

```bash
# Development server with Turbopack and BCMS type generation
npm run dev

# Production build
npm run build  

# Production server
npm start

# Linting with BCMS integration
npm run lint
```

### Development Process

1. **Type Generation** - BCMS CLI pulls types before each command
2. **Hot Reload** - Turbopack provides fast development builds
3. **TypeScript** - Strict mode enabled for type safety
4. **ESLint** - Next.js recommended rules (builds ignore errors)

### Git Workflow
- Main branch: `main`
- Feature branches recommended
- Commit messages should be descriptive
- ESLint errors don't block builds (configured)

### Testing Strategy
- Component-level testing recommended
- API endpoint testing through tools
- AI assistant behavior testing
- Memory system integration testing

---

## 🔧 Configuration

### Next.js Configuration

**File:** `next.config.ts`
```typescript
const nextConfig: NextConfig = {
  eslint: {
    ignoreDuringBuilds: true, // Allows builds with ESLint errors
  },
};
```

### TypeScript Configuration

**File:** `tsconfig.json`
- Target: ES2017
- Strict mode enabled
- Path aliasing: `@/*` → `./src/*`
- Includes BCMS types: `bcms/**/*.ts`

### Tailwind Configuration

**File:** `tailwind.config.ts`
- Tailwind CSS 4 with custom sage color palette
- CSS variables for theming
- Custom font family integration
- Animation utilities included

### Environment Variables

```bash
# Required for AI functionality
MEM0_API_KEY=           # Mem0 memory service
ANTHROPIC_API_KEY=      # Claude AI integration  
OPENAI_API_KEY=         # OpenAI models
PERPLEXITY_API_KEY=     # Perplexity integration

# Optional for full functionality  
BCMS_API_KEY=           # BCMS content management
RESEND_API_KEY=         # Email service
```

---

## 🎨 Styling System

### Tailwind CSS 4 Implementation

#### Custom Color Palette: Sage
```css
sage: {
  50: "#f8f7f5",   /* Lightest sage */
  100: "#e6e1d7",  /* Light sage */
  200: "#c8b4a0",  /* Light-medium sage */
  300: "#a89080",  /* Medium sage */
  400: "#8a7060",  /* Medium-dark sage */
  500: "#6b5545",  /* Base sage */
  600: "#544237",  /* Dark sage */
  700: "#3c4237",  /* Darker sage */
  800: "#2a2e26",  /* Very dark sage */
  900: "#1a1d18",  /* Darkest sage */
}
```

#### Design System Features
- **Responsive Design** - Mobile-first approach
- **Dark Mode Ready** - CSS variables for theming
- **Consistent Spacing** - Tailwind spacing scale
- **Custom Animations** - Enhanced with `tailwindcss-animate`
- **Component Variants** - Using `class-variance-authority`

#### Global Styles
**File:** `src/app/globals.css`
- Tailwind CSS 4 import
- Custom variant definitions
- CSS variable definitions
- Animation imports from `tw-animate-css`

---

## 🔤 Font System

### Comprehensive Typography Stack

**Implemented Fonts:**
```typescript
// Primary Fonts
Space_Mono        // Monospace, code-like text
Geist, Geist_Mono // Modern sans-serif
League_Gothic     // Display headlines
Oswald           // Bold display text

// Secondary Fonts  
Nunito_Sans      // Clean body text
Roboto variants  // Web-safe alternatives
Inter            // UI text
Poppins         // Friendly headers
Lora            // Serif for content
```

### Font Loading Strategy
- **Next.js Font Optimization** - Automatic optimization
- **CSS Variables** - Easy theming and switching
- **Display Swap** - Performance optimization
- **Subset Loading** - Latin subset only for performance

### Usage Examples
```css
font-primary     /* Inter (default) */
font-mono        /* Space Mono */
font-oswald      /* Oswald */
font-lora        /* Lora serif */
```

---

## ✨ Key Features

### 🏥 Healthcare-Focused AI Assistant
- **Specialized System Prompt** - Mental health and addiction focused
- **Crisis Intervention** - Built-in crisis detection and resources
- **HIPAA Awareness** - Privacy-conscious interactions
- **Multi-Provider AI** - Claude, OpenAI, Perplexity support

### 📅 Intelligent Appointment Scheduling
- **Intent Detection** - Natural language appointment requests
- **Specialty Routing** - Automatic medical specialty detection
- **Availability Checking** - Smart slot recommendations
- **Patient Preferences** - Remembers booking preferences

### 🧠 Persistent Memory System
- **Patient-Scoped Memory** - Isolated patient data
- **Contextual Retrieval** - Smart memory search
- **GDPR Compliance** - Complete data deletion capability
- **Metadata Tagging** - Structured data organization

### 🎯 Mental Health Focus
- **Trauma-Informed Care** - Communication approach
- **Crisis Resources** - Integrated crisis hotlines
- **Recovery Support** - Journey-focused messaging
- **Stigma-Free Environment** - Non-judgmental interactions

### 📱 Modern UX/UI
- **Responsive Design** - Mobile-first approach
- **Smooth Animations** - GSAP and Framer Motion
- **Interactive Elements** - Engaging user interactions
- **Accessibility** - Radix UI components

### 🔒 Privacy & Security
- **Edge Runtime** - Server-side security
- **Data Encryption** - Mem0 secure storage
- **User Isolation** - Patient data separation
- **Audit Trails** - Complete interaction logging

---

## 📋 Development Guidelines

### Code Standards
- **TypeScript** - Strict typing required
- **ESLint** - Next.js recommended configuration
- **Consistent Naming** - camelCase for variables, PascalCase for components
- **Component Structure** - Functional components with hooks

### Component Development
```typescript
// Example component structure
export function ComponentName({ prop1, prop2 }: ComponentProps) {
  // Hooks first
  const [state, setState] = useState()
  
  // Event handlers
  const handleEvent = () => {
    // Handler logic
  }
  
  // Render
  return (
    <div className="tailwind-classes">
      {/* JSX content */}
    </div>
  )
}
```

### API Development
- **Edge Runtime** - Use for performance
- **Error Handling** - Comprehensive try-catch blocks
- **Type Safety** - Zod validation for inputs
- **Logging** - Console logging for debugging

### AI Integration
- **Tool-First Approach** - Define tools before prompts
- **Streaming Responses** - Use `streamText` for real-time
- **Memory Integration** - Always consider persistent context
- **Error Recovery** - Graceful degradation on AI failures

### Testing Recommendations
- **Component Testing** - Jest + Testing Library
- **API Testing** - Postman or similar tools
- **AI Behavior Testing** - Conversation flow validation
- **Memory System Testing** - Data persistence verification

### Performance Guidelines
- **Image Optimization** - Use Next.js Image component
- **Bundle Analysis** - Monitor bundle size
- **Edge Functions** - Prefer edge runtime for APIs
- **Memory Cleanup** - Proper cleanup in useEffect

### Security Practices
- **Environment Variables** - Never commit secrets
- **Input Validation** - Validate all user inputs
- **CORS Configuration** - Proper API access control
- **Error Messages** - Don't expose internal details

---

## 📚 Additional Resources

### Documentation Files
- **`CLAUDE.md`** - AI assistant guidance
- **`README.md`** - Project setup instructions
- **Business Documentation** - `/docs` folder
- **Spec History** - `.specstory` folder

### External Documentation
- [Next.js 15 Documentation](https://nextjs.org/docs)
- [Vercel AI SDK v5](https://sdk.vercel.ai/docs)
- [Mem0 AI Documentation](https://docs.mem0.ai)
- [Tailwind CSS 4](https://tailwindcss.com)
- [Framer Motion](https://framer.com/motion)

### Development Tools
- **VS Code** - Recommended editor
- **Claude Code** - AI assistant integration
- **Turbopack** - Fast development builds
- **BCMS CLI** - Content management

---

## 🔄 Version History

This documentation reflects the current state of the Hue Medical application as of the latest commit. The application is actively developed with regular updates to AI capabilities, user experience, and healthcare features.

**Last Updated:** Current as of analysis date  
**Maintained By:** Development team with Claude Code assistance  
**Review Cycle:** Updated with major feature releases

---

*This documentation index provides a comprehensive overview of the Hue Medical healthcare application. For specific implementation details, refer to the individual source files and their inline documentation.*