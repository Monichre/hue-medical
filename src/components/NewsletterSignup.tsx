'use client'

import React, { useState } from 'react'
import { Mail, CheckCircle, Loader2, AlertCircle, Heart, Brain } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'

interface NewsletterFormData {
  email: string
  firstName: string
  interests: string[]
  isWaitlist: boolean
}

const interestOptions = [
  { id: 'therapy', label: 'Individual Therapy', icon: <Heart className="w-4 h-4" /> },
  { id: 'medication', label: 'Medication Management', icon: <Brain className="w-4 h-4" /> },
  { id: 'addiction', label: 'Addiction Recovery', icon: <Heart className="w-4 h-4" /> },
  { id: 'couples', label: 'Couples Counseling', icon: <Heart className="w-4 h-4" /> },
  { id: 'group', label: 'Group Therapy', icon: <Heart className="w-4 h-4" /> },
  { id: 'wellness', label: 'Wellness Tips', icon: <Brain className="w-4 h-4" /> }
]

interface NewsletterSignupProps {
  variant?: 'default' | 'waitlist' | 'inline'
  className?: string
  title?: string
  description?: string
}

export function NewsletterSignup({ 
  variant = 'default', 
  className = '',
  title,
  description 
}: NewsletterSignupProps) {
  const [formData, setFormData] = useState<NewsletterFormData>({
    email: '',
    firstName: '',
    interests: [],
    isWaitlist: variant === 'waitlist'
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleInterestToggle = (interestId: string) => {
    setFormData(prev => ({
      ...prev,
      interests: prev.interests.includes(interestId)
        ? prev.interests.filter(id => id !== interestId)
        : [...prev.interests, interestId]
    }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    setError(null)

    try {
      const response = await fetch('/api/newsletter', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          email: formData.email,
          firstName: formData.firstName,
          interests: formData.interests,
          source: variant === 'waitlist' ? 'waitlist-signup' : 'newsletter-signup',
          isWaitlist: formData.isWaitlist
        }),
      })

      const result = await response.json()
      
      if (!result.success) {
        throw new Error(result.error || 'Failed to subscribe')
      }

      setIsSubmitted(true)
    } catch (err) {
      console.error('Newsletter signup error:', err)
      setError(err instanceof Error ? err.message : 'An unexpected error occurred')
    } finally {
      setIsSubmitting(false)
    }
  }

  const getTitle = () => {
    if (title) return title
    if (variant === 'waitlist') return 'Join Our Waitlist'
    if (variant === 'inline') return 'Stay Connected'
    return 'Get Mental Health Resources'
  }

  const getDescription = () => {
    if (description) return description
    if (variant === 'waitlist') return 'Be the first to know when we launch our new services and features.'
    if (variant === 'inline') return 'Subscribe for mental health tips and updates.'
    return 'Receive evidence-based mental health tips, recovery resources, and updates on our services.'
  }

  if (isSubmitted) {
    return (
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className={`bg-gradient-to-br from-sage-50 to-sage-100 p-6 rounded-2xl border border-sage-200 text-center ${className}`}
      >
        <CheckCircle className="w-12 h-12 text-sage-600 mx-auto mb-4" />
        <h3 className="text-xl font-semibold text-sage-900 mb-2">
          {variant === 'waitlist' ? 'You\'re on the list!' : 'Welcome aboard! 🌱'}
        </h3>
        <p className="text-sage-700 mb-4">
          {variant === 'waitlist' 
            ? 'We\'ll notify you as soon as we launch our new features.' 
            : 'Check your email for a welcome message with helpful resources.'
          }
        </p>
        <button
          onClick={() => {
            setIsSubmitted(false)
            setFormData({
              email: '',
              firstName: '',
              interests: [],
              isWaitlist: variant === 'waitlist'
            })
          }}
          className="text-sage-600 hover:text-sage-700 text-sm underline"
        >
          Subscribe another email
        </button>
      </motion.div>
    )
  }

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className={`bg-white rounded-2xl border border-sage-200 overflow-hidden ${className}`}
    >
      {variant !== 'inline' && (
        <div className="bg-gradient-to-r from-sage-600 to-sage-700 px-6 py-8 text-center">
          <Mail className="w-12 h-12 text-sage-100 mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-white mb-2">{getTitle()}</h2>
          <p className="text-sage-100 opacity-90">{getDescription()}</p>
        </div>
      )}
      
      <div className={variant === 'inline' ? 'p-4' : 'p-6'}>
        {variant === 'inline' && (
          <div className="mb-4">
            <h3 className="text-lg font-semibold text-sage-900 mb-1">{getTitle()}</h3>
            <p className="text-sage-600 text-sm">{getDescription()}</p>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          {error && (
            <motion.div 
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              className="p-3 bg-red-50 border border-red-200 rounded-lg flex items-start gap-2"
            >
              <AlertCircle className="w-4 h-4 text-red-600 flex-shrink-0 mt-0.5" />
              <div>
                <p className="text-red-800 text-sm font-medium">Subscription Failed</p>
                <p className="text-red-700 text-xs mt-1">{error}</p>
              </div>
            </motion.div>
          )}
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label htmlFor="firstName" className="block text-sm font-medium text-sage-900 mb-1">
                First Name
              </label>
              <input
                type="text"
                id="firstName"
                name="firstName"
                value={formData.firstName}
                onChange={handleInputChange}
                className="w-full px-3 py-2 border border-sage-300 rounded-lg focus:ring-2 focus:ring-sage-500 focus:border-sage-500 transition-colors"
                placeholder="Your first name"
                disabled={isSubmitting}
              />
            </div>
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-sage-900 mb-1">
                Email Address *
              </label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleInputChange}
                className="w-full px-3 py-2 border border-sage-300 rounded-lg focus:ring-2 focus:ring-sage-500 focus:border-sage-500 transition-colors"
                placeholder="your@email.com"
                required
                disabled={isSubmitting}
              />
            </div>
          </div>

          {variant !== 'waitlist' && (
            <div>
              <label className="block text-sm font-medium text-sage-900 mb-3">
                Interested in (optional):
              </label>
              <div className="grid grid-cols-2 gap-2">
                {interestOptions.map((interest) => (
                  <motion.button
                    key={interest.id}
                    type="button"
                    onClick={() => handleInterestToggle(interest.id)}
                    className={`p-2 rounded-lg border text-left transition-all ${
                      formData.interests.includes(interest.id)
                        ? 'bg-sage-100 border-sage-500 text-sage-900'
                        : 'bg-sage-50 border-sage-200 text-sage-700 hover:border-sage-300'
                    }`}
                    disabled={isSubmitting}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <div className="flex items-center gap-2">
                      {interest.icon}
                      <span className="text-sm">{interest.label}</span>
                    </div>
                  </motion.button>
                ))}
              </div>
            </div>
          )}

          {variant === 'waitlist' && (
            <div className="p-3 bg-sage-50 rounded-lg border border-sage-200">
              <p className="text-sage-700 text-sm">
                <strong>What to expect:</strong> Early access to new features, special launch offers, 
                and the latest mental health resources.
              </p>
            </div>
          )}

          <button
            type="submit"
            disabled={isSubmitting || !formData.email.trim()}
            className={`w-full py-3 px-4 rounded-lg font-medium transition-all duration-200 flex items-center justify-center gap-2 ${
              variant === 'inline'
                ? 'bg-sage-600 text-white hover:bg-sage-700'
                : 'bg-gradient-to-r from-sage-600 to-sage-700 text-white hover:from-sage-700 hover:to-sage-800'
            } disabled:opacity-50 disabled:cursor-not-allowed`}
          >
            {isSubmitting ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                {variant === 'waitlist' ? 'Joining...' : 'Subscribing...'}
              </>
            ) : (
              <>
                <Mail className="w-4 h-4" />
                {variant === 'waitlist' ? 'Join Waitlist' : 'Subscribe'}
              </>
            )}
          </button>
        </form>

        <p className="text-xs text-sage-500 text-center mt-4">
          We respect your privacy. Unsubscribe at any time.
        </p>
      </div>
    </motion.div>
  )
}