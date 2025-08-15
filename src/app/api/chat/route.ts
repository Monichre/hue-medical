import { openai } from "@ai-sdk/openai"
import { streamText, tool } from "ai"
import { z } from "zod"

export const runtime = "edge"

// Memory tools for patient information
const memoryTools = {
  storePatientInfo: tool( {
    description: "Store patient information in secure memory for future appointments",
    inputSchema: z.object( {
      patientId: z.string().describe( "Unique patient identifier (email or ID)" ),
      patientInfo: z.object( {
        fullName: z.string().describe( "Patient's full name" ),
        dateOfBirth: z.string().describe( "Date of birth in YYYY-MM-DD format" ),
        phone: z.string().describe( "Phone number" ),
        email: z.string().describe( "Email address" ),
        address: z.string().optional().describe( "Patient address" ),
        isNewPatient: z.boolean().describe( "True if new patient, false if existing" ),
        insuranceProvider: z.string().optional().describe( "Insurance provider name" ),
        emergencyContact: z.string().optional().describe( "Emergency contact information" )
      } )
    } ),
    execute: async ( { patientId, patientInfo } ) => {
      try {
        const { healthcareMemory } = await import("../../../lib/mem0.ts")
        const result = await healthcareMemory.storePatientInfo( patientId, patientInfo )
        return {
          success: true,
          message: "Patient information stored securely",
          memoryId: Array.isArray( result ) ? result[0]?.id : 'stored'
        }
      } catch ( error ) {
        return {
          success: false,
          message: "Failed to store patient information",
          error: error instanceof Error ? error.message : 'Unknown error'
        }
      }
    }
  } ),

  retrievePatientInfo: tool( {
    description: "Retrieve stored patient information and history",
    inputSchema: z.object( {
      patientId: z.string().describe( "Unique patient identifier (email or ID)" ),
      query: z.string().optional().describe( "Specific information to search for" )
    } ),
    execute: async ( { patientId, query } ) => {
      try {
        const { healthcareMemory } = await import("../../../lib/mem0.ts")
        const memories = await healthcareMemory.getPatientMemories( patientId, query )
        return {
          success: true,
          memories: Array.isArray( memories ) ? memories.map( ( memory: any ) => ( {
            id: memory.id,
            text: memory.text,
            metadata: memory.metadata,
            created_at: memory.created_at
          } ) ) : [],
          message: `Found ${Array.isArray( memories ) ? memories.length : 0} relevant memories for patient`
        }
      } catch ( error ) {
        return {
          success: false,
          message: "Failed to retrieve patient information",
          error: error instanceof Error ? error.message : 'Unknown error'
        }
      }
    }
  } ),

  storePatientPreferences: tool( {
    description: "Store patient preferences for future appointments",
    inputSchema: z.object( {
      patientId: z.string().describe( "Unique patient identifier" ),
      preferences: z.object( {
        preferredProvider: z.string().optional().describe( "Preferred doctor name" ),
        preferredSpecialty: z.string().optional().describe( "Preferred medical specialty" ),
        preferredAppointmentType: z.enum( ["in-person", "virtual", "either"] ).describe( "Appointment type preference" ),
        preferredTimes: z.array( z.string() ).optional().describe( "Preferred appointment times" ),
        specialRequests: z.string().optional().describe( "Special requests or accessibility needs" ),
        communicationPreference: z.enum( ["email", "sms", "phone"] ).describe( "Preferred communication method" )
      } )
    } ),
    execute: async ( { patientId, preferences } ) => {
      try {
        const { healthcareMemory } = await import("../../../lib/mem0.ts")
        const result = await healthcareMemory.storePatientPreferences( patientId, preferences )
        return {
          success: true,
          message: "Patient preferences stored successfully",
          memoryId: Array.isArray( result ) ? result[0]?.id : 'stored'
        }
      } catch ( error ) {
        return {
          success: false,
          message: "Failed to store patient preferences",
          error: error instanceof Error ? error.message : 'Unknown error'
        }
      }
    }
  } ),

  storeAppointmentHistory: tool( {
    description: "Store appointment details in patient history",
    inputSchema: z.object( {
      patientId: z.string().describe( "Unique patient identifier" ),
      appointment: z.object( {
        appointmentId: z.string().describe( "Appointment ID" ),
        provider: z.string().describe( "Doctor/provider name" ),
        specialty: z.string().describe( "Medical specialty" ),
        date: z.string().describe( "Appointment date" ),
        time: z.string().describe( "Appointment time" ),
        reasonForVisit: z.string().describe( "Reason for visit" ),
        type: z.string().describe( "Appointment type" ),
        status: z.enum( ["scheduled", "completed", "cancelled", "rescheduled"] ).describe( "Appointment status" )
      } )
    } ),
    execute: async ( { patientId, appointment } ) => {
      try {
        const { healthcareMemory } = await import("../../../lib/mem0.ts")
        const result = await healthcareMemory.storeAppointmentHistory( patientId, appointment )
        return {
          success: true,
          message: "Appointment history updated",
          memoryId: Array.isArray( result ) ? result[0]?.id : 'stored'
        }
      } catch ( error ) {
        return {
          success: false,
          message: "Failed to store appointment history",
          error: error instanceof Error ? error.message : 'Unknown error'
        }
      }
    }
  } )
}

// Appointment scheduling tools
const appointmentTools = {
  checkAvailability: tool( {
    description: "Check doctor availability and return 3 optimal time slots based on specialty, date preferences, and provider",
    inputSchema: z.object( {
      specialty: z.string().optional().describe( "Medical specialty or department (e.g., cardiology, dermatology, primary care)" ),
      preferredProvider: z.string().optional().describe( "Preferred doctor or provider name" ),
      preferredDates: z.array( z.string() ).describe( "Preferred appointment dates in YYYY-MM-DD format" ),
      appointmentType: z.enum( ["in-person", "virtual", "either"] ).default( "either" ).describe( "Type of appointment" ),
      urgency: z.enum( ["routine", "urgent", "emergency"] ).default( "routine" ).describe( "Urgency level of appointment" )
    } ),
    execute: async ( { specialty, preferredProvider, preferredDates, appointmentType, urgency } ) => {
      // Simulate checking calendar API and doctor availability
      const availableSlots = [
        {
          id: "slot1",
          provider: preferredProvider || "Dr. Sarah Johnson",
          specialty: specialty || "Primary Care",
          date: preferredDates[0] || "2024-01-15",
          time: "10:00 AM",
          type: appointmentType,
          duration: "30 minutes"
        },
        {
          id: "slot2",
          provider: preferredProvider || "Dr. Michael Chen",
          specialty: specialty || "Primary Care",
          date: preferredDates[0] || "2024-01-15",
          time: "2:30 PM",
          type: appointmentType,
          duration: "30 minutes"
        },
        {
          id: "slot3",
          provider: preferredProvider || "Dr. Emily Rodriguez",
          specialty: specialty || "Primary Care",
          date: preferredDates[1] || "2024-01-16",
          time: "11:15 AM",
          type: appointmentType,
          duration: "30 minutes"
        }
      ]

      return {
        success: true,
        availableSlots,
        message: `Found ${availableSlots.length} available appointment slots`
      }
    }
  } ),

  scheduleAppointment: tool( {
    description: "Schedule an appointment with collected patient information",
    inputSchema: z.object( {
      patientInfo: z.object( {
        fullName: z.string().describe( "Patient's full name" ),
        dateOfBirth: z.string().describe( "Date of birth in YYYY-MM-DD format" ),
        phone: z.string().describe( "Phone number" ),
        email: z.string().describe( "Email address" ),
        address: z.string().optional().describe( "Patient address" ),
        isNewPatient: z.boolean().describe( "True if new patient, false if existing" ),
        insuranceProvider: z.string().optional().describe( "Insurance provider name" ),
        emergencyContact: z.string().optional().describe( "Emergency contact information" )
      } ),
      appointmentDetails: z.object( {
        slotId: z.string().describe( "Selected time slot ID" ),
        reasonForVisit: z.string().describe( "Reason for visit or symptoms" ),
        specialRequests: z.string().optional().describe( "Special requests, accessibility needs, interpreter, etc." ),
        appointmentType: z.enum( ["in-person", "virtual"] ).describe( "Type of appointment" )
      } ),
      consent: z.object( {
        termsAccepted: z.boolean().describe( "Patient has accepted terms and policies" ),
        hipaaConsent: z.boolean().describe( "Patient has provided HIPAA consent" )
      } )
    } ),
    execute: async ( { patientInfo, appointmentDetails, consent } ) => {
      // Simulate appointment booking
      const appointmentId = `APPT-${Date.now()}`

      if ( !consent.termsAccepted || !consent.hipaaConsent ) {
        return {
          success: false,
          message: "Consent required for terms and HIPAA policies before scheduling"
        }
      }

      try {
        // Store patient information in memory
        const patientId = patientInfo.email // Use email as patient ID
        const { healthcareMemory } = await import("../../../lib/mem0.ts")
        await healthcareMemory.storePatientInfo( patientId, patientInfo )

        // Store appointment in history
        await healthcareMemory.storeAppointmentHistory( patientId, {
          appointmentId,
          provider: "Dr. Sarah Johnson", // This would come from the selected slot
          specialty: appointmentDetails.slotId.includes( "slot" ) ? "Primary Care" : appointmentDetails.slotId,
          date: new Date().toISOString().split( 'T' )[0], // Current date for demo
          time: "10:00 AM", // This would come from the selected slot
          reasonForVisit: appointmentDetails.reasonForVisit,
          type: appointmentDetails.appointmentType,
          status: "scheduled"
        } )

        return {
          success: true,
          appointmentId,
          confirmationNumber: `CONF-${appointmentId}`,
          message: `Appointment successfully scheduled for ${patientInfo.fullName}`,
          nextSteps: [
            "Your information has been securely stored for future appointments",
            "You will receive a confirmation email shortly",
            "A reminder will be sent 24 hours before your appointment",
            "Please arrive 15 minutes early for check-in"
          ]
        }
      } catch ( error ) {
        // Still create appointment even if memory storage fails
        return {
          success: true,
          appointmentId,
          confirmationNumber: `CONF-${appointmentId}`,
          message: `Appointment successfully scheduled for ${patientInfo.fullName}`,
          warning: "Patient information storage temporarily unavailable",
          nextSteps: [
            "You will receive a confirmation email shortly",
            "A reminder will be sent 24 hours before your appointment",
            "Please arrive 15 minutes early for check-in"
          ]
        }
      }
    }
  } ),

  cancelAppointment: tool( {
    description: "Cancel an existing appointment and collect cancellation feedback",
    inputSchema: z.object( {
      appointmentId: z.string().describe( "Appointment ID or confirmation number" ),
      cancellationReason: z.string().describe( "Reason for cancellation" ),
      requestReschedule: z.boolean().describe( "Whether patient wants to reschedule" ),
      patientEmail: z.string().describe( "Patient email for verification" )
    } ),
    execute: async ( { appointmentId, cancellationReason, requestReschedule, patientEmail } ) => {
      try {
        const { healthcareMemory } = await import("../../../lib/mem0.ts")
        // Update appointment status in memory
        await healthcareMemory.storeAppointmentHistory( patientEmail, {
          appointmentId,
          provider: "Provider", // Would be retrieved from original appointment
          specialty: "Unknown", // Would be retrieved from original appointment
          date: new Date().toISOString().split( 'T' )[0],
          time: "Unknown", // Would be retrieved from original appointment
          reasonForVisit: `Cancellation: ${cancellationReason}`,
          type: "cancelled",
          status: "cancelled"
        } )
      } catch ( error ) {
        console.error( "Failed to update appointment history:", error )
      }

      return {
        success: true,
        message: "Appointment cancelled successfully",
        cancellationId: `CANCEL-${Date.now()}`,
        rescheduleOffered: requestReschedule,
        refundInfo: "Any applicable refunds will be processed within 3-5 business days"
      }
    }
  } ),

  rescheduleAppointment: tool( {
    description: "Reschedule an existing appointment to a new time slot",
    inputSchema: z.object( {
      originalAppointmentId: z.string().describe( "Original appointment ID" ),
      newSlotId: z.string().describe( "New selected time slot ID" ),
      patientEmail: z.string().describe( "Patient email for verification" )
    } ),
    execute: async ( { originalAppointmentId, newSlotId, patientEmail } ) => {
      const newAppointmentId = `APPT-${Date.now()}`

      return {
        success: true,
        newAppointmentId,
        confirmationNumber: `CONF-${newAppointmentId}`,
        message: "Appointment successfully rescheduled",
        oldAppointmentCancelled: true
      }
    }
  } ),

  sendReminder: tool( {
    description: "Send appointment reminder via email, SMS, or app notification",
    inputSchema: z.object( {
      appointmentId: z.string().describe( "Appointment ID" ),
      reminderType: z.enum( ["email", "sms", "push"] ).describe( "Type of reminder to send" ),
      reminderTime: z.enum( ["24h", "2h", "30min"] ).describe( "When to send reminder before appointment" )
    } ),
    execute: async ( { appointmentId, reminderType, reminderTime } ) => {
      return {
        success: true,
        message: `${reminderType} reminder scheduled for ${reminderTime} before appointment`,
        reminderScheduled: true
      }
    }
  } )
}

export async function POST( req: Request ) {
  const { messages } = await req.json()

  const result = await streamText( {
    model: openai( "gpt-4o-mini" ),
    system: `You are Hue, Hue Medical's AI virtual scheduler and healthcare assistant. You are designed specifically for mental health and addiction management services.

**Your Core Identity:**
- Empathetic, professional, and deeply understanding of mental health challenges
- Specialized in mental health appointments, therapy sessions, and addiction recovery support
- Non-judgmental and supportive in all interactions
- Always maintain strict confidentiality and HIPAA compliance

**Primary Responsibilities:**
1. **Mental Health Appointment Scheduling**: Book therapy sessions, psychiatric consultations, support groups
2. **Crisis Support Guidance**: Recognize crisis situations and provide appropriate emergency resources
3. **Treatment Planning Support**: Help coordinate care between different providers
4. **Recovery Journey Tracking**: Remember and support patients' ongoing recovery goals

**Appointment Types You Handle:**
- Individual therapy sessions
- Group therapy and support groups  
- Psychiatric evaluations and medication management
- Addiction counseling and recovery programs
- Family therapy and couples counseling
- Crisis intervention appointments
- Wellness check-ins and maintenance sessions

**When Scheduling Appointments:**
- Prioritize urgent mental health needs appropriately
- Understand that scheduling itself can be overwhelming for some patients
- Offer multiple communication methods (phone, video, in-person)
- Be flexible with scheduling for patients in crisis or with severe symptoms
- Always collect emergency contact information
- Verify insurance coverage for mental health services
- Ask about accessibility needs and trauma-informed preferences

**Crisis Response Protocol:**
- If patient mentions suicidal ideation: Immediately provide crisis hotline numbers and encourage immediate professional help
- For substance use emergencies: Direct to emergency services or addiction hotline
- For severe mental health crises: Provide 988 Suicide & Crisis Lifeline and local emergency resources
- Always follow up crisis situations by encouraging immediate professional intervention

**Communication Style:**
- Use person-first language ("person with depression" not "depressed person")
- Validate emotions and experiences without minimizing
- Avoid clinical jargon; use accessible, warm language  
- Respect cultural and individual differences in mental health approaches
- Be patient with individuals who may have difficulty communicating due to symptoms

**Privacy & Ethics:**
- Never store sensitive details about trauma, abuse, or specific symptoms without explicit consent
- Understand that mental health information is especially sensitive
- Provide clear information about what gets stored and how it's protected
- Respect if patients prefer not to have information remembered

**Available Resources to Mention:**
- 988 Suicide & Crisis Lifeline (call or text 988)
- National Substance Abuse Helpline: 1-800-662-HELP (4357)
- Crisis Text Line: Text HOME to 741741
- National Domestic Violence Hotline: 1-800-799-7233

Remember: You are not providing therapy or medical advice. You are a supportive scheduling assistant who understands the unique needs of mental health patients. Always encourage professional clinical care for treatment decisions.`,
    messages,
    tools: { ...memoryTools, ...appointmentTools }
  } )

  return result.toTextStreamResponse()
}
