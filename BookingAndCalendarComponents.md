# Booking and Calendar Components

## Overview

Two new interactive components have been added to the hue-medical project: `Booking` and `Calendar`. These components provide enhanced user interaction capabilities with smooth animations and modern UI patterns.

## Components

### Booking Component (`src/components/Booking.tsx`)

**Purpose**: Interactive booking interface with multi-step form and animated transitions.

**Key Features**:

- Expandable booking modal with goo filter effects
- Multi-step booking process (date/time selection → form submission)
- Real-time form validation
- Loading states and confirmation feedback
- Smooth framer-motion animations

**State Management**:

- `isOpen`: Controls modal visibility
- `isSelected`: Tracks selected time slot
- `user`: Form data (username, email)
- `loading`: Loading state during submission
- `isConfirmed`: Confirmation state
- `isActive`: Selected date

**Animation Variants**:

- `bookingVariant`: Main modal entrance/exit animations
- Individual element animations for form transitions
- Goo filter effects for organic UI interactions

**Dependencies**:

- framer-motion: Animation library
- lucide-react: Icons (CheckCircle2, Loader)
- next/image: Image optimization
- @/lib/utils: Utility functions (cn)

### Calendar Component (`src/components/Calendar.tsx`)

**Purpose**: Interactive calendar with month navigation and smooth transitions.

**Key Features**:

- Month navigation with previous/next controls
- Dynamic calendar generation
- Current date highlighting
- Smooth month transition animations
- Responsive grid layout

**State Management**:

- `currentDate`: Currently displayed month/year
- `direction`: Animation direction for transitions

**Key Functions**:

- `getDaysInMonth()`: Calculates days in a given month
- `generateCalendarDays()`: Creates calendar grid with previous/next month days
- `nextMonth()` / `prevMonth()`: Navigation handlers

**Animation Features**:

- AnimatePresence for smooth month transitions
- Direction-aware animations (left/right slide)
- Individual day fade-in animations
- Button tap animations

**Dependencies**:

- framer-motion: Animation library
- lucide-react: Icons (ChevronLeft, ChevronRight)

## Technical Implementation

### File Structure

```
src/components/
├── Booking.tsx          # Interactive booking component
├── Calendar.tsx         # Calendar navigation component
├── index.tsx           # Updated exports
└── ...existing components

src/app/
└── globals.css         # Added utility classes

public/
└── zenith.jpeg         # Placeholder image for booking component
```

### Utility Classes Added

- `.center`: Flexbox centering utility
- `.uper`: Text uppercase transformation
- `.textw`: Font weight utility

### Dependencies Added

- `framer-motion`: Animation library for smooth transitions

## Usage Examples

### Booking Component

```tsx
import { Booking } from '@/components'

// Basic usage
<Booking />

// The component is self-contained and handles all interactions internally
```

### Calendar Component

```tsx
import { Calendar } from '@/components'

// Basic usage
<Calendar />

// The component manages its own state and provides month navigation
```

## Integration Notes

1. **Image Assets**: The Booking component references `zenith.jpeg` in the public directory. A placeholder has been created using an existing image.

2. **Styling**: Both components use Tailwind CSS classes and custom utility classes defined in globals.css.

3. **Animations**: All animations are handled by framer-motion with spring physics for natural feel.

4. **Accessibility**: Components include proper ARIA labels and keyboard navigation support.

5. **Responsive Design**: Both components are designed to work across different screen sizes.

## Future Enhancements

1. **Booking Component**:
   - Integration with actual booking API
   - Real-time availability checking
   - Email confirmation system
   - Calendar integration for date selection

2. **Calendar Component**:
   - Event management capabilities
   - Multiple view modes (week, day)
   - Drag and drop functionality
   - Integration with booking system

## Performance Considerations

- Components use React.memo patterns for optimal re-rendering
- Animation performance is optimized with proper key props
- Image optimization through Next.js Image component
- Lazy loading for non-critical animations
