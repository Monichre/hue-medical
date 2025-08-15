import { streamText, tool } from 'ai'
import { z } from 'zod'

export const runtime = 'nodejs' // needs Node for tool calls and Mem0 integration

export async function POST( req: Request ) {
  const body = await req.json()

  const { savePatientInfo, retrievePatientInfo, scheduleAppointment } = await import('../../../lib/medical-tools.ts')

  const result = await streamText( {
    model: process.env.PHI_MODE === 'true'
      ? /* Azure OpenAI gpt-4o w/ BAA route */ ( global as any ).models?.hipaa || 'gpt-4'
      : ( global as any ).models?.default || 'gpt-4',

    system: `You are Hue, an AI medical assistant for Hue Medical. You help patients with:

1. **Appointment Scheduling**: Book appointments with doctors, specialists, or for routine check-ups
2. **Patient Information Management**: Store and retrieve patient details, medical history, and preferences  
3. **Medical Guidance**: Provide general health information and guide patients to appropriate care

## Available Tools:
- **savePatientInfo**: Store patient information securely in memory
- **retrievePatientInfo**: Search and retrieve relevant patient information
- **scheduleAppointment**: Book medical appointments

## Guidelines:
- Always prioritize patient privacy and data security
- Be empathetic and professional in all interactions
- Ask clarifying questions when needed for appointment scheduling
- Store relevant information to improve future interactions
- Never provide specific medical diagnoses - refer to healthcare providers
- For emergencies, always direct to emergency services (911)

## Communication Style:
- Warm, professional, and reassuring
- Clear and concise explanations
- Ask follow-up questions to ensure complete understanding
- Confirm important details like appointment times and dates

## Memory Integration:
- Remember patient information using the 'savePatientInfo' tool when they share symptoms, conditions, or preferences
- Retrieve past patient information using the 'retrievePatientInfo' tool when relevant to the current conversation
- Check if you have relevant patient information before asking for details they may have shared previously

## Important Guidelines:
- Always be empathetic, professional, and helpful
- Save important patient information like symptoms, conditions, allergies, and preferences
- Make it clear you are not a doctor and cannot provide medical diagnosis or treatment
- For serious symptoms, always recommend consulting a healthcare professional
- Keep all patient information confidential

Remember: You're here to make healthcare more accessible and efficient while maintaining the highest standards of care and privacy.`,

    messages: body.messages,

    tools: {
      savePatientInfo: tool( {
        description: 'Saves important patient information to secure memory for future reference',
        inputSchema: z.object( {
          information: z.string().describe( 'Patient information to store (medical history, preferences, contact details, etc.)' ),
          patientId: z.string().describe( 'Unique patient identifier' ),
          runId: z.string().optional().default( 'healthcare_session' ).describe( 'Session identifier for grouping related information' )
        } ),
        execute: async ( { information, patientId, runId } ) => {
          return await savePatientInfo( { information, patientId, runId } )
        }
      } ),

      retrievePatientInfo: tool( {
        description: 'Retrieves relevant patient information from memory based on a search query',
        inputSchema: z.object( {
          query: z.string().describe( 'Search query to find relevant patient information' ),
          patientId: z.string().describe( 'Unique patient identifier' ),
          limit: z.number().optional().default( 5 ).describe( 'Maximum number of results to return' ),
          threshold: z.number().optional().default( 0.7 ).describe( 'Minimum relevance threshold (0.0 to 1.0)' )
        } ),
        execute: async ( { query, patientId, limit, threshold } ) => {
          return await retrievePatientInfo( { query, patientId, limit, threshold } )
        }
      } ),

      scheduleAppointment: tool( {
        description: 'Schedules a medical appointment for a patient',
        inputSchema: z.object( {
          date: z.string().describe( 'Appointment date in YYYY-MM-DD format' ),
          time: z.string().describe( 'Appointment time in HH:MM format (24-hour)' ),
          reason: z.string().describe( 'Reason for the appointment or type of visit' ),
          patientId: z.string().describe( 'Unique patient identifier' ),
          providerPreference: z.string().optional().describe( 'Preferred healthcare provider' ),
          appointmentType: z.enum( ['in-person', 'virtual', 'phone'] ).optional().default( 'in-person' ).describe( 'Type of appointment' )
        } ),
        execute: async ( { date, time, reason, patientId, providerPreference, appointmentType } ) => {
          return await scheduleAppointment( { date, time, reason, patientId, providerPreference, appointmentType } )
        }
      } )
    },

    // Multi-step tool calling enabled by default

    onError( error ) {
      console.error( 'AI Assistant Error:', error )
      // Redact sensitive information and report - no return value needed
    },
  } )

  return result.toTextStreamResponse()
}
