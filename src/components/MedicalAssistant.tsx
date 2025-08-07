'use client'

import {useState, useRef, useEffect} from 'react'
import {cn} from '@/lib/utils'
import {
  Bot,
  MessageSquare,
  Send,
  X,
  Calendar,
  User,
  Heart,
  MessageCircle,
  Phone,
  Clock,
  MapPin,
  Video,
  CheckCircle,
  AlertCircle,
  Loader2,
} from 'lucide-react'
import {motion, AnimatePresence} from 'framer-motion'
import SiriOrb from '@/components/SiriOrb'

interface QuickAction {
  id: string
  label: string
  icon: React.ReactNode
  action: string
}

const quickActions: QuickAction[] = [
  {
    id: 'schedule',
    label: 'Schedule Appointment',
    icon: <Calendar className='w-4 h-4' />,
    action: "I'd like to schedule an appointment",
  },
  {
    id: 'reschedule',
    label: 'Reschedule',
    icon: <Clock className='w-4 h-4' />,
    action: 'I need to reschedule my appointment',
  },
  {
    id: 'symptoms',
    label: 'Discuss Symptoms',
    icon: <Heart className='w-4 h-4' />,
    action: 'I want to discuss my symptoms',
  },
  {
    id: 'info',
    label: 'Update Information',
    icon: <User className='w-4 h-4' />,
    action: 'I need to update my information',
  },
]

interface MessageActions {
  toolInvocations?: any[]
  finishReason?: string
}

export function MedicalAssistant() {
  const [isOpen, setIsOpen] = useState(false)
  const [isTyping, setIsTyping] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [input, setInput] = useState('')
  const [messages, setMessages] = useState<
    Array<{id: string; role: 'user' | 'assistant'; content: string}>
  >([])

  const messagesContainerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (messagesContainerRef.current) {
      messagesContainerRef.current.scrollTop =
        messagesContainerRef.current.scrollHeight
    }
  }, [messages])

  const toggleChat = () => setIsOpen(!isOpen)

  const stop = () => {
    setIsLoading(false)
    setIsTyping(false)
  }

  const handleQuickAction = async (action: string) => {
    const userMessage = {
      id: Date.now().toString(),
      role: 'user' as const,
      content: action,
    }

    setMessages((prev) => [...prev, userMessage])
    setIsTyping(true)
    setIsLoading(true)

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({
          messages: [...messages, userMessage],
        }),
      })

      if (response.ok) {
        const data = await response.json()
        const assistantMessage = {
          id: (Date.now() + 1).toString(),
          role: 'assistant' as const,
          content:
            data.content || "Thank you for your message. I'm here to help!",
        }
        setMessages((prev) => [...prev, assistantMessage])
      }
    } catch (error) {
      console.error('Error sending message:', error)
    } finally {
      setIsTyping(false)
      setIsLoading(false)
    }
  }

  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!input.trim()) return

    const userMessage = {
      id: Date.now().toString(),
      role: 'user' as const,
      content: input,
    }

    setMessages((prev) => [...prev, userMessage])
    setInput('')
    setIsTyping(true)
    setIsLoading(true)

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({
          messages: [...messages, userMessage],
        }),
      })

      if (response.ok) {
        const data = await response.json()
        const assistantMessage = {
          id: (Date.now() + 1).toString(),
          role: 'assistant' as const,
          content:
            data.content || "Thank you for your message. I'm here to help!",
        }
        setMessages((prev) => [...prev, assistantMessage])
      }
    } catch (error) {
      console.error('Error sending message:', error)
    } finally {
      setIsTyping(false)
      setIsLoading(false)
    }
  }

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setInput(e.target.value)
  }

  const renderMessage = (message: any) => {
    const isUser = message.role === 'user'
    const isAssistant = message.role === 'assistant'

    return (
      <motion.div
        initial={{opacity: 0, y: 10}}
        animate={{opacity: 1, y: 0}}
        transition={{duration: 0.3, ease: 'easeOut'}}
        key={message.id}
        className={cn(
          'flex gap-3 mb-4 ',
          isUser ? 'justify-end' : 'justify-start'
        )}
      >
        {isAssistant && (
          <div className='flex-shrink-0 w-8 h-8 rounded-full bg-gradient-to-br from-sage-500 to-sage-600 flex items-center justify-center'>
            <Bot className='w-4 h-4 text-white' />
          </div>
        )}

        <div
          className={cn(
            'max-w-[85%] rounded-xl px-4 py-3 text-sm',
            isUser
              ? 'bg-gradient-to-br from-sage-600 to-sage-700 text-white ml-auto'
              : 'bg-sage-800/50 backdrop-blur text-sage-100 border border-sage-700/30'
          )}
        >
          <div className='whitespace-pre-wrap'>{message.content}</div>

          {/* Tool invocations */}
          {message.toolInvocations && message.toolInvocations.length > 0 && (
            <div className='mt-3 space-y-2'>
              {message.toolInvocations.map((invocation: any, index: number) => (
                <div
                  key={index}
                  className='p-2 bg-sage-900/30 rounded-lg border border-sage-600/20'
                >
                  <div className='flex items-center gap-2 text-xs text-sage-300 mb-1'>
                    {invocation.toolName === 'scheduleAppointment' && (
                      <Calendar className='w-3 h-3' />
                    )}
                    {invocation.toolName === 'savePatientInfo' && (
                      <User className='w-3 h-3' />
                    )}
                    {invocation.toolName === 'checkAvailability' && (
                      <Clock className='w-3 h-3' />
                    )}
                    <span className='capitalize'>
                      {invocation.toolName.replace(/([A-Z])/g, ' $1')}
                    </span>
                    {invocation.state === 'call' && (
                      <Loader2 className='w-3 h-3 animate-spin' />
                    )}
                    {invocation.state === 'result' && (
                      <CheckCircle className='w-3 h-3 text-sage-400' />
                    )}
                  </div>

                  {invocation.state === 'result' && invocation.result && (
                    <div className='text-xs text-sage-200'>
                      {typeof invocation.result === 'string'
                        ? invocation.result
                        : JSON.stringify(invocation.result, null, 2)}
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>

        {isUser && (
          <div className='flex-shrink-0 w-8 h-8 rounded-full bg-gradient-to-br from-sage-300 to-sage-400 flex items-center justify-center'>
            <User className='w-4 h-4 text-sage-800' />
          </div>
        )}
      </motion.div>
    )
  }

  return (
    <div className='fixed bottom-6 right-6 z-50 '>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{opacity: 0, scale: 0.9, y: 10}}
            animate={{opacity: 1, scale: 1, y: 0}}
            exit={{opacity: 0, scale: 0.9, y: 10}}
            transition={{
              duration: 0.3,
              ease: [0.25, 0.46, 0.45, 0.94],
              type: 'spring',
              stiffness: 300,
              damping: 30,
            }}
            className='mb-4'
          >
            <div className='flex flex-col w-96 h-[600px] bg-sage-900/95 backdrop-blur-xl rounded-2xl border border-sage-700/30 shadow-2xl shadow-black/20 overflow-hidden bg-[url("/48-cool-tone-spatial-gradient.jpg")] bg-cover bg-center'>
              {/* Header */}
              <div className='flex items-center justify-between p-4 border-b border-sage-700/30 bg-gradient-to-r from-sage-800/50 to-sage-900/50'>
                <div className='flex items-center gap-3'>
                  <div className='w-10 h-10 rounded-xl bg-gradient-to-br from-sage-500 to-sage-600 flex items-center justify-center'>
                    <Bot className='w-5 h-5 text-white' />
                  </div>
                  <div>
                    <h3 className='font-semibold text-sage-100'>
                      Hue Medical Assistant
                    </h3>
                    <p className='text-xs text-sage-300'>
                      Healthcare scheduling & support
                    </p>
                  </div>
                </div>
                <button
                  onClick={toggleChat}
                  className='p-2 rounded-lg text-sage-400 hover:bg-sage-700/50 hover:text-sage-100 transition-colors'
                >
                  <X className='w-5 h-5' />
                </button>
              </div>

              {/* Messages */}
              <div
                ref={messagesContainerRef}
                className='flex-1 p-4 overflow-y-auto space-y-1 scrollbar-thin scrollbar-thumb-sage-600 scrollbar-track-sage-900'
              >
                {messages.length === 0 && (
                  <motion.div
                    initial={{opacity: 0, y: 20}}
                    animate={{opacity: 1, y: 0}}
                    transition={{duration: 0.4, delay: 0.1}}
                    className='text-center py-8'
                  >
                    <div className='w-16 h-16 rounded-full bg-gradient-to-br from-sage-500 to-sage-600 flex items-center justify-center mx-auto mb-4'>
                      <Heart className='w-8 h-8 text-white' />
                    </div>
                    <h4 className='text-sage-100 font-medium mb-2'>
                      Welcome to Hue Medical
                    </h4>
                    <p className='text-sage-300 text-sm mb-4'>
                      I'm here to help with appointments, questions, and
                      healthcare guidance.
                    </p>

                    <div className='grid grid-cols-2 gap-2 max-w-sm mx-auto'>
                      {quickActions.map((action, index) => (
                        <motion.button
                          key={action.id}
                          initial={{opacity: 0, y: 10}}
                          animate={{opacity: 1, y: 0}}
                          transition={{duration: 0.3, delay: 0.2 + index * 0.1}}
                          onClick={() => handleQuickAction(action.action)}
                          className='flex items-center gap-2 p-3 text-xs bg-sage-800/30 border border-sage-700/30 rounded-lg hover:bg-sage-700/30 hover:border-sage-600/30 transition-colors text-sage-200'
                        >
                          {action.icon}
                          <span>{action.label}</span>
                        </motion.button>
                      ))}
                    </div>
                  </motion.div>
                )}

                {messages.map(renderMessage)}

                {/* Typing indicator */}
                {isLoading && (
                  <motion.div
                    initial={{opacity: 0, y: 10}}
                    animate={{opacity: 1, y: 0}}
                    transition={{duration: 0.3}}
                    className='flex justify-start'
                  >
                    <div className='flex items-center gap-3'>
                      <div className='flex-shrink-0 w-8 h-8 rounded-full bg-gradient-to-br from-sage-500 to-sage-600 flex items-center justify-center'>
                        <Bot className='w-4 h-4 text-white animate-pulse' />
                      </div>
                      <div className='bg-sage-800/50 backdrop-blur rounded-xl px-4 py-3 border border-sage-700/30'>
                        <div className='flex items-center space-x-1'>
                          <div className='w-2 h-2 bg-sage-400 rounded-full animate-bounce [animation-delay:-0.3s]'></div>
                          <div className='w-2 h-2 bg-sage-400 rounded-full animate-bounce [animation-delay:-0.15s]'></div>
                          <div className='w-2 h-2 bg-sage-400 rounded-full animate-bounce'></div>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}
              </div>

              {/* Input Form */}
              <div className='p-4 border-t border-sage-700/30 bg-sage-800/20'>
                <form
                  onSubmit={handleFormSubmit}
                  className='flex items-center gap-2'
                >
                  <input
                    className='flex-1 bg-sage-800/50 border border-sage-600/30 rounded-xl px-4 py-2.5 text-sm text-sage-100 placeholder-sage-400 focus:outline-none focus:ring-2 focus:ring-sage-500/50 focus:border-sage-500/50 transition-all'
                    value={input}
                    onChange={handleInputChange}
                    placeholder='Ask about appointments, symptoms, or health questions...'
                    disabled={isLoading}
                  />
                  <button
                    type='submit'
                    disabled={isLoading || !input.trim()}
                    className='p-2.5 rounded-xl bg-gradient-to-br from-sage-600 to-sage-700 text-white hover:from-sage-500 hover:to-sage-600 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 hover:shadow-lg'
                  >
                    {isLoading ? (
                      <Loader2 className='w-4 h-4 animate-spin' />
                    ) : (
                      <Send className='w-4 h-4' />
                    )}
                  </button>
                </form>

                {isLoading && (
                  <button
                    onClick={stop}
                    className='mt-2 text-xs text-sage-400 hover:text-sage-300 transition-colors'
                  >
                    Stop generating
                  </button>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Toggle Button */}
      <motion.button
        onClick={toggleChat}
        className={cn(
          'absolute bottom-10 right-10 p-2 bg-gradient-to-br from-sage-600 to-sage-700 rounded-full text-white shadow-xl hover:shadow-2xl hover:from-sage-500 hover:to-sage-600 focus:outline-none focus:ring-4 focus:ring-sage-500/30 transition-all duration-300 overflow-hidden',
          isOpen
            ? 'scale-95 opacity-0 pointer-events-none'
            : 'scale-100 opacity-100'
        )}
        whileHover={{scale: 1.05}}
        whileTap={{scale: 0.95}}
      >
        <SiriOrb
          size='40px'
          colors={{
            bg: 'oklch(95% 0.02 264.695)',
            c1: 'oklch(90% 0.15 152)', // Bright sage green
            c2: 'oklch(85% 0.12 150)', // Light sage
            c3: 'oklch(88% 0.14 155)', // Medium sage
          }}
          animationDuration={15}
          className='relative z-10'
        />

        {/* Notification dot for new features */}
        <div className='absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full animate-pulse z-20' />

        {/* Pulse animation */}
        <div className='absolute inset-0 rounded-full bg-sage-500 animate-ping opacity-20' />
      </motion.button>
    </div>
  )
}
