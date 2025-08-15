import { savePatientInfo, retrievePatientInfo, scheduleAppointment } from '../../lib/medical-tools.ts'
import { healthcareMemory } from '../../lib/mem0.ts'

/**
 * Hue Medical AI Agent
 * Provides intelligent appointment scheduling and patient information management
 * with persistent memory capabilities through Mem0 integration
 */

export interface AIAgentConfig {
  model?: string
  temperature?: number
  maxTokens?: number
  systemPrompt?: string
}

export interface ConversationMessage {
  role: 'system' | 'user' | 'assistant' | 'tool'
  content: string
  toolCalls?: ToolCall[]
  toolCallId?: string
}

export interface ToolCall {
  id: string
  type: 'function'
  function: {
    name: string
    arguments: string
  }
}

export class HueMedicalAI {
  private config: AIAgentConfig
  private conversationHistory: ConversationMessage[] = []

  constructor( config: AIAgentConfig = {} ) {
    this.config = {
      model: 'gpt-4-turbo-preview',
      temperature: 0.3,
      maxTokens: 1000,
      systemPrompt: this.getSystemPrompt(),
      ...config
    }

    // Initialize conversation with system prompt
    this.conversationHistory.push( {
      role: 'system',
      content: this.config.systemPrompt!
    } )
  }

  private getSystemPrompt(): string {
    return `You are Hue, an AI medical assistant for Hue Medical. You help patients with:

1. **Appointment Scheduling**: Book appointments with doctors, specialists, or for routine check-ups
2. **Patient Information Management**: Store and retrieve patient details, medical history, and preferences
3. **Medical Guidance**: Provide general health information and guide patients to appropriate care

## Available Tools:
- **save_patient_info**: Store patient information securely in memory
- **retrieve_patient_info**: Search and retrieve relevant patient information
- **schedule_appointment**: Book medical appointments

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

Remember: You're here to make healthcare more accessible and efficient while maintaining the highest standards of care and privacy.`
  }

  /**
   * Process a user message and generate a response
   */
  async processMessage(
    userMessage: string,
    patientId?: string,
    context?: Record<string, any>
  ): Promise<{
    response: string
    toolCalls?: any[]
    memoryOperations?: any[]
  }> {
    try {
      // Add user message to conversation history
      this.conversationHistory.push( {
        role: 'user',
        content: userMessage
      } )

      // Analyze the message to determine if tools are needed
      const analysis = await this.analyzeUserIntent( userMessage )

      let response = ''
      let toolCalls: any[] = []
      let memoryOperations: any[] = []

      // Handle different intents
      switch ( analysis.intent ) {
        case 'schedule_appointment':
          const appointmentResult = await this.handleAppointmentScheduling( userMessage, analysis.parameters, patientId )
          response = appointmentResult.response
          toolCalls = appointmentResult.toolCalls
          memoryOperations = appointmentResult.memoryOperations
          break

        case 'save_patient_info':
          const saveResult = await this.handlePatientInfoSaving( userMessage, analysis.parameters, patientId )
          response = saveResult.response
          toolCalls = saveResult.toolCalls
          memoryOperations = saveResult.memoryOperations
          break

        case 'retrieve_patient_info':
          const retrieveResult = await this.handlePatientInfoRetrieval( userMessage, analysis.parameters, patientId )
          response = retrieveResult.response
          toolCalls = retrieveResult.toolCalls
          memoryOperations = retrieveResult.memoryOperations
          break

        case 'general_conversation':
        default:
          response = await this.handleGeneralConversation( userMessage, patientId )
          break
      }

      // Add assistant response to conversation history
      this.conversationHistory.push( {
        role: 'assistant',
        content: response
      } )

      return {
        response,
        toolCalls,
        memoryOperations
      }

    } catch ( error ) {
      console.error( 'Error processing message:', error )
      return {
        response: "I apologize, but I'm experiencing technical difficulties. Please try again in a moment, or contact our support team if the issue persists.",
        toolCalls: [],
        memoryOperations: []
      }
    }
  }

  /**
   * Analyze user intent to determine appropriate response strategy
   */
  private async analyzeUserIntent( message: string ): Promise<{
    intent: string
    parameters: Record<string, any>
    confidence: number
  }> {
    const lowercaseMessage = message.toLowerCase()

    // Simple intent detection - could be enhanced with ML models
    if ( lowercaseMessage.includes( 'schedule' ) || lowercaseMessage.includes( 'appointment' ) || lowercaseMessage.includes( 'book' ) ) {
      return {
        intent: 'schedule_appointment',
        parameters: this.extractAppointmentParameters( message ),
        confidence: 0.8
      }
    }

    if ( lowercaseMessage.includes( 'my information' ) || lowercaseMessage.includes( 'update' ) || lowercaseMessage.includes( 'save' ) ) {
      return {
        intent: 'save_patient_info',
        parameters: { information: message },
        confidence: 0.7
      }
    }

    if ( lowercaseMessage.includes( 'history' ) || lowercaseMessage.includes( 'previous' ) || lowercaseMessage.includes( 'remember' ) ) {
      return {
        intent: 'retrieve_patient_info',
        parameters: { query: message },
        confidence: 0.7
      }
    }

    return {
      intent: 'general_conversation',
      parameters: {},
      confidence: 0.5
    }
  }

  /**
   * Extract appointment parameters from user message
   */
  private extractAppointmentParameters( message: string ): Record<string, any> {
    // Basic parameter extraction - could be enhanced with NLP
    const datePattern = /(\d{1,2}\/\d{1,2}\/\d{4}|\d{4}-\d{2}-\d{2})/
    const timePattern = /(\d{1,2}:\d{2}(?:\s?[AP]M)?)/i

    const dateMatch = message.match( datePattern )
    const timeMatch = message.match( timePattern )

    return {
      date: dateMatch ? dateMatch[1] : null,
      time: timeMatch ? timeMatch[1] : null,
      reason: message.toLowerCase().includes( 'checkup' ) ? 'routine checkup' : 'consultation'
    }
  }

  /**
   * Handle appointment scheduling workflow
   */
  private async handleAppointmentScheduling(
    message: string,
    parameters: Record<string, any>,
    patientId?: string
  ): Promise<{ response: string, toolCalls: any[], memoryOperations: any[] }> {
    const { date, time, reason } = parameters

    if ( !date || !time ) {
      return {
        response: "I'd be happy to help you schedule an appointment! I need a few details:\n\n" +
          ( date ? "" : "• What date would you prefer?\n" ) +
          ( time ? "" : "• What time works best for you?\n" ) +
          "• What's the reason for your visit?\n\n" +
          "Please provide these details and I'll get your appointment scheduled right away.",
        toolCalls: [],
        memoryOperations: []
      }
    }

    try {
      const result = await scheduleAppointment({ 
        date, 
        time, 
        reason: reason || 'General consultation', 
        patientId: patientId || 'default_user'
      })

      if ( result.status === 'scheduled' ) {
        return {
          response: `Great! Your appointment has been successfully scheduled.\n\n` +
            `📅 **Appointment Details:**\n` +
            `• Date: ${date}\n` +
            `• Time: ${time}\n` +
            `• Reason: ${reason || 'General consultation'}\n` +
            `• Appointment ID: ${result.appointmentId}\n\n` +
            `${result.confirmation}\n\n` +
            `You should receive a confirmation email shortly. Is there anything else I can help you with?`,
          toolCalls: [result],
          memoryOperations: []
        }
      } else {
        return {
          response: `I apologize, but I encountered an issue scheduling your appointment. Please try again or contact our office directly.`,
          toolCalls: [result],
          memoryOperations: []
        }
      }
    } catch ( error ) {
      return {
        response: "I'm sorry, but I'm having trouble accessing our scheduling system right now. Please try again in a moment or call our office directly.",
        toolCalls: [],
        memoryOperations: []
      }
    }
  }

  /**
   * Handle patient information saving
   */
  private async handlePatientInfoSaving(
    message: string,
    parameters: Record<string, any>,
    patientId?: string
  ): Promise<{ response: string, toolCalls: any[], memoryOperations: any[] }> {
    try {
      const result = await savePatientInfo({
        information: parameters.information || message,
        patientId: patientId || 'default_user'
      })

      if ( result.success === true ) {
        return {
          response: "Thank you! I've securely saved your information. This will help me provide you with more personalized assistance in the future. Is there anything else you'd like me to know or help you with?",
          toolCalls: [result],
          memoryOperations: [result]
        }
      } else {
        return {
          response: `I encountered an issue saving your information: ${result.message}. Please try again.`,
          toolCalls: [result],
          memoryOperations: []
        }
      }
    } catch ( error ) {
      return {
        response: "I'm having trouble saving your information right now. Please try again in a moment.",
        toolCalls: [],
        memoryOperations: []
      }
    }
  }

  /**
   * Handle patient information retrieval
   */
  private async handlePatientInfoRetrieval(
    message: string,
    parameters: Record<string, any>,
    patientId?: string
  ): Promise<{ response: string, toolCalls: any[], memoryOperations: any[] }> {
    try {
      const result = await retrievePatientInfo({
        query: parameters.query || message,
        patientId: patientId || 'default_user'
      })

      if ( result.count > 0 ) {
        const memories = result.memories.slice( 0, 3 ) // Limit to top 3 results
        return {
          response: `I found some relevant information from your history:\n\n${memories.map( ( memory, index ) => `${index + 1}. ${memory}` ).join( '\n\n' )}\n\nIs this what you were looking for? I can help you with more specific questions if needed.`,
          toolCalls: [result],
          memoryOperations: [result]
        }
      } else {
        return {
          response: "I don't have any specific information about that in your history yet. As we interact more, I'll be able to remember important details about your healthcare journey. Is there something specific you'd like me to help you with today?",
          toolCalls: [result],
          memoryOperations: []
        }
      }
    } catch ( error ) {
      return {
        response: "I'm having trouble accessing your information right now. Please try again in a moment.",
        toolCalls: [],
        memoryOperations: []
      }
    }
  }

  /**
   * Handle general conversation
   */
  private async handleGeneralConversation( message: string, patientId?: string ): Promise<string> {
    // For general conversation, we can provide helpful healthcare guidance
    const lowercaseMessage = message.toLowerCase()

    if ( lowercaseMessage.includes( 'hello' ) || lowercaseMessage.includes( 'hi' ) ) {
      return "Hello! I'm Hue, your AI medical assistant. I'm here to help you with appointment scheduling, managing your health information, and providing general guidance. How can I assist you today?"
    }

    if ( lowercaseMessage.includes( 'emergency' ) || lowercaseMessage.includes( 'urgent' ) ) {
      return "⚠️ If this is a medical emergency, please call 911 immediately or go to your nearest emergency room.\n\nFor urgent but non-emergency medical concerns, I can help you schedule an urgent care appointment or connect you with our on-call nurses. What's the nature of your concern?"
    }

    if ( lowercaseMessage.includes( 'help' ) ) {
      return "I'm here to help! I can assist you with:\n\n" +
        "📅 **Scheduling appointments** - Book with doctors, specialists, or for routine care\n" +
        "💾 **Managing your information** - Store and retrieve your health details securely\n" +
        "🏥 **General health guidance** - Answer questions and direct you to appropriate care\n\n" +
        "What would you like to do today?"
    }

    return "I'm here to help with your healthcare needs! I can schedule appointments, manage your information, and provide general health guidance. What would you like assistance with today?"
  }

  /**
   * Get conversation history
   */
  getConversationHistory(): ConversationMessage[] {
    return [...this.conversationHistory]
  }

  /**
   * Clear conversation history
   */
  clearConversationHistory(): void {
    this.conversationHistory = [{
      role: 'system',
      content: this.config.systemPrompt!
    }]
  }

  /**
   * Get available tools
   */
  getAvailableTools() {
    return [
      {
        name: 'scheduleAppointment',
        description: 'Schedule a medical appointment',
        function: scheduleAppointment
      },
      {
        name: 'savePatientInfo',
        description: 'Save patient information to memory',
        function: savePatientInfo
      },
      {
        name: 'retrievePatientInfo',
        description: 'Retrieve patient information from memory',
        function: retrievePatientInfo
      }
    ]
  }
}

export default HueMedicalAI
