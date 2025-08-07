import { healthcareMemory } from '@/lib/mem0'

/**
 * Medical Tools for Hue Medical AI Assistant
 * Simplified functions that work with Vercel AI SDK v5
 */

export interface PatientMemory {
  memory: string
  metadata?: Record<string, any>
  timestamp?: string
}

export interface AppointmentResult {
  appointmentId: string
  confirmation: string
  date: string
  time: string
  reason: string
  status: 'scheduled' | 'pending' | 'confirmed'
}

/**
 * Save patient information to secure memory
 */
export async function savePatientInfo( params: {
  information: string
  patientId: string
  runId?: string
} ): Promise<{ success: boolean; message: string; memoryId?: string }> {
  try {
    const { information, patientId, runId = 'healthcare_session' } = params

    const messages = [{
      role: 'user' as const,
      content: information
    }]

    const response = await healthcareMemory.memoryClient.add( messages, {
      user_id: patientId,
      run_id: runId,
      metadata: {
        type: 'patient_information',
        timestamp: new Date().toISOString(),
        source: 'ai_assistant'
      }
    } )

    return {
      success: true,
      message: 'Patient information saved successfully',
      memoryId: 'generated' // Simplified for now since response structure varies
    }
  } catch ( error ) {
    console.error( 'Error saving patient info:', error )
    throw new Error( 'Failed to save patient information. Please try again.' )
  }
}

/**
 * Retrieve relevant patient information from memory
 */
export async function retrievePatientInfo( params: {
  query: string
  patientId: string
  limit?: number
  threshold?: number
} ): Promise<{ memories: PatientMemory[]; count: number }> {
  try {
    const { query, patientId, limit = 5, threshold = 0.7 } = params

    const results = await healthcareMemory.getPatientMemories( patientId, query )

    if ( results && typeof results === 'object' ) {
      const resultData = results as any
      let memories: PatientMemory[] = []

      // Handle different Mem0 response formats
      if ( resultData.results && Array.isArray( resultData.results ) ) {
        memories = resultData.results
          .slice( 0, limit )
          .map( ( result: any ) => ( {
            memory: result.memory || result.text || result.content || JSON.stringify( result ),
            metadata: result.metadata || {},
            timestamp: result.created_at || result.timestamp
          } ) )
          .filter( ( memory: PatientMemory ) => memory.memory )
      } else if ( Array.isArray( resultData ) ) {
        memories = resultData
          .slice( 0, limit )
          .map( ( result: any ) => ( {
            memory: result.memory || result.text || result.content || JSON.stringify( result ),
            metadata: result.metadata || {},
            timestamp: result.created_at || result.timestamp
          } ) )
          .filter( ( memory: PatientMemory ) => memory.memory )
      }

      return {
        memories,
        count: memories.length
      }
    }

    return { memories: [], count: 0 }
  } catch ( error ) {
    console.error( 'Error retrieving patient info:', error )
    throw new Error( 'Failed to retrieve patient information. Please try again.' )
  }
}

/**
 * Schedule a medical appointment
 */
export async function scheduleAppointment( params: {
  date: string
  time: string
  reason: string
  patientId: string
  providerPreference?: string
  appointmentType?: 'in-person' | 'virtual' | 'phone'
} ): Promise<AppointmentResult> {
  try {
    const {
      date,
      time,
      reason,
      patientId,
      providerPreference,
      appointmentType = 'in-person'
    } = params

    // Validate date format
    const appointmentDate = new Date( `${date}T${time}:00` )
    if ( isNaN( appointmentDate.getTime() ) ) {
      throw new Error( 'Invalid date or time format' )
    }

    // Check if appointment is in the future
    const now = new Date()
    if ( appointmentDate <= now ) {
      throw new Error( 'Appointment must be scheduled for a future date and time' )
    }

    // Generate unique appointment ID
    const timestamp = Date.now()
    const hash = Math.abs( ( date + time + patientId ).split( '' ).reduce( ( a, b ) => {
      a = ( ( a << 5 ) - a ) + b.charCodeAt( 0 )
      return a & a
    }, 0 ) )
    const appointmentId = `APT-${hash % 10000}-${timestamp % 1000}`

    const appointmentData = {
      appointmentId,
      date,
      time,
      reason,
      patientId,
      providerPreference,
      appointmentType,
      status: 'scheduled' as const,
      createdAt: new Date().toISOString()
    }

    // Store appointment in patient memory
    try {
      await healthcareMemory.storeAppointmentHistory( patientId, {
        appointmentId,
        provider: providerPreference || 'Hue Medical',
        specialty: determineSpecialty( reason ),
        date,
        time,
        reasonForVisit: reason,
        type: appointmentType,
        status: 'scheduled'
      } )
    } catch ( memoryError ) {
      console.warn( 'Failed to store appointment in memory:', memoryError )
      // Continue with scheduling even if memory storage fails
    }

    // Store appointment details in memory for future reference
    try {
      await savePatientInfo( {
        information: `Appointment scheduled: ${appointmentId} on ${date} at ${time} for ${reason}. Type: ${appointmentType}${providerPreference ? `, Provider: ${providerPreference}` : ''}.`,
        patientId,
        runId: 'appointment_scheduling'
      } )
    } catch ( infoError ) {
      console.warn( 'Failed to store appointment info:', infoError )
    }

    const result: AppointmentResult = {
      appointmentId,
      confirmation: `Appointment scheduled for ${formatDate( date )} at ${formatTime( time )} for ${reason}`,
      date,
      time,
      reason,
      status: 'scheduled'
    }

    return result
  } catch ( error ) {
    console.error( 'Error scheduling appointment:', error )
    if ( error instanceof Error ) {
      throw error
    }
    throw new Error( 'Failed to schedule appointment. Please try again.' )
  }
}

/**
 * Helper function to determine medical specialty based on reason
 */
function determineSpecialty( reason: string ): string {
  const reasonLower = reason.toLowerCase()

  if ( reasonLower.includes( 'heart' ) || reasonLower.includes( 'cardiac' ) ) {
    return 'Cardiology'
  } else if ( reasonLower.includes( 'skin' ) || reasonLower.includes( 'dermat' ) ) {
    return 'Dermatology'
  } else if ( reasonLower.includes( 'eye' ) || reasonLower.includes( 'vision' ) ) {
    return 'Ophthalmology'
  } else if ( reasonLower.includes( 'mental' ) || reasonLower.includes( 'therapy' ) ) {
    return 'Mental Health'
  } else if ( reasonLower.includes( 'child' ) || reasonLower.includes( 'pediatric' ) ) {
    return 'Pediatrics'
  } else if ( reasonLower.includes( 'women' ) || reasonLower.includes( 'gynec' ) ) {
    return 'Gynecology'
  } else if ( reasonLower.includes( 'bone' ) || reasonLower.includes( 'joint' ) || reasonLower.includes( 'orthopedic' ) ) {
    return 'Orthopedics'
  } else {
    return 'General Practice'
  }
}

/**
 * Helper function to format date for display
 */
function formatDate( dateString: string ): string {
  try {
    const date = new Date( dateString )
    return date.toLocaleDateString( 'en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    } )
  } catch {
    return dateString
  }
}

/**
 * Helper function to format time for display
 */
function formatTime( timeString: string ): string {
  try {
    const [hours, minutes] = timeString.split( ':' )
    const date = new Date()
    date.setHours( parseInt( hours ), parseInt( minutes ) )

    return date.toLocaleTimeString( 'en-US', {
      hour: 'numeric',
      minute: '2-digit',
      hour12: true
    } )
  } catch {
    return timeString
  }
}
