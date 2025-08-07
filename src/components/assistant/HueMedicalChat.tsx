'use client'

import type React from 'react'
import {useState, useEffect, type ReactNode} from 'react'
import {
  animate,
  AnimatePresence,
  motion,
  useMotionValue,
  useTransform,
} from 'framer-motion'
import {
  Bot,
  Calendar,
  User,
  Heart,
  Clock,
  MapPin,
  Phone,
  Video,
  FileText,
  Stethoscope,
  Pill,
  Activity,
  Shield,
  MessageSquare,
  Send,
  Search,
  Star,
  BookOpen,
  FileType,
  Webcam,
} from 'lucide-react'
import {cn} from '@/lib/utils'
import SiriOrb from '@/components/SiriOrb'

// Message item interface
export interface MedicalMessageItem {
  id: string
  icon: ReactNode
  title: string
  description: string
  category: 'appointment' | 'health' | 'support' | 'info'
}

// Animation configuration interface
export interface MedicalAnimationConfig {
  initialDelay?: number
  stateDelays?: number[]
  typeSpeed?: number
  initialWidth?: number
  expandedWidth?: number
}

// Chat component props interface
export interface HueMedicalChatProps {
  // Content props
  name?: string
  description?: string
  placeholder?: string
  searchPlaceholder?: string
  messages?: MedicalMessageItem[]

  // Animation props
  animationConfig?: MedicalAnimationConfig
  initialState?: number

  // Style props
  className?: string
  width?: number
  height?: number

  // Callback props
  onStateChange?: (state: number) => void
  onMessageClick?: (message: MedicalMessageItem) => void
  onAppointmentRequest?: () => void
  onHealthQuestion?: () => void
  onSupportRequest?: () => void
}

const HueMedicalChat = (props: HueMedicalChatProps) => {
  const {
    // Content props with medical defaults
    name = 'Hue Medical',
    description = "Your compassionate AI medical assistant. I'm here to help with appointments, health questions, and provide guidance. How can I assist you today?",
    placeholder = 'Ask about appointments, symptoms, or health questions...',
    searchPlaceholder = 'Search medical topics, appointments, or support...',
    messages = [],

    // Animation props with defaults
    animationConfig = {},
    initialState = 0,

    // Style props with defaults
    className = '',
    width = 600,
    height = 380,

    // Callback props
    onStateChange,
    onMessageClick,
    onAppointmentRequest,
    onHealthQuestion,
    onSupportRequest,
  } = props

  // Destructure animation config with defaults
  const {
    initialDelay = 2000,
    stateDelays = [800, 1800, 1200, 1500],
    typeSpeed = 60,
    initialWidth = 380,
    expandedWidth = 580,
  } = animationConfig

  // State for user input
  const [inputValue, setInputValue] = useState('')
  const [submittedQuery, setSubmittedQuery] = useState('')

  // State for animation sequence
  const [state, setState] = useState(initialState)

  // Handle form submission to trigger the animation
  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    if (!inputValue.trim()) return

    setSubmittedQuery(inputValue)

    const wait = (ms: number) =>
      new Promise((resolve) => setTimeout(resolve, ms))

    // Start animation sequence
    setState(1)
    onStateChange?.(1)

    await wait(stateDelays[0])
    setState(2)
    onStateChange?.(2)

    await wait(stateDelays[1])
    setState(3)
    onStateChange?.(3)

    await wait(stateDelays[2])
    setState(4)
    onStateChange?.(4)

    await wait(stateDelays[3])
    setState(5)
    onStateChange?.(5)
  }

  // Medical-specific default messages
  const defaultMedicalMessages: MedicalMessageItem[] = [
    {
      id: 'appointments',
      icon: <Calendar className='w-5 h-5' />,
      title: 'Schedule Appointment',
      description: 'Book, reschedule, or check your medical appointments',
      category: 'appointment',
    },
    {
      id: 'health-questions',
      icon: <Heart className='w-5 h-5' />,
      title: 'Health Questions',
      description: 'Get guidance on symptoms, medications, and health concerns',
      category: 'health',
    },
    {
      id: 'patient-portal',
      icon: <User className='w-5 h-5' />,
      title: 'Patient Portal',
      description:
        'Access your medical records, test results, and prescriptions',
      category: 'info',
    },
    {
      id: 'telemedicine',
      icon: <Video className='w-5 h-5' />,
      title: 'Virtual Consultations',
      description: 'Schedule video appointments with healthcare providers',
      category: 'appointment',
    },
    {
      id: 'medications',
      icon: <Pill className='w-5 h-5' />,
      title: 'Medication Info',
      description: 'Learn about prescriptions, side effects, and interactions',
      category: 'health',
    },
    {
      id: 'support',
      icon: <MessageSquare className='w-5 h-5' />,
      title: 'Get Support',
      description: 'Connect with our healthcare team for assistance',
      category: 'support',
    },
  ]

  // Use provided messages or defaults
  const displayMessages =
    messages.length > 0 ? messages : defaultMedicalMessages

  // Handle message click with category-specific actions
  const handleMessageClick = (message: MedicalMessageItem) => {
    onMessageClick?.(message)

    switch (message.category) {
      case 'appointment':
        onAppointmentRequest?.()
        break
      case 'health':
        onHealthQuestion?.()
        break
      case 'support':
        onSupportRequest?.()
        break
    }
  }

  return (
    <div
      className={`w-full mx-auto flex justify-center items-center text-sage-200 text-sm ${className}`}
      style={{width, height}}
    >
      <motion.div
        initial={{width: initialWidth}}
        animate={{width: state === 0 ? initialWidth : expandedWidth}}
        transition={{
          type: 'spring',
          bounce: 0.2,
          ease: 'easeInOut',
        }}
        className='relative'
      >
        {/* Top gradient bar */}
        <motion.div
          initial={{y: 12, opacity: 0}}
          animate={{opacity: state === 0 ? 0 : 1, y: state === 0 ? 12 : 0}}
          transition={{duration: 0.3, ease: 'easeOut', delay: 0.1}}
          className='absolute left-4 right-4 -top-3 h-3 rounded-t-[10px] backdrop-blur-[4px]'
          style={{
            background:
              'linear-gradient(180deg,rgba(134,239,172,.08) 0%,rgba(134,239,172,0) 100%),rgba(134,239,172,.03)',
            borderTopLeftRadius: 10,
            borderTopRightRadius: 10,
            borderTop: '1px solid rgba(134,239,172,0.1)',
            borderBottom: 'none',
          }}
        />
        {/* Bottom gradient bar */}
        <motion.div
          initial={{y: -12, opacity: 0}}
          animate={{opacity: state === 0 ? 0 : 1, y: state === 0 ? -12 : 0}}
          transition={{duration: 0.3, ease: 'easeOut', delay: 0.1}}
          className='absolute left-4 right-4 -bottom-3 h-3 rounded-b-[10px] backdrop-blur-[4px]'
          style={{
            background:
              'linear-gradient(180deg,rgba(134,239,172,0) 0%,rgba(134,239,172,.08) 100%),rgba(134,239,172,.03)',
            borderBottomLeftRadius: 10,
            borderBottomRightRadius: 10,
            borderBottom: '1px solid rgba(134,239,172,0.1)',
            borderTop: 'none',
          }}
        />
        {/* Main card */}
        <div
          className='relative overflow-hidden rounded-[10px]'
          style={{
            boxShadow:
              '0 0 24px rgba(134,239,172,0.08) inset,0 -4px 12px rgba(134,239,172,0.06) inset,0 1px 1px rgba(134,239,172,0.12) inset',
            background: 'rgba(134,239,172,0.04)',
            backdropFilter: 'blur(2px)',
          }}
        >
          <AnimatePresence mode='wait'>
            {state === 0 ? (
              <motion.div
                key='form'
                exit={{opacity: 0, y: -20}}
                transition={{duration: 0.2}}
              >
                <form
                  onSubmit={handleSubmit}
                  className='p-3 flex items-center gap-2 relative'
                >
                  <div className='flex text-sage-300'>
                    <Search className='w-4 h-4' />
                  </div>
                  <input
                    type='text'
                    value={inputValue}
                    onChange={(e) => setInputValue(e.target.value)}
                    placeholder={placeholder}
                    className='flex-1 bg-transparent border-none outline-none text-sm text-sage-100 placeholder:text-sage-400'
                  />
                  <button
                    type='submit'
                    className='text-sage-100 bg-sage-600/20 hover:bg-sage-600/30 transition-colors px-3 py-1.5 rounded-lg text-xs font-medium'
                  >
                    Ask
                  </button>
                </form>
              </motion.div>
            ) : (
              <motion.div
                key='results'
                initial={{opacity: 0, y: 20}}
                animate={{opacity: 1, y: 0}}
                transition={{duration: 0.3}}
              >
                {/* Search bar */}
                <div className='relative flex items-center gap-2 p-3'>
                  {state > 1 && (
                    <div className='absolute inset-0 border-b border-sage-600/20 pointer-events-none rounded-[inherit]' />
                  )}
                  <div className='flex text-sage-300'>
                    <Search className='w-4 h-4' />
                  </div>
                  <div className='flex-1 text-sm leading-5 font-light text-sage-100'>
                    <Typewriter text={submittedQuery} speed={typeSpeed} />
                    {state <= 2 && <TypingCursor />}
                  </div>
                </div>
                {/* Animated content area */}
                <motion.div
                  layout
                  initial={{height: 0}}
                  animate={{height: state > 1 ? 240 : 0}}
                  transition={{
                    duration: 0.4,
                    ease: 'easeInOut',
                  }}
                  className='overflow-hidden'
                >
                  <AnimatePresence mode='popLayout'>
                    {state < 5 ? (
                      <motion.div
                        key='container1'
                        initial={{opacity: 1}}
                        exit={{
                          x: -180,
                          opacity: 0,
                          transition: {duration: 0.35, ease: 'easeInOut'},
                        }}
                      >
                        <AnimatePresence>
                          {state > 1 && (
                            <div className='p-2 relative'>
                              {state >= 4 && (
                                <motion.div
                                  initial={{opacity: 0}}
                                  animate={{opacity: 1}}
                                  transition={{
                                    delay: 0.8,
                                    duration: 0.25,
                                    ease: 'easeInOut',
                                  }}
                                  className='absolute inset-2 h-9 rounded-lg bg-sage-600/10'
                                />
                              )}
                              {[
                                {
                                  id: 'header',
                                  icon: <Bot className='w-5 h-5' />,
                                  title: '',
                                  description: '',
                                  category: 'info' as const,
                                },
                                ...displayMessages,
                              ].map((item, i) => (
                                <motion.div
                                  key={item.id}
                                  layout
                                  initial={{
                                    y: 40,
                                    opacity: 0,
                                    filter: 'blur(3px)',
                                  }}
                                  animate={{
                                    y: 0,
                                    opacity: 1,
                                    filter: 'blur(0px)',
                                  }}
                                  transition={{
                                    duration: 0.4,
                                    delay: 0.2 + i * 0.12,
                                    ease: 'easeInOut',
                                  }}
                                  className='flex items-center gap-3 px-3 py-2.5 rounded-lg hover:bg-sage-600/10 transition-colors cursor-pointer'
                                  onClick={() =>
                                    i !== 0 && handleMessageClick(item)
                                  }
                                >
                                  <div
                                    className={`flex text-sage-300 p-1.5 rounded-md ${
                                      item.category === 'appointment'
                                        ? 'bg-blue-500/20'
                                        : item.category === 'health'
                                          ? 'bg-red-500/20'
                                          : item.category === 'support'
                                            ? 'bg-orange-500/20'
                                            : 'bg-sage-500/20'
                                    }`}
                                  >
                                    {item.icon}
                                  </div>
                                  {i === 0 ? (
                                    <div className='flex gap-1'>
                                      <div className='text-sage-200 font-medium'>
                                        Ask {name}:
                                      </div>
                                      <div className='text-sage-300'>
                                        {submittedQuery}
                                      </div>
                                    </div>
                                  ) : (
                                    <div className='flex flex-col'>
                                      <div className='text-sm font-medium text-sage-100'>
                                        {item.title}
                                      </div>
                                      <div
                                        className='text-xs overflow-x-hidden text-ellipsis whitespace-nowrap text-sage-300'
                                        style={{width: 280}}
                                      >
                                        {item.description}
                                      </div>
                                    </div>
                                  )}
                                </motion.div>
                              ))}
                            </div>
                          )}
                        </AnimatePresence>
                      </motion.div>
                    ) : (
                      <motion.div
                        key='container2'
                        initial={{x: 180, opacity: 0}}
                        animate={{x: 0, opacity: 1}}
                        transition={{duration: 0.35, ease: 'easeInOut'}}
                        className='p-4 h-full flex flex-col'
                      >
                        <div className='flex flex-1 items-start gap-4 text-sage-200 text-sm'>
                          <span className='flex-shrink-0 text-sage-300 w-5 h-5 mt-0.5'>
                            <Bot className='w-5 h-5' />
                          </span>
                          <div className='leading-relaxed'>
                            <Typewriter speed={15} text={description} />
                          </div>
                        </div>
                        <form
                          className='shadow-lg bg-sage-800/30 h-10 rounded-lg flex items-center relative px-3 mt-4 border border-sage-600/20'
                          style={{
                            boxShadow:
                              '0 0 24px rgba(134,239,172,0.08) inset,0 1px 1px rgba(134,239,172,0.12) inset',
                          }}
                        >
                          <input
                            type='text'
                            placeholder={placeholder}
                            className='flex-1 bg-transparent border-none outline-none text-sm text-sage-100 placeholder:text-sage-400'
                          />
                          <button
                            type='submit'
                            className='flex items-center justify-center bg-transparent border-none cursor-pointer text-sage-300 hover:text-sage-200 transition-colors'
                          >
                            <Send className='w-4 h-4' />
                          </button>
                        </form>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
        {/* Medical-themed orb cursor */}
        {state === 4 && (
          <motion.div
            initial={{top: 110, right: 140}}
            animate={{top: 75, right: 220}}
            transition={{duration: 1, ease: 'easeIn', delay: 0.1}}
            className='absolute z-40'
            style={{top: 110, right: 30}}
          >
            <SiriOrb
              size='30px'
              colors={{
                bg: 'oklch(95% 0.02 264.695)',
                c1: 'oklch(75% 0.15 152)', // Sage green tone
                c2: 'oklch(80% 0.12 150)', // Light sage
                c3: 'oklch(78% 0.14 155)', // Medium sage
              }}
              animationDuration={10}
            />
          </motion.div>
        )}
      </motion.div>
    </div>
  )
}

// Medical-themed typing cursor
const TypingCursor = () => {
  return (
    <span className='inline-block w-[1px] h-3 ml-[3px] mb-[-1px] bg-sage-300 animate-blink' />
  )
}

export interface TypewriterProps {
  text: string
  speed?: number
  delay?: number
  onComplete?: () => void
}

const Typewriter = (props: TypewriterProps) => {
  const {text, speed = 30, delay = 0, onComplete} = props
  const [done, setDone] = useState(false)
  const count = useMotionValue(0)
  const rounded = useTransform(count, (latest) => Math.round(latest))
  const displayedText = useTransform(rounded, (latest) => text.slice(0, latest))

  useEffect(() => {
    const controls = animate(count, text.length, {
      delay: delay / 1000,
      duration: (speed * text.length) / 1000,
      ease: 'easeInOut',
      onComplete: () => {
        setDone(true)
        onComplete?.()
      },
    })

    return controls.stop
  }, [text, speed, delay, count, onComplete])

  return <motion.span>{displayedText}</motion.span>
}

export default HueMedicalChat
