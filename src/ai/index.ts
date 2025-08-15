// Hue Medical AI System Exports
// Now using Vercel AI SDK v5 pattern with API routes

export {
  savePatientInfo,
  retrievePatientInfo,
  scheduleAppointment
} from '../lib/medical-tools.ts'

export type {
  PatientMemory,
  AppointmentResult
} from '../lib/medical-tools.ts'

export { healthcareMemory, HealthcareMemoryService } from '../lib/mem0.ts'

// API Route is available at: /api/assistant
// Use with Vercel AI SDK useChat hook:
// 
// import { useChat } from 'ai/react'
// 
// const { messages, input, handleInputChange, handleSubmit } = useChat({
//   api: '/api/assistant'
// })