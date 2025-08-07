'use client'

import HueMedicalChat, {
  type MedicalMessageItem,
} from './assistant/HueMedicalChat'
import {
  Calendar,
  Heart,
  User,
  Video,
  Pill,
  MessageSquare,
  Stethoscope,
  Activity,
  Shield,
  FileText,
  Clock,
  MapPin,
} from 'lucide-react'

export default function HueMedicalChatExample() {
  // Custom medical messages
  const customMedicalMessages: MedicalMessageItem[] = [
    {
      id: 'schedule-appointment',
      icon: <Calendar className='w-5 h-5' />,
      title: 'Schedule Appointment',
      description: 'Book your next medical appointment with our providers',
      category: 'appointment',
    },
    {
      id: 'health-assessment',
      icon: <Heart className='w-5 h-5' />,
      title: 'Health Assessment',
      description: 'Get a quick health evaluation and recommendations',
      category: 'health',
    },
    {
      id: 'patient-records',
      icon: <User className='w-5 h-5' />,
      title: 'Patient Records',
      description: 'Access your medical history, test results, and documents',
      category: 'info',
    },
    {
      id: 'virtual-consultation',
      icon: <Video className='w-5 h-5' />,
      title: 'Virtual Consultation',
      description: 'Schedule a video appointment with healthcare specialists',
      category: 'appointment',
    },
    {
      id: 'medication-review',
      icon: <Pill className='w-5 h-5' />,
      title: 'Medication Review',
      description: 'Review your prescriptions and potential interactions',
      category: 'health',
    },
    {
      id: 'emergency-support',
      icon: <MessageSquare className='w-5 h-5' />,
      title: 'Emergency Support',
      description: 'Get immediate assistance for urgent medical concerns',
      category: 'support',
    },
    {
      id: 'specialist-referral',
      icon: <Stethoscope className='w-5 h-5' />,
      title: 'Specialist Referral',
      description: 'Request referrals to medical specialists',
      category: 'appointment',
    },
    {
      id: 'wellness-tracking',
      icon: <Activity className='w-5 h-5' />,
      title: 'Wellness Tracking',
      description: 'Monitor your health metrics and wellness goals',
      category: 'health',
    },
  ]

  // Medical-specific animation configuration
  const medicalAnimationConfig = {
    initialDelay: 1500,
    stateDelays: [600, 1400, 1000, 1200],
    typeSpeed: 50,
    initialWidth: 380,
    expandedWidth: 580,
  }

  // Event handlers for medical actions
  const handleStateChange = (state: number) => {
    console.log(`Medical chat animation state changed to: ${state}`)
  }

  const handleMessageClick = (message: MedicalMessageItem) => {
    console.log(`Clicked on medical service: ${message.title}`)

    // You can integrate with your medical appointment system here
    switch (message.category) {
      case 'appointment':
        console.log('Redirecting to appointment booking system...')
        break
      case 'health':
        console.log('Opening health assessment tool...')
        break
      case 'support':
        console.log('Connecting to medical support team...')
        break
      case 'info':
        console.log('Opening patient portal...')
        break
    }
  }

  const handleAppointmentRequest = () => {
    console.log('Handling appointment request...')
    // Integrate with your appointment booking system
    // Example: router.push('/appointments/book')
  }

  const handleHealthQuestion = () => {
    console.log('Handling health question...')
    // Integrate with your health assessment system
    // Example: router.push('/health-assessment')
  }

  const handleSupportRequest = () => {
    console.log('Handling support request...')
    // Integrate with your support system
    // Example: router.push('/support')
  }

  return (
    <div className='flex flex-col items-center justify-center min-h-screen bg-slate-900 p-4'>
      <div className='mb-8 text-center'>
        <h1 className='text-3xl font-bold text-sage-100 mb-2'>
          Hue Medical AI Assistant
        </h1>
        <p className='text-sage-300 max-w-md'>
          Experience our intelligent medical assistant designed to help with
          appointments, health questions, and healthcare guidance.
        </p>
      </div>

      <HueMedicalChat
        name='Hue Medical'
        description="Your compassionate AI medical assistant. I'm here to help with appointments, health questions, and provide guidance. How can I assist you today?"
        messages={customMedicalMessages}
        animationConfig={medicalAnimationConfig}
        onStateChange={handleStateChange}
        onMessageClick={handleMessageClick}
        onAppointmentRequest={handleAppointmentRequest}
        onHealthQuestion={handleHealthQuestion}
        onSupportRequest={handleSupportRequest}
        placeholder='Ask about appointments, symptoms, or health questions...'
        searchPlaceholder='Search medical topics, appointments, or support...'
        width={600}
        height={400}
      />

      <div className='mt-8 text-center text-sage-400 text-sm'>
        <p>Powered by Hue Medical AI • HIPAA Compliant • 24/7 Available</p>
      </div>
    </div>
  )
}
