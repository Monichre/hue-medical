// Mem0 Healthcare Integration
// This file demonstrates the Mem0 integration for healthcare appointment scheduling

export interface Mem0HealthcareConfig {
  apiKey: string
  baseUrl?: string
}

export interface PatientMemory {
  id: string
  text: string
  metadata: Record<string, any>
  created_at: string
  updated_at?: string
}

export interface AppointmentMemory {
  appointmentId: string
  provider: string
  specialty: string
  date: string
  time: string
  reasonForVisit: string
  type: string
  status: 'scheduled' | 'completed' | 'cancelled' | 'rescheduled'
}

export interface PatientPreferences {
  preferredProvider?: string
  preferredSpecialty?: string
  preferredAppointmentType: 'in-person' | 'virtual' | 'either'
  preferredTimes?: string[]
  specialRequests?: string
  communicationPreference: 'email' | 'sms' | 'phone'
}

// Integration examples and usage patterns
export const mem0HealthcareExamples = {
  // Example 1: Store patient information after successful appointment booking
  storePatientAfterBooking: `
    // When an appointment is successfully booked, store patient info
    const patientId = patientInfo.email;
    await healthcareMemory.storePatientInfo(patientId, {
      fullName: "John Doe",
      dateOfBirth: "1990-01-15",
      phone: "+1234567890",
      email: "john.doe@email.com",
      isNewPatient: true,
      insuranceProvider: "Blue Cross Blue Shield"
    });
  `,

  // Example 2: Retrieve patient history for returning patients
  retrievePatientHistory: `
    // Check if patient has previous appointments
    const memories = await healthcareMemory.getPatientMemories(
      "john.doe@email.com", 
      "previous appointments and preferences"
    );
    
    // Use memories to prefill appointment form or suggest providers
    const hasPreferredProvider = memories.find(m => 
      m.text.includes("prefers") || m.text.includes("likes")
    );
  `,

  // Example 3: Store patient preferences from conversation
  storePreferencesFromChat: `
    // During chat, if patient expresses preferences
    if (userMessage.includes("I prefer") || userMessage.includes("I like")) {
      await healthcareMemory.storePatientPreferences(patientId, {
        preferredProvider: extractedProvider,
        preferredAppointmentType: "virtual",
        communicationPreference: "email",
        specialRequests: "Needs interpreter services"
      });
    }
  `,

  // Example 4: Track appointment history for analytics
  trackAppointmentOutcomes: `
    // After appointment completion
    await healthcareMemory.storeAppointmentHistory(patientId, {
      appointmentId: "APPT-12345",
      provider: "Dr. Smith",
      specialty: "Cardiology", 
      date: "2024-01-15",
      time: "10:00 AM",
      reasonForVisit: "Annual checkup",
      type: "in-person",
      status: "completed"
    });
  `
}

export default {
  config: {} as Mem0HealthcareConfig,
  examples: mem0HealthcareExamples
}
