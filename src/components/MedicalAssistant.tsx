'use client'

import {useState, useRef, useEffect} from 'react'
import {cn} from '@/lib/utils'
import {
  Bot,
  Send,
  X,
  Calendar,
  User,
  Heart,
  Clock,
  CheckCircle,
  Loader2,
  Image as ImageIcon,
} from 'lucide-react'
import {motion, AnimatePresence} from 'framer-motion'
import SiriOrb from '@/components/SiriOrb'

interface QuickAction {
  id: string
  label: string
  icon: React.ReactNode
  action: string
  disabled?: boolean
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
    disabled: true,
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
    disabled: true,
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

  const renderMessage = (message: {id: string; role: 'user' | 'assistant'; content: string; toolInvocations?: Array<any>}) => {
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
          <div className='flex-shrink-0 w-8 h-8 rounded-full border border-sage-200 bg-white flex items-center justify-center'>
            <Bot className='w-4 h-4 text-sage-800' />
          </div>
        )}

        <div
          className={cn(
            'max-w-[85%] rounded-xl px-4 py-3 text-sm',
            isUser
              ? 'ml-auto text-sage-900 bg-white border border-sage-200 shadow-sm'
              : 'text-sage-900 bg-white border border-sage-200 shadow-sm'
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
            <div className='relative flex flex-col w-96 h-[600px] rounded-2xl overflow-hidden shadow-2xl shadow-black/20 border border-white/20 bg-[url("/48-cool-tone-spatial-gradient.jpg")] bg-cover bg-center'>
              {/* Glass overlay for readability */}
              <div className='absolute inset-0 bg-white/25 backdrop-blur-2xl backdrop-saturate-150' />
              {/* Subtle horizontal lines */}
              <div className='pointer-events-none absolute inset-0 opacity-10 mix-blend-overlay bg-[linear-gradient(to_bottom,rgba(0,0,0,0.15)_1px,transparent_1px)] bg-[length:100%_20px]' />
              {/* Header */}
              <div className='relative z-10 flex items-center justify-between px-4 py-3 border-b border-white/40 bg-white/60'>
                <div className='flex items-center gap-3'>
                  <div className='w-8 h-8 rounded-lg border border-white/70 bg-white flex items-center justify-center'>
                    <ImageIcon className='w-4 h-4 text-sage-800' />
                  </div>
                  <div>
                    <h3 className='font-semibold text-sage-900 leading-none'>Hue Medical Assistant</h3>
                    <p className='text-[11px] text-sage-700 mt-1'>Healthcare scheduling & support</p>
                  </div>
                </div>
                <button
                  onClick={toggleChat}
                  className='p-2 rounded-md text-sage-800 hover:bg-white hover:text-sage-900 transition-colors'
                >
                  <X className='w-5 h-5' />
                </button>
              </div>

              {/* Messages */}
              <div
                ref={messagesContainerRef}
                className='relative z-10 flex-1 p-4 overflow-y-auto space-y-1 scrollbar-thin scrollbar-thumb-sage-300 scrollbar-track-transparent'
              >
                {messages.length === 0 && (
                  <motion.div
                    initial={{opacity: 0, y: 20}}
                    animate={{opacity: 1, y: 0}}
                    transition={{duration: 0.4, delay: 0.1}}
                    className='text-center py-8'
                  >
                    <div className='w-16 h-16 rounded-full border border-sage-200 bg-white flex items-center justify-center mx-auto mb-4 shadow-sm'>
                      <Heart className='w-7 h-7 text-sage-700' />
                    </div>
                    <h4 className='text-sage-900 font-medium mb-2'>
                      Welcome to Hue Medical
                    </h4>
                    <p className='text-sage-700 text-sm mb-4'>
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
                          onClick={() => !action.disabled && handleQuickAction(action.action)}
                          disabled={action.disabled}
                          className={cn(
                            'flex items-center gap-2 p-3 text-xs rounded-lg border transition-colors shadow-sm',
                            action.disabled
                              ? 'bg-white/70 border-sage-200 text-sage-400'
                              : 'bg-white border-sage-200 text-sage-900 hover:bg-sage-50'
                          )}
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
                      <div className='flex-shrink-0 w-8 h-8 rounded-full border border-sage-200 bg-white flex items-center justify-center'>
                        <Bot className='w-4 h-4 text-sage-800 animate-pulse' />
                      </div>
                      <div className='bg-white rounded-xl px-4 py-3 border border-sage-200 shadow-sm'>
                        <div className='flex items-center space-x-1'>
                          <div className='w-2 h-2 bg-sage-500 rounded-full animate-bounce [animation-delay:-0.3s]'></div>
                          <div className='w-2 h-2 bg-sage-500 rounded-full animate-bounce [animation-delay:-0.15s]'></div>
                          <div className='w-2 h-2 bg-sage-500 rounded-full animate-bounce'></div>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}
              </div>

              {/* Input Form */}
              <div className='relative z-10 p-3 border-t border-white/40 bg-white/60'>
                <form onSubmit={handleFormSubmit} className='relative'>
                  <input
                    className='w-full pr-12 bg-white border border-sage-300 rounded-xl px-4 h-11 text-sm text-sage-900 placeholder-sage-500 focus:outline-none focus:ring-2 focus:ring-sage-300 focus:border-sage-400 transition-all'
                    value={input}
                    onChange={handleInputChange}
                    placeholder='Ask about appointments, symptoms, or guidance...'
                    disabled={isLoading}
                  />
                  <button
                    type='submit'
                    disabled={isLoading || !input.trim()}
                    className='absolute right-1.5 top-1.5 h-8 w-8 rounded-lg border border-sage-700 bg-sage-700 text-white hover:bg-sage-600 disabled:opacity-50 disabled:cursor-not-allowed grid place-items-center transition-colors'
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
                    className='mt-2 text-xs text-sage-700 hover:text-sage-900 transition-colors'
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
          'absolute bottom-10 right-10 p-2 rounded-full text-white shadow-xl focus:outline-none focus:ring-4 focus:ring-white/20 transition-all duration-300 overflow-hidden border border-white/15 bg-white/10 hover:bg-white/20',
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

        {/* Subtle glow */}
        <div className='absolute inset-0 rounded-full bg-white/20 blur-[2px] opacity-30 pointer-events-none' />
      </motion.button>
    </div>
  )
}
