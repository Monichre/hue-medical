# Mem0 Healthcare Assistant Integration

## Overview

This integration adds persistent memory capabilities to the Hue Medical appointment scheduling system using [Mem0](https://mem0.ai/), enabling personalized patient experiences and intelligent appointment management.

## Features

### 🧠 **Memory Capabilities**

- **Patient Information Storage**: Securely store patient details for future appointments
- **Appointment History Tracking**: Remember all past appointments and outcomes  
- **Preference Learning**: Store patient preferences for providers, appointment types, and communication methods
- **Conversation Memory**: Maintain context across multiple scheduling sessions

### 🏥 **Healthcare-Specific Memory Tools**

- `storePatientInfo`: Store patient demographics and medical info
- `retrievePatientInfo`: Fetch patient history and context
- `storePatientPreferences`: Remember patient scheduling preferences
- `storeAppointmentHistory`: Track appointment outcomes and patterns
- `getPatientMemories`: Search patient memories with healthcare context

## Installation & Setup

### 1. Install Dependencies

```bash
bun add @mem0/vercel-ai-provider mem0ai
```

### 2. Environment Configuration

Add to your `.env` file:

```bash
# Mem0 API Key (get from https://app.mem0.ai/)
MEM0_API_KEY=your_mem0_api_key_here

# OpenAI API Key (required for AI SDK)
OPENAI_API_KEY=your_openai_api_key_here
```

### 3. Get Mem0 API Key

1. Sign up at [Mem0 Platform](https://app.mem0.ai/)
2. Copy your API key from the dashboard
3. Add to your environment variables

## AI Tool Integration

The system includes 4 memory tools that work seamlessly with the appointment scheduler:

### **Patient Information Storage**

```typescript
// Automatically stores patient info during appointment booking
{
  tool: "storePatientInfo",
  patientId: "patient@email.com",
  patientInfo: {
    fullName: "John Doe",
    dateOfBirth: "1990-01-15",
    phone: "+1234567890",
    email: "patient@email.com",
    isNewPatient: false,
    insuranceProvider: "Blue Cross"
  }
}
```

### **Patient History Retrieval**

```typescript
// Retrieves stored memories for returning patients
{
  tool: "retrievePatientInfo", 
  patientId: "patient@email.com",
  query: "previous appointments and preferences"
}
```

### **Preference Management**

```typescript
// Stores patient preferences learned from conversations
{
  tool: "storePatientPreferences",
  patientId: "patient@email.com", 
  preferences: {
    preferredProvider: "Dr. Smith",
    preferredAppointmentType: "virtual",
    communicationPreference: "email"
  }
}
```

### **Appointment History**

```typescript
// Tracks appointment outcomes for analytics
{
  tool: "storeAppointmentHistory",
  patientId: "patient@email.com",
  appointment: {
    appointmentId: "APPT-12345",
    provider: "Dr. Johnson",
    specialty: "Cardiology",
    status: "completed"
  }
}
```

## Memory-Enhanced User Experience

### **New Patient Flow**

1. Patient provides basic information
2. ✅ **Memory stores patient details**
3. AI schedules appointment
4. ✅ **Memory tracks appointment history**
5. ✅ **Memory learns patient preferences**

### **Returning Patient Flow**

1. Patient initiates chat
2. 🧠 **AI retrieves patient history**
3. 🧠 **AI uses stored preferences**
4. AI suggests optimal appointments
5. ✅ **Memory updates with new interactions**

## Technical Implementation

### **Healthcare Memory Service**

```typescript
class HealthcareMemoryService {
  // Store patient information securely
  async storePatientInfo(patientId: string, patientInfo: PatientInfo)
  
  // Retrieve patient memories with search
  async getPatientMemories(patientId: string, query?: string)
  
  // Store patient preferences
  async storePatientPreferences(patientId: string, preferences: Preferences)
  
  // Track appointment history
  async storeAppointmentHistory(patientId: string, appointment: Appointment)
  
  // HIPAA-compliant memory deletion
  async deletePatientMemories(patientId: string)
}
```

### **AI System Prompt Enhancement**

The system prompt includes memory capabilities:

```
**Memory Capabilities:**
- Store patient information securely for future appointments
- Remember patient preferences (providers, appointment types, communication methods)
- Track appointment history and patterns
- Retrieve past interactions to provide personalized service
- Use stored preferences to suggest optimal appointment options
```

## HIPAA Compliance & Security

### **Data Protection**

- 🔒 **Secure Storage**: All patient data encrypted in Mem0
- 🗑️ **Right to be Forgotten**: Complete memory deletion capability
- 🏥 **HIPAA-Compliant**: Follows healthcare data protection standards
- 🔐 **Access Control**: Patient-specific memory isolation

### **Privacy Controls**

```typescript
// Delete all patient memories (GDPR/HIPAA compliance)
await healthcareMemory.deletePatientMemories("patient@email.com");

// Update patient information
await healthcareMemory.updatePatientInfo(memoryId, updates);
```

## Usage Examples

### **Smart Appointment Suggestions**

```typescript
// AI retrieves patient preferences and suggests optimal slots
const memories = await healthcareMemory.getPatientMemories(
  "patient@email.com", 
  "preferred appointment times and providers"
);

// Use memories to filter available slots
const suggestedSlots = filterSlotsByPreferences(availableSlots, memories);
```

### **Personalized Communication**

```typescript
// Check communication preferences before sending reminders
const preferences = await healthcareMemory.getPatientMemories(
  patientId, 
  "communication preferences"
);

const preferredMethod = preferences.find(m => 
  m.text.includes("prefers email") || m.text.includes("likes SMS")
);
```

## Benefits

### **For Patients**

- ✅ **Faster Scheduling**: No need to re-enter information
- ✅ **Personalized Experience**: AI remembers preferences
- ✅ **Better Recommendations**: Based on history and preferences
- ✅ **Reduced Friction**: Streamlined return visit booking

### **For Healthcare Providers**

- 📊 **Patient Insights**: Historical appointment patterns
- 🎯 **Improved Efficiency**: Reduced admin overhead
- 📈 **Better Outcomes**: Personalized patient engagement
- 🔄 **Continuity of Care**: Complete patient interaction history

## Next Steps

1. **Connect Real Calendar APIs**: Integrate with Google Calendar, Outlook, etc.
2. **Advanced Analytics**: Patient behavior insights from memory data
3. **Multi-language Support**: Localized memory storage
4. **Provider Recommendations**: AI-driven provider matching based on history
5. **Predictive Scheduling**: Suggest appointments before patients ask

---

**Powered by [Mem0](https://mem0.ai/) + [Vercel AI SDK](https://sdk.vercel.ai/) + Next.js 15**
