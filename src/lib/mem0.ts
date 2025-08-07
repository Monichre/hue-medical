// @ts-ignore - Bypassing TypeScript issues with mem0ai package types
import MemoryClient from 'mem0ai'


export const mem0Client = new MemoryClient( {
  apiKey: process.env.MEM0_API_KEY!
} )

// Healthcare-specific memory operations
export class HealthcareMemoryService {
  private client: MemoryClient

  constructor() {
    this.client = mem0Client
  }

  // Public getter for client access (for tools that need direct access)
  get memoryClient(): MemoryClient {
    return this.client
  }

  // Store patient information securely
  async storePatientInfo( patientId: string, patientInfo: {
    fullName: string
    dateOfBirth: string
    phone: string
    email: string
    address?: string
    isNewPatient: boolean
    insuranceProvider?: string
    emergencyContact?: string
  } ) {
    try {
      const messages = [{
        role: "user" as const,
        content: `Patient information for ${patientInfo.fullName}: DOB ${patientInfo.dateOfBirth}, Phone ${patientInfo.phone}, Email ${patientInfo.email}${patientInfo.address ? `, Address ${patientInfo.address}` : ''}${patientInfo.insuranceProvider ? `, Insurance ${patientInfo.insuranceProvider}` : ''}${patientInfo.emergencyContact ? `, Emergency Contact ${patientInfo.emergencyContact}` : ''}. Patient status: ${patientInfo.isNewPatient ? 'New' : 'Existing'} patient.`
      }]

      const result = await this.client.add( messages, {
        user_id: patientId,
        metadata: { type: 'patient_info', ...patientInfo }
      } )
      return result
    } catch ( error ) {
      console.error( 'Error storing patient info:', error )
      throw error
    }
  }

  // Store appointment history
  async storeAppointmentHistory( patientId: string, appointment: {
    appointmentId: string
    provider: string
    specialty: string
    date: string
    time: string
    reasonForVisit: string
    type: string
    status: 'scheduled' | 'completed' | 'cancelled' | 'rescheduled'
  } ) {
    try {
      const messages = [{
        role: "user" as const,
        content: `Appointment ${appointment.appointmentId} with ${appointment.provider} (${appointment.specialty}) on ${appointment.date} at ${appointment.time} for ${appointment.reasonForVisit}. Type: ${appointment.type}. Status: ${appointment.status}.`
      }]

      const result = await this.client.add( messages, {
        user_id: patientId,
        metadata: {
          appointment_type: 'appointment_history',
          ...appointment
        }
      } )
      return result
    } catch ( error ) {
      console.error( 'Error storing appointment history:', error )
      throw error
    }
  }

  // Store patient preferences
  async storePatientPreferences( patientId: string, preferences: {
    preferredProvider?: string
    preferredSpecialty?: string
    preferredAppointmentType: 'in-person' | 'virtual' | 'either'
    preferredTimes?: string[]
    specialRequests?: string
    communicationPreference: 'email' | 'sms' | 'phone'
  } ) {
    try {
      const messages = [{
        role: "user" as const,
        content: `Patient preferences: ${preferences.preferredProvider ? `Prefers ${preferences.preferredProvider}` : ''}${preferences.preferredSpecialty ? `, Specialty ${preferences.preferredSpecialty}` : ''}. Appointment type preference: ${preferences.preferredAppointmentType}${preferences.preferredTimes ? `, Preferred times ${preferences.preferredTimes.join( ', ' )}` : ''}${preferences.specialRequests ? `, Special requests: ${preferences.specialRequests}` : ''}. Communication preference: ${preferences.communicationPreference}.`
      }]

      const result = await this.client.add( messages, {
        user_id: patientId,
        metadata: {
          preference_type: 'patient_preferences',
          ...preferences
        }
      } )
      return result
    } catch ( error ) {
      console.error( 'Error storing patient preferences:', error )
      throw error
    }
  }

  // Retrieve patient memories
  async getPatientMemories( patientId: string, query?: string ) {
    try {
      const result = await this.client.search(
        query || `patient information and history for patient ${patientId}`,
        {
          user_id: patientId,
          version: "v2",
          filters: {
            AND: [{ user_id: patientId }]
          }
        }
      )
      return result
    } catch ( error ) {
      console.error( 'Error retrieving patient memories:', error )
      throw error
    }
  }

  // Update patient information
  async updatePatientInfo( memoryId: string, updates: Record<string, any> ) {
    try {
      // Note: Update method implementation depends on Mem0 API version
      // For now, we'll add a new memory instead of updating
      const messages = [{
        role: "user" as const,
        content: `Updated patient information: ${Object.entries( updates ).map( ( [key, value] ) => `${key}: ${value}` ).join( ', ' )}`
      }]

      // @ts-ignore - Temporary workaround for mem0ai typing issues
      const result = await this.client.add( messages, {
        metadata: { type: 'patient_update', originalMemoryId: memoryId, ...updates }
      } )
      return result
    } catch ( error ) {
      console.error( 'Error updating patient info:', error )
      throw error
    }
  }

  // Delete patient memories (for privacy compliance)
  async deletePatientMemories( patientId: string ) {
    try {
      const result = await this.client.deleteAll( { user_id: patientId } )
      return result
    } catch ( error ) {
      console.error( 'Error deleting patient memories:', error )
      throw error
    }
  }
}

export const healthcareMemory = new HealthcareMemoryService()
