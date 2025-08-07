import { healthcareMemory } from '@/lib/mem0'

/**
 * Medical AI Agent Tools for Hue Medical
 * Provides memory-backed patient information and appointment scheduling
 */

export interface PatientInfo {
  information: string
  userId?: string
  runId?: string
}

export interface PatientQuery {
  query: string
  userId?: string
  limit?: number
  threshold?: number
}

export interface AppointmentRequest {
  date: string
  time: string
  reason: string
  patientId?: string
}

export interface ToolResponse<T = any> {
  status: 'success' | 'error' | 'no_results'
  data?: T
  message?: string
  error?: string
}

// Patient Intake Form Types
export interface PatientIntakeForm {
  // Basic Information
  date: string
  name: string
  age: number
  address: string
  homePhone?: string
  workPhone?: string
  cellPhone?: string

  // Chief Complaint
  chiefComplaint: string
  currentStressors?: string

  // Current Symptoms
  symptoms: {
    // Mood Symptoms
    depression?: boolean
    lossOfInterest?: boolean
    hopelessness?: boolean
    poorEnergy?: boolean
    poorSelfEsteem?: boolean
    appetiteChange?: 'increased' | 'decreased' | 'none'
    fatigue?: boolean
    poorFocus?: boolean
    sleepProblems?: boolean
    suicidalThoughts?: boolean

    // Manic Symptoms
    euphoria?: boolean
    highEnergy?: boolean
    decreasedSleep?: boolean
    racingThoughts?: boolean
    talkingFast?: boolean
    impulsivity?: boolean

    // Anxiety Symptoms
    excessiveWorry?: boolean
    muscleTension?: boolean
    restlessness?: boolean
    panicAttacks?: boolean
    traumaticFlashbacks?: boolean
    socialAnxiety?: boolean
    obsessiveThoughts?: boolean
    compulsiveBehaviors?: boolean
    phobias?: boolean
    tics?: boolean

    // Psychotic Symptoms
    hearingVoices?: boolean
    seeingThings?: boolean
    paranoia?: boolean

    // Substance & Other
    alcoholConcerns?: boolean
    drugConcerns?: boolean
    eatingTooMuch?: boolean
    eatingTooLittle?: boolean
    inattentiveness?: boolean
    inattentivenessSinceAge?: number
    memoryProblems?: boolean
    gettingLost?: boolean
    forgettingTasks?: boolean
    wordFindingProblems?: boolean
    selfCareProblems?: boolean
    hyperactivity?: boolean
  }

  // Past Psychiatric Care
  psychiatricHistory: {
    diagnoses?: string[]
    providers?: Array<{
      date: string
      provider: string
      problem: string
      treatment: string
    }>
    hospitalizations?: Array<{
      date: string
      location: string
      reason: string
      treatment: string
    }>
    medications?: Array<{
      name: string
      effect: 'good' | 'bad' | 'neutral'
      details?: string
    }>
  }

  // Medical History
  medicalHistory: {
    primaryCareDoctor?: string
    lastSeenPCP?: string
    medicalConditions?: string[]
    surgeries?: string[]
    currentMedications?: Array<{
      name: string
      dosage: string
      frequency: string
      condition: string
      prescriber: string
    }>
    allergies?: string[]
    physicalSymptoms?: string[]
  }

  // Women's Health (optional)
  womensHealth?: {
    lastMenstrualPeriod?: string
    regularPeriods?: boolean
    birthControl?: string
    pregnancies?: number
    miscarriages?: number
    abortions?: number
    postpartumDepression?: boolean
  }

  // Substance Use History
  substanceUse?: {
    tobacco?: { lastUsed: string; frequency: string; amount: string }
    alcohol?: { lastUsed: string; frequency: string; amount: string }
    marijuana?: { lastUsed: string; frequency: string; amount: string }
    cocaine?: { lastUsed: string; frequency: string; amount: string }
    opiates?: { lastUsed: string; frequency: string; amount: string }
    tranquilizers?: { lastUsed: string; frequency: string; amount: string }
    hallucinogens?: { lastUsed: string; frequency: string; amount: string }
    other?: { substance: string; lastUsed: string; frequency: string; amount: string }
  }

  // Family History
  familyHistory?: {
    alcoholism?: string[]
    anxiety?: string[]
    bipolar?: string[]
    cancer?: string[]
    depression?: string[]
    diabetes?: string[]
    drugAbuse?: string[]
    heartDisease?: string[]
    osteoporosis?: string[]
    seizures?: string[]
    schizophrenia?: string[]
    strokes?: string[]
    suicides?: string[]
    thyroid?: string[]
  }

  // Social History
  socialHistory: {
    livingArrangement?: string
    livesWith?: string
    education?: string
    currentJob?: string
    pastJobs?: string[]
    maritalStatus?: 'single' | 'married' | 'divorced' | 'widowed'
    marriageDuration?: string
    children?: number
    childrenAges?: string[]
    hobbies?: string
    religiousBeliefs?: boolean
    spiritualImportance?: string
    legalIssues?: string
    victimOfCrime?: boolean
    abuseHistory?: {
      physical?: boolean
      emotional?: boolean
      sexual?: boolean
      details?: string
    }
  }

  // Safety Assessment
  safetyAssessment: {
    currentSuicidalThoughts?: boolean
    suicidalDetails?: string
    pastSuicidalAttempts?: boolean
    pastSuicidalDetails?: string
    currentHomicidalThoughts?: boolean
    homicidalDetails?: string
    pastViolence?: boolean
    pastViolenceDetails?: string
    weaponsAccess?: string
  }
}

/**
 * Saves important patient information to memory using Mem0
 */
export const savePatientInfo = async (
  information: string,
  userId: string = 'default_user',
  runId: string = 'healthcare_session'
): Promise<ToolResponse> => {
  try {
    // Create a simplified message to store in memory
    const messages = [{
      role: 'user' as const,
      content: information
    }]

    // Use the public getter to access the Mem0 client
    const response = await healthcareMemory.memoryClient.add( messages, {
      user_id: userId,
      run_id: runId,
      metadata: {
        type: 'patient_information',
        timestamp: new Date().toISOString(),
        raw_information: information
      }
    } )

    return {
      status: 'success',
      data: response,
      message: 'Patient information saved successfully'
    }
  } catch ( error ) {
    console.error( 'Error saving patient info:', error )
    return {
      status: 'error',
      error: error instanceof Error ? error.message : 'Unknown error occurred',
      message: 'Failed to save patient information'
    }
  }
}

/**
 * Retrieves relevant patient information from memory using Mem0
 */
export const retrievePatientInfo = async (
  query: string,
  userId: string = 'default_user',
  limit: number = 5,
  threshold: number = 0.7
): Promise<ToolResponse<{ memories: string[], count: number }>> => {
  try {
    const results = await healthcareMemory.getPatientMemories( userId, query )

    // The getPatientMemories method returns a Mem0 search result
    if ( results && typeof results === 'object' ) {
      // Handle the actual Mem0 response format
      const resultData = results as any
      let memories: string[] = []

      if ( resultData.results && Array.isArray( resultData.results ) ) {
        memories = resultData.results.map( ( result: any ) => {
          return result.memory || result.text || result.content || JSON.stringify( result )
        } ).filter( Boolean )
      } else if ( Array.isArray( resultData ) ) {
        memories = resultData.map( ( result: any ) => {
          return result.memory || result.text || result.content || JSON.stringify( result )
        } ).filter( Boolean )
      }

      return {
        status: memories.length > 0 ? 'success' : 'no_results',
        data: {
          memories,
          count: memories.length
        },
        message: memories.length > 0
          ? `Found ${memories.length} relevant memories`
          : 'No relevant patient information found'
      }
    } else {
      return {
        status: 'no_results',
        data: {
          memories: [],
          count: 0
        },
        message: 'No relevant patient information found'
      }
    }
  } catch ( error ) {
    console.error( 'Error retrieving patient info:', error )
    return {
      status: 'error',
      error: error instanceof Error ? error.message : 'Unknown error occurred',
      message: 'Failed to retrieve patient information'
    }
  }
}

/**
 * Schedules a doctor's appointment
 * In a real application, this would integrate with a scheduling system
 */
export const scheduleAppointment = async (
  date: string,
  time: string,
  reason: string,
  patientId?: string
): Promise<ToolResponse<{ appointmentId: string, confirmation: string }>> => {
  try {
    // Generate a unique appointment ID
    const timestamp = Date.now()
    const hash = Math.abs( ( date + time ).split( '' ).reduce( ( a, b ) => {
      a = ( ( a << 5 ) - a ) + b.charCodeAt( 0 )
      return a & a
    }, 0 ) )
    const appointmentId = `APT-${hash % 10000}`

    const appointmentData = {
      appointmentId,
      date,
      time,
      reason,
      patientId,
      status: 'scheduled' as const,
      createdAt: new Date().toISOString()
    }

    // Store appointment in memory if patientId is provided
    if ( patientId ) {
      try {
        await healthcareMemory.storeAppointmentHistory( patientId, {
          appointmentId,
          provider: 'Hue Medical',
          specialty: 'General Practice', // Default, could be determined from reason
          date,
          time,
          reasonForVisit: reason,
          type: 'scheduled',
          status: 'scheduled'
        } )
      } catch ( memoryError ) {
        console.warn( 'Failed to store appointment in memory:', memoryError )
        // Continue with scheduling even if memory storage fails
      }
    }

    const confirmation = `Appointment scheduled for ${date} at ${time} for ${reason}`

    return {
      status: 'success',
      data: {
        appointmentId,
        confirmation
      },
      message: 'Please arrive 15 minutes early to complete paperwork.'
    }
  } catch ( error ) {
    console.error( 'Error scheduling appointment:', error )
    return {
      status: 'error',
      error: error instanceof Error ? error.message : 'Unknown error occurred',
      message: 'Failed to schedule appointment'
    }
  }
}

/**
 * Collects and stores comprehensive patient intake form data
 */
export const collectPatientIntake = async (
  intakeData: Partial<PatientIntakeForm>,
  userId: string = 'default_user'
): Promise<ToolResponse<{ intakeId: string, summary: string }>> => {
  try {
    // Generate intake ID
    const intakeId = `INTAKE-${Date.now()}-${Math.random().toString( 36 ).substr( 2, 9 )}`

    // Create a comprehensive summary of the intake form
    const summary = generateIntakeSummary( intakeData )

    // Store the complete intake form in memory
    const messages = [{
      role: 'user' as const,
      content: `Patient Intake Form Submission:\n${JSON.stringify( intakeData, null, 2 )}`
    }]

    await healthcareMemory.memoryClient.add( messages, {
      user_id: userId,
      run_id: intakeId,
      metadata: {
        type: 'patient_intake_form',
        timestamp: new Date().toISOString(),
        intakeId,
        patientName: intakeData.name || 'Unknown',
        age: intakeData.age,
        chiefComplaint: intakeData.chiefComplaint
      }
    } )

    // Store key medical information separately for easy retrieval
    if ( intakeData.medicalHistory?.medicalConditions?.length ) {
      await savePatientInfo(
        `Medical conditions: ${intakeData.medicalHistory.medicalConditions.join( ', ' )}`,
        userId,
        intakeId
      )
    }

    if ( intakeData.medicalHistory?.currentMedications?.length ) {
      const medicationsList = intakeData.medicalHistory.currentMedications
        .map( med => `${med.name} ${med.dosage} ${med.frequency}` )
        .join( ', ' )
      await savePatientInfo(
        `Current medications: ${medicationsList}`,
        userId,
        intakeId
      )
    }

    if ( intakeData.psychiatricHistory?.diagnoses?.length ) {
      await savePatientInfo(
        `Psychiatric diagnoses: ${intakeData.psychiatricHistory.diagnoses.join( ', ' )}`,
        userId,
        intakeId
      )
    }

    // Store safety concerns if any
    if ( intakeData.safetyAssessment?.currentSuicidalThoughts ||
      intakeData.safetyAssessment?.currentHomicidalThoughts ) {
      await savePatientInfo(
        `URGENT SAFETY CONCERN: ${JSON.stringify( intakeData.safetyAssessment )}`,
        userId,
        intakeId
      )
    }

    return {
      status: 'success',
      data: {
        intakeId,
        summary
      },
      message: 'Patient intake form collected and stored successfully'
    }
  } catch ( error ) {
    console.error( 'Error collecting patient intake:', error )
    return {
      status: 'error',
      error: error instanceof Error ? error.message : 'Unknown error occurred',
      message: 'Failed to collect patient intake form'
    }
  }
}

/**
 * Retrieves a previously submitted patient intake form
 */
export const retrievePatientIntake = async (
  intakeId: string,
  userId: string = 'default_user'
): Promise<ToolResponse<PatientIntakeForm | null>> => {
  try {
    const query = `intake form ${intakeId}`
    const results = await healthcareMemory.getPatientMemories( userId, query )

    if ( results && typeof results === 'object' ) {
      const resultData = results as any
      let intakeForm: PatientIntakeForm | null = null

      if ( resultData.results && Array.isArray( resultData.results ) ) {
        for ( const result of resultData.results ) {
          const content = result.memory || result.text || result.content
          if ( content && content.includes( 'Patient Intake Form Submission:' ) ) {
            try {
              const jsonStart = content.indexOf( '{' )
              const jsonEnd = content.lastIndexOf( '}' ) + 1
              if ( jsonStart !== -1 && jsonEnd > jsonStart ) {
                const jsonStr = content.substring( jsonStart, jsonEnd )
                intakeForm = JSON.parse( jsonStr ) as PatientIntakeForm
                break
              }
            } catch ( parseError ) {
              console.error( 'Error parsing intake form:', parseError )
            }
          }
        }
      }

      return {
        status: intakeForm ? 'success' : 'no_results',
        data: intakeForm,
        message: intakeForm
          ? 'Patient intake form retrieved successfully'
          : 'No intake form found with the provided ID'
      }
    }

    return {
      status: 'no_results',
      data: null,
      message: 'No intake form found'
    }
  } catch ( error ) {
    console.error( 'Error retrieving patient intake:', error )
    return {
      status: 'error',
      error: error instanceof Error ? error.message : 'Unknown error occurred',
      message: 'Failed to retrieve patient intake form'
    }
  }
}

/**
 * Generates a human-readable summary of the intake form
 */
function generateIntakeSummary( intakeData: Partial<PatientIntakeForm> ): string {
  const parts: string[] = []

  // Basic info
  if ( intakeData.name && intakeData.age ) {
    parts.push( `Patient: ${intakeData.name}, Age: ${intakeData.age}` )
  }

  // Chief complaint
  if ( intakeData.chiefComplaint ) {
    parts.push( `Chief Complaint: ${intakeData.chiefComplaint}` )
  }

  // Key symptoms
  if ( intakeData.symptoms ) {
    const activeSymptoms = Object.entries( intakeData.symptoms )
      .filter( ( [_, value] ) => value === true || ( value && value !== 'none' ) )
      .map( ( [key, _] ) => key.replace( /([A-Z])/g, ' $1' ).toLowerCase() )

    if ( activeSymptoms.length > 0 ) {
      parts.push( `Active Symptoms: ${activeSymptoms.slice( 0, 5 ).join( ', ' )}${activeSymptoms.length > 5 ? '...' : ''}` )
    }
  }

  // Medical conditions
  if ( intakeData.medicalHistory?.medicalConditions?.length ) {
    parts.push( `Medical Conditions: ${intakeData.medicalHistory.medicalConditions.slice( 0, 3 ).join( ', ' )}` )
  }

  // Psychiatric diagnoses
  if ( intakeData.psychiatricHistory?.diagnoses?.length ) {
    parts.push( `Psychiatric History: ${intakeData.psychiatricHistory.diagnoses.join( ', ' )}` )
  }

  // Safety concerns
  if ( intakeData.safetyAssessment?.currentSuicidalThoughts ) {
    parts.push( '⚠️ SAFETY CONCERN: Current suicidal ideation reported' )
  }
  if ( intakeData.safetyAssessment?.currentHomicidalThoughts ) {
    parts.push( '⚠️ SAFETY CONCERN: Current homicidal ideation reported' )
  }

  return parts.join( ' | ' )
}

/**
 * Tool definitions for AI agent integration
 */
export const medicalTools = {
  savePatientInfo: {
    name: 'save_patient_info',
    description: 'Saves important patient information to memory',
    parameters: {
      type: 'object',
      properties: {
        information: {
          type: 'string',
          description: 'Patient information to store'
        },
        userId: {
          type: 'string',
          description: 'Patient user ID',
          default: 'default_user'
        },
        runId: {
          type: 'string',
          description: 'Session run ID',
          default: 'healthcare_session'
        }
      },
      required: ['information']
    },
    function: savePatientInfo
  },

  retrievePatientInfo: {
    name: 'retrieve_patient_info',
    description: 'Retrieves relevant patient information from memory',
    parameters: {
      type: 'object',
      properties: {
        query: {
          type: 'string',
          description: 'Search query for patient information'
        },
        userId: {
          type: 'string',
          description: 'Patient user ID',
          default: 'default_user'
        },
        limit: {
          type: 'number',
          description: 'Maximum number of results',
          default: 5
        },
        threshold: {
          type: 'number',
          description: 'Minimum relevance threshold',
          default: 0.7
        }
      },
      required: ['query']
    },
    function: retrievePatientInfo
  },

  scheduleAppointment: {
    name: 'schedule_appointment',
    description: 'Schedules a doctor\'s appointment',
    parameters: {
      type: 'object',
      properties: {
        date: {
          type: 'string',
          description: 'Appointment date (YYYY-MM-DD format)'
        },
        time: {
          type: 'string',
          description: 'Appointment time (HH:MM format)'
        },
        reason: {
          type: 'string',
          description: 'Reason for the appointment'
        },
        patientId: {
          type: 'string',
          description: 'Patient ID for memory storage (optional)'
        }
      },
      required: ['date', 'time', 'reason']
    },
    function: scheduleAppointment
  },

  collectPatientIntake: {
    name: 'collect_patient_intake',
    description: 'Collects and stores comprehensive patient intake form data including medical history, symptoms, medications, and safety assessment',
    parameters: {
      type: 'object',
      properties: {
        intakeData: {
          type: 'object',
          description: 'Patient intake form data (partial or complete)',
          properties: {
            // Basic Information
            date: { type: 'string', description: 'Intake form date' },
            name: { type: 'string', description: 'Patient full name' },
            age: { type: 'number', description: 'Patient age' },
            address: { type: 'string', description: 'Patient address' },
            homePhone: { type: 'string', description: 'Home phone number' },
            workPhone: { type: 'string', description: 'Work phone number' },
            cellPhone: { type: 'string', description: 'Cell phone number' },

            // Chief Complaint
            chiefComplaint: { type: 'string', description: 'Main issue bringing patient to clinic' },
            currentStressors: { type: 'string', description: 'Current life stressors' },

            // Symptoms
            symptoms: {
              type: 'object',
              description: 'Current symptoms checklist',
              properties: {
                depression: { type: 'boolean' },
                lossOfInterest: { type: 'boolean' },
                hopelessness: { type: 'boolean' },
                poorEnergy: { type: 'boolean' },
                poorSelfEsteem: { type: 'boolean' },
                appetiteChange: { type: 'string', enum: ['increased', 'decreased', 'none'] },
                fatigue: { type: 'boolean' },
                poorFocus: { type: 'boolean' },
                sleepProblems: { type: 'boolean' },
                suicidalThoughts: { type: 'boolean' },
                euphoria: { type: 'boolean' },
                highEnergy: { type: 'boolean' },
                decreasedSleep: { type: 'boolean' },
                racingThoughts: { type: 'boolean' },
                talkingFast: { type: 'boolean' },
                impulsivity: { type: 'boolean' },
                excessiveWorry: { type: 'boolean' },
                muscleTension: { type: 'boolean' },
                restlessness: { type: 'boolean' },
                panicAttacks: { type: 'boolean' },
                traumaticFlashbacks: { type: 'boolean' },
                socialAnxiety: { type: 'boolean' },
                obsessiveThoughts: { type: 'boolean' },
                compulsiveBehaviors: { type: 'boolean' },
                phobias: { type: 'boolean' },
                tics: { type: 'boolean' },
                hearingVoices: { type: 'boolean' },
                seeingThings: { type: 'boolean' },
                paranoia: { type: 'boolean' },
                alcoholConcerns: { type: 'boolean' },
                drugConcerns: { type: 'boolean' },
                eatingTooMuch: { type: 'boolean' },
                eatingTooLittle: { type: 'boolean' },
                inattentiveness: { type: 'boolean' },
                inattentivenessSinceAge: { type: 'number' },
                memoryProblems: { type: 'boolean' },
                gettingLost: { type: 'boolean' },
                forgettingTasks: { type: 'boolean' },
                wordFindingProblems: { type: 'boolean' },
                selfCareProblems: { type: 'boolean' },
                hyperactivity: { type: 'boolean' }
              }
            },

            // Psychiatric History
            psychiatricHistory: {
              type: 'object',
              description: 'Past psychiatric care history',
              properties: {
                diagnoses: { type: 'array', items: { type: 'string' } },
                providers: {
                  type: 'array',
                  items: {
                    type: 'object',
                    properties: {
                      date: { type: 'string' },
                      provider: { type: 'string' },
                      problem: { type: 'string' },
                      treatment: { type: 'string' }
                    }
                  }
                },
                hospitalizations: {
                  type: 'array',
                  items: {
                    type: 'object',
                    properties: {
                      date: { type: 'string' },
                      location: { type: 'string' },
                      reason: { type: 'string' },
                      treatment: { type: 'string' }
                    }
                  }
                },
                medications: {
                  type: 'array',
                  items: {
                    type: 'object',
                    properties: {
                      name: { type: 'string' },
                      effect: { type: 'string', enum: ['good', 'bad', 'neutral'] },
                      details: { type: 'string' }
                    }
                  }
                }
              }
            },

            // Medical History
            medicalHistory: {
              type: 'object',
              description: 'General medical history',
              properties: {
                primaryCareDoctor: { type: 'string' },
                lastSeenPCP: { type: 'string' },
                medicalConditions: { type: 'array', items: { type: 'string' } },
                surgeries: { type: 'array', items: { type: 'string' } },
                currentMedications: {
                  type: 'array',
                  items: {
                    type: 'object',
                    properties: {
                      name: { type: 'string' },
                      dosage: { type: 'string' },
                      frequency: { type: 'string' },
                      condition: { type: 'string' },
                      prescriber: { type: 'string' }
                    }
                  }
                },
                allergies: { type: 'array', items: { type: 'string' } },
                physicalSymptoms: { type: 'array', items: { type: 'string' } }
              }
            },

            // Social History
            socialHistory: {
              type: 'object',
              description: 'Social and lifestyle information',
              properties: {
                livingArrangement: { type: 'string' },
                livesWith: { type: 'string' },
                education: { type: 'string' },
                currentJob: { type: 'string' },
                pastJobs: { type: 'array', items: { type: 'string' } },
                maritalStatus: { type: 'string', enum: ['single', 'married', 'divorced', 'widowed'] },
                marriageDuration: { type: 'string' },
                children: { type: 'number' },
                childrenAges: { type: 'array', items: { type: 'string' } },
                hobbies: { type: 'string' },
                religiousBeliefs: { type: 'boolean' },
                spiritualImportance: { type: 'string' },
                legalIssues: { type: 'string' },
                victimOfCrime: { type: 'boolean' },
                abuseHistory: {
                  type: 'object',
                  properties: {
                    physical: { type: 'boolean' },
                    emotional: { type: 'boolean' },
                    sexual: { type: 'boolean' },
                    details: { type: 'string' }
                  }
                }
              }
            },

            // Safety Assessment
            safetyAssessment: {
              type: 'object',
              description: 'Safety and risk assessment',
              properties: {
                currentSuicidalThoughts: { type: 'boolean' },
                suicidalDetails: { type: 'string' },
                pastSuicidalAttempts: { type: 'boolean' },
                pastSuicidalDetails: { type: 'string' },
                currentHomicidalThoughts: { type: 'boolean' },
                homicidalDetails: { type: 'string' },
                pastViolence: { type: 'boolean' },
                pastViolenceDetails: { type: 'string' },
                weaponsAccess: { type: 'string' }
              }
            }
          }
        },
        userId: {
          type: 'string',
          description: 'Patient user ID',
          default: 'default_user'
        }
      },
      required: ['intakeData']
    },
    function: collectPatientIntake
  },

  retrievePatientIntake: {
    name: 'retrieve_patient_intake',
    description: 'Retrieves a previously submitted patient intake form by intake ID',
    parameters: {
      type: 'object',
      properties: {
        intakeId: {
          type: 'string',
          description: 'The intake form ID to retrieve'
        },
        userId: {
          type: 'string',
          description: 'Patient user ID',
          default: 'default_user'
        }
      },
      required: ['intakeId']
    },
    function: retrievePatientIntake
  }
}

export default medicalTools
