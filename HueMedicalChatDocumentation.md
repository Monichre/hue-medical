# Hue Medical Chat Component Documentation

## Overview

The `HueMedicalChat` component is a customized, medical-specific chat interface designed for the Hue Medical AI system. It provides an intelligent, animated chat experience tailored for healthcare applications with medical-specific features, styling, and functionality.

## Key Features

### 🏥 Medical-Specific Design

- **Healthcare-themed styling** with sage color scheme
- **Medical icons** (Calendar, Heart, Pill, Stethoscope, etc.)
- **Category-based organization** (appointments, health, support, info)
- **HIPAA-compliant design** considerations

### 🎨 Advanced Animations

- **Smooth expansion** from compact to full-width interface
- **Typewriter effect** for realistic AI responses
- **Staggered animations** for message items
- **Spring physics** for natural motion
- **Medical-themed cursor** and visual elements

### 🔧 Customizable Interface

- **Configurable messages** with medical categories
- **Flexible animation timing** and behavior
- **Responsive design** with customizable dimensions
- **Event callbacks** for integration

## Component Structure

### Core Files

- `HueMedicalChat.tsx` - Main component
- `HueMedicalChatExample.tsx` - Usage example
- `HueMedicalChatDocumentation.md` - This documentation

### Interfaces

```typescript
interface MedicalMessageItem {
  id: string
  icon: ReactNode
  title: string
  description: string
  category: 'appointment' | 'health' | 'support' | 'info'
}

interface MedicalAnimationConfig {
  initialDelay?: number
  stateDelays?: number[]
  typeSpeed?: number
  initialWidth?: number
  expandedWidth?: number
}

interface HueMedicalChatProps {
  // Content props
  name?: string
  description?: string
  placeholder?: string
  searchPlaceholder?: string
  messages?: MedicalMessageItem[]
  
  // Animation props
  animationConfig?: MedicalAnimationConfig
  initialState?: number
  
  // Style props
  className?: string
  width?: number
  height?: number
  
  // Callback props
  onStateChange?: (state: number) => void
  onMessageClick?: (message: MedicalMessageItem) => void
  onAppointmentRequest?: () => void
  onHealthQuestion?: () => void
  onSupportRequest?: () => void
}
```

## Usage Examples

### Basic Implementation

```tsx
import HueMedicalChat from './HueMedicalChat'

export default function MedicalApp() {
  return (
    <HueMedicalChat
      name="Hue Medical"
      description="Your compassionate AI medical assistant..."
      placeholder="Ask about appointments, symptoms, or health questions..."
    />
  )
}
```

### Advanced Implementation with Custom Messages

```tsx
import HueMedicalChat, { type MedicalMessageItem } from './HueMedicalChat'
import { Calendar, Heart, Video, Pill } from 'lucide-react'

const customMessages: MedicalMessageItem[] = [
  {
    id: "schedule",
    icon: <Calendar className="w-5 h-5" />,
    title: "Schedule Appointment",
    description: "Book your next medical appointment",
    category: "appointment"
  },
  {
    id: "health-check",
    icon: <Heart className="w-5 h-5" />,
    title: "Health Assessment",
    description: "Get a quick health evaluation",
    category: "health"
  }
]

export default function MedicalApp() {
  const handleAppointmentRequest = () => {
    // Integrate with appointment booking system
    console.log('Opening appointment booking...')
  }

  return (
    <HueMedicalChat
      name="Hue Medical"
      messages={customMessages}
      onAppointmentRequest={handleAppointmentRequest}
      animationConfig={{
        initialDelay: 1500,
        stateDelays: [600, 1400, 1000, 1200],
        typeSpeed: 50
      }}
    />
  )
}
```

## Medical Categories

The component supports four main medical categories, each with distinct styling and behavior:

### 1. Appointment (`appointment`)

- **Color**: Blue accent (`bg-blue-500/20`)
- **Purpose**: Scheduling, rescheduling, checking appointments
- **Examples**: Schedule Appointment, Virtual Consultation, Specialist Referral

### 2. Health (`health`)

- **Color**: Red accent (`bg-red-500/20`)
- **Purpose**: Health questions, assessments, medication info
- **Examples**: Health Assessment, Medication Review, Wellness Tracking

### 3. Support (`support`)

- **Color**: Orange accent (`bg-orange-500/20`)
- **Purpose**: Customer support, emergency assistance
- **Examples**: Emergency Support, Get Support, Contact Team

### 4. Info (`info`)

- **Color**: Sage accent (`bg-sage-500/20`)
- **Purpose**: Patient records, general information
- **Examples**: Patient Records, Medical History, Test Results

## Animation Configuration

### Default Animation Settings

```typescript
const defaultConfig = {
  initialDelay: 2000,        // Initial delay before animation starts
  stateDelays: [800, 1800, 1200, 1500],  // Delays between animation states
  typeSpeed: 60,             // Characters per second for typewriter
  initialWidth: 380,         // Starting width in pixels
  expandedWidth: 580         // Expanded width in pixels
}
```

### Animation States

1. **State 0**: Initial compact form
2. **State 1**: Form submission, search bar appears
3. **State 2**: Query typing animation
4. **State 3**: Results container expansion
5. **State 4**: Message items appear with staggered animation
6. **State 5**: Final expanded interface with AI response

## Integration with Hue Medical System

### Event Handlers

The component provides several callback functions for integration:

```typescript
// Handle animation state changes
const handleStateChange = (state: number) => {
  console.log(`Animation state: ${state}`)
}

// Handle message clicks with category-specific actions
const handleMessageClick = (message: MedicalMessageItem) => {
  switch (message.category) {
    case 'appointment':
      // Redirect to appointment booking
      router.push('/appointments/book')
      break
    case 'health':
      // Open health assessment
      router.push('/health-assessment')
      break
    case 'support':
      // Connect to support team
      router.push('/support')
      break
  }
}

// Category-specific handlers
const handleAppointmentRequest = () => {
  // Integrate with appointment system
}

const handleHealthQuestion = () => {
  // Integrate with health assessment system
}

const handleSupportRequest = () => {
  // Integrate with support system
}
```

### Styling Integration

The component uses the Hue Medical sage color scheme:

```css
/* Primary colors */
--sage-100: #f0fdf4
--sage-200: #dcfce7
--sage-300: #bbf7d0
--sage-400: #86efac
--sage-500: #4ade80
--sage-600: #22c55e
--sage-700: #16a34a
--sage-800: #15803d
--sage-900: #166534
```

## Performance Optimizations

### Animation Performance

- **Hardware acceleration** with `transform` properties
- **Optimized spring physics** with reduced bounce
- **Efficient re-renders** with proper key props
- **Debounced animations** to prevent performance issues

### Memory Management

- **Cleanup functions** for animation controls
- **Proper state management** to prevent memory leaks
- **Optimized event handlers** with proper dependencies

## Accessibility Features

### Keyboard Navigation

- **Tab navigation** through interactive elements
- **Enter key** support for form submission
- **Escape key** support for closing dialogs

### Screen Reader Support

- **Proper ARIA labels** for interactive elements
- **Semantic HTML structure** for better navigation
- **Descriptive text** for icons and buttons

### Visual Accessibility

- **High contrast** color scheme
- **Clear focus indicators** for keyboard users
- **Readable font sizes** and spacing

## Customization Options

### Message Customization

```typescript
const customMessages: MedicalMessageItem[] = [
  {
    id: "custom-service",
    icon: <CustomIcon className="w-5 h-5" />,
    title: "Custom Service",
    description: "Your custom medical service description",
    category: "appointment" // or "health", "support", "info"
  }
]
```

### Animation Customization

```typescript
const customAnimation = {
  initialDelay: 1000,           // Faster initial delay
  stateDelays: [500, 1000, 800, 1000],  // Faster state transitions
  typeSpeed: 80,                // Faster typing
  initialWidth: 400,            // Larger initial width
  expandedWidth: 600            // Larger expanded width
}
```

### Styling Customization

```typescript
<HueMedicalChat
  className="custom-medical-chat"
  width={700}
  height={450}
  // ... other props
/>
```

## Best Practices

### 1. Message Organization

- **Group related services** by category
- **Use clear, concise descriptions** (max 60 characters)
- **Choose appropriate icons** for each service
- **Limit to 6-8 messages** for optimal UX

### 2. Animation Timing

- **Keep initial delay under 2 seconds** for responsiveness
- **Use staggered delays** for smooth message appearance
- **Test on slower devices** to ensure performance

### 3. Integration

- **Implement proper error handling** for API calls
- **Add loading states** for async operations
- **Provide fallback content** for failed requests
- **Test with real medical data** scenarios

### 4. Accessibility

- **Test with screen readers** regularly
- **Ensure keyboard navigation** works properly
- **Maintain color contrast** ratios
- **Provide alternative text** for icons

## Troubleshooting

### Common Issues

1. **Animations not working**
   - Check if Framer Motion is properly installed
   - Verify animation config values are valid
   - Ensure component is mounted properly

2. **Messages not appearing**
   - Verify message array structure
   - Check category values are valid
   - Ensure icons are properly imported

3. **Styling issues**
   - Confirm Tailwind CSS is configured
   - Check sage color classes are available
   - Verify component className is applied

4. **Performance problems**
   - Reduce animation complexity
   - Optimize message count
   - Check for memory leaks in event handlers

### Debug Mode

Enable debug logging by adding console logs to event handlers:

```typescript
const handleStateChange = (state: number) => {
  console.log(`[HueMedicalChat] State changed to: ${state}`)
}

const handleMessageClick = (message: MedicalMessageItem) => {
  console.log(`[HueMedicalChat] Message clicked:`, message)
}
```

## Future Enhancements

### Planned Features

- **Voice input** support for hands-free interaction
- **Multi-language** support for international patients
- **Dark/light theme** toggle
- **Advanced filtering** and search capabilities
- **Integration with EHR systems**
- **Real-time notifications** for appointment updates

### API Integration

- **OpenAI GPT-4** integration for intelligent responses
- **Medical knowledge base** integration
- **Appointment scheduling** API integration
- **Patient portal** data integration

## Support and Maintenance

### Version Compatibility

- **React**: 18.x or higher
- **TypeScript**: 4.x or higher
- **Framer Motion**: 10.x or higher
- **Tailwind CSS**: 3.x or higher

### Updates and Maintenance

- **Regular security updates** for medical compliance
- **Performance optimizations** based on usage analytics
- **Feature enhancements** based on user feedback
- **Accessibility improvements** for better inclusivity

---

*This component is designed specifically for the Hue Medical AI system and follows healthcare industry best practices for user experience and accessibility.*
