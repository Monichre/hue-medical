'use client'
import React, {useState, useRef} from 'react'
import {useFadeIn} from '../hooks/useParallax'
import {CheckCircle, Loader2, AlertCircle, Mail} from 'lucide-react'

interface FormData {
  name: string
  email: string
  phone: string
  service: string
  message: string
  isUrgent: boolean
  preferredContact: 'email' | 'phone' | 'either'
  subscribeNewsletter: boolean
}

export const BookingForm = () => {
  const [step, setStep] = useState(1)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [formData, setFormData] = useState<FormData>({
    name: '',
    email: '',
    phone: '',
    service: '',
    message: '',
    isUrgent: false,
    preferredContact: 'email',
    subscribeNewsletter: true,
  })

  const contentRef = useRef<HTMLDivElement>(null)
  const formRef = useRef<HTMLDivElement>(null)
  const stepsRef = useRef<HTMLDivElement>(null)
  const {style: contentStyle} = useFadeIn(contentRef)
  const {style: formStyle} = useFadeIn(formRef, {
    delay: 0.2,
  })
  const {style: stepsStyle} = useFadeIn(stepsRef, {
    delay: 0.1,
  })

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    const {name, value, type} = e.target
    const checked =
      type === 'checkbox' ? (e.target as HTMLInputElement).checked : undefined

    setFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }))
  }

  const nextStep = () => {
    setStep(2)
  }

  const prevStep = () => {
    setStep(1)
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    setError(null)

    try {
      // Submit contact form
      const contactResponse = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          phone: formData.phone,
          subject: `Booking Request: ${formData.service}`,
          message: formData.message || 'No additional information provided.',
          isUrgent: formData.isUrgent,
          preferredContact: formData.preferredContact,
        }),
      })

      const contactResult = await contactResponse.json()

      if (!contactResult.success) {
        throw new Error(contactResult.error || 'Failed to submit contact form')
      }

      // Subscribe to newsletter if requested
      if (formData.subscribeNewsletter) {
        try {
          await fetch('/api/newsletter', {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
            },
            body: JSON.stringify({
              email: formData.email,
              firstName: formData.name.split(' ')[0],
              interests: ['therapy', 'mental health'],
              source: 'booking-form',
              isWaitlist: false,
            }),
          })
        } catch (newsletterError) {
          console.warn('Newsletter signup failed:', newsletterError)
          // Don't fail the main form if newsletter signup fails
        }
      }

      setIsSubmitted(true)
    } catch (err) {
      console.error('Form submission error:', err)
      setError(
        err instanceof Error ? err.message : 'An unexpected error occurred'
      )
    } finally {
      setIsSubmitting(false)
    }
  }
  return (
    <section
      id='contact'
      className='py-24 md:py-32 px-6 md:px-12 overflow-hidden'
    >
      <div className='max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16'>
        <div ref={contentRef} style={contentStyle}>
          <h2 className=' font-bold text-4xl md:text-5xl leading-tight'>
            Begin Your Journey
          </h2>
          <div className='w-24 h-px bg-[#C6B8A3] mt-6 mb-8'></div>
          <p className='text-lg leading-relaxed mb-8 font-light'>
            Take the first step toward elevated care for your mind and body. Our
            patient coordinators will guide you through the process of finding
            the right clinician and approach for your needs.
          </p>
          <div
            ref={stepsRef}
            className='space-y-6 mb-8 stagger-animation'
            style={stepsStyle}
          >
            <div className='flex items-start transform transition-transform duration-500 hover:translate-x-2'>
              <div className='w-10 h-10 flex items-center justify-center bg-[#1C3B30] text-[#F5F4F2] mr-4'>
                1
              </div>
              <div>
                <h3 className='font-medium text-lg mb-1'>
                  Initial Consultation
                </h3>
                <p className='text-[#0A0A0A]/70 font-light'>
                  A 15-minute call to understand your needs and match you with
                  the right clinician.
                </p>
              </div>
            </div>
            <div className='flex items-start transform transition-transform duration-500 hover:translate-x-2'>
              <div className='w-10 h-10 flex items-center justify-center bg-[#1C3B30] text-[#F5F4F2] mr-4'>
                2
              </div>
              <div>
                <h3 className='font-medium text-lg mb-1'>First Session</h3>
                <p className='text-[#0A0A0A]/70 font-light'>
                  A comprehensive 50-minute assessment to establish goals and
                  develop a treatment plan.
                </p>
              </div>
            </div>
            <div className='flex items-start transform transition-transform duration-500 hover:translate-x-2'>
              <div className='w-10 h-10 flex items-center justify-center bg-[#1C3B30] text-[#F5F4F2] mr-4'>
                3
              </div>
              <div>
                <h3 className='font-medium text-lg mb-1'>Ongoing Care</h3>
                <p className='text-[#0A0A0A]/70 font-light'>
                  Regular sessions tailored to your schedule and needs, with
                  progress assessments.
                </p>
              </div>
            </div>
          </div>
        </div>
        <div
          ref={formRef}
          className='bg-white p-8 md:p-12 shadow-sm'
          style={{
            ...formStyle,
            transition: 'all 0.8s cubic-bezier(0.16, 1, 0.3, 1)',
          }}
        >
          <div className='mb-8'>
            <div className='flex items-center mb-4'>
              <div
                className={`h-1 flex-1 transition-all duration-500 ease-out ${
                  step >= 1 ? 'bg-[#1C3B30]' : 'bg-[#C6B8A3]/30'
                }`}
              ></div>
              <div
                className={`h-1 flex-1 transition-all duration-500 ease-out ${
                  step >= 2 ? 'bg-[#1C3B30]' : 'bg-[#C6B8A3]/30'
                }`}
              ></div>
            </div>
            <div className='text-sm text-[#0A0A0A]/70 font-light'>
              Step {step} of 2:{' '}
              {step === 1 ? 'Your Information' : 'Service Details'}
            </div>
          </div>
          {isSubmitted ? (
            <div className='text-center py-8 animate-fadeIn'>
              <div className='mb-6'>
                <CheckCircle className='w-16 h-16 text-green-600 mx-auto mb-4' />
                <h3 className='text-2xl font-semibold text-[#1C3B30] mb-2'>
                  Thank You!
                </h3>
                <p className='text-[#0A0A0A]/70 leading-relaxed'>
                  Your booking request has been submitted successfully. Our team
                  will contact you within 24 hours to confirm your appointment.
                </p>
              </div>

              <div className='bg-[#F5F4F2] p-4 rounded-lg border border-[#C6B8A3] text-left'>
                <h4 className='font-medium mb-2'>What happens next?</h4>
                <ul className='text-sm text-[#0A0A0A]/70 space-y-1'>
                  <li>✓ Check your email for a confirmation message</li>
                  <li>
                    ✓ Our patient coordinator will call you within 24 hours
                  </li>
                  <li>✓ We'll schedule your initial consultation</li>
                  {formData.subscribeNewsletter && (
                    <li>
                      ✓ You'll receive helpful mental health resources via email
                    </li>
                  )}
                </ul>
              </div>

              <button
                onClick={() => {
                  setIsSubmitted(false)
                  setStep(1)
                  setFormData({
                    name: '',
                    email: '',
                    phone: '',
                    service: '',
                    message: '',
                    isUrgent: false,
                    preferredContact: 'email',
                    subscribeNewsletter: true,
                  })
                }}
                className='mt-6 text-[#1C3B30] hover:underline text-sm'
              >
                Submit another request
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit}>
              {error && (
                <div className='mb-6 p-4 bg-red-50 border border-red-200 rounded-lg flex items-start gap-3'>
                  <AlertCircle className='w-5 h-5 text-red-600 flex-shrink-0 mt-0.5' />
                  <div>
                    <p className='text-red-800 font-medium'>
                      Submission Failed
                    </p>
                    <p className='text-red-700 text-sm mt-1'>{error}</p>
                  </div>
                </div>
              )}

              {step === 1 ? (
                <div className='space-y-6 animate-fadeIn'>
                  <div>
                    <label
                      htmlFor='name'
                      className='block text-sm font-medium mb-2'
                    >
                      Full Name
                    </label>
                    <input
                      type='text'
                      id='name'
                      name='name'
                      value={formData.name}
                      onChange={handleChange}
                      className='w-full p-3 border border-[#C6B8A3] focus:outline-none focus:ring-2 focus:ring-[#E8D8D4] transition-all duration-300'
                      required
                      disabled={isSubmitting}
                    />
                  </div>
                  <div>
                    <label
                      htmlFor='email'
                      className='block text-sm font-medium mb-2'
                    >
                      Email Address
                    </label>
                    <input
                      type='email'
                      id='email'
                      name='email'
                      value={formData.email}
                      onChange={handleChange}
                      className='w-full p-3 border border-[#C6B8A3] focus:outline-none focus:ring-2 focus:ring-[#E8D8D4] transition-all duration-300'
                      required
                      disabled={isSubmitting}
                    />
                  </div>
                  <div>
                    <label
                      htmlFor='phone'
                      className='block text-sm font-medium mb-2'
                    >
                      Phone Number
                    </label>
                    <input
                      type='tel'
                      id='phone'
                      name='phone'
                      value={formData.phone}
                      onChange={handleChange}
                      className='w-full p-3 border border-[#C6B8A3] focus:outline-none focus:ring-2 focus:ring-[#E8D8D4] transition-all duration-300'
                      required
                      disabled={isSubmitting}
                    />
                  </div>

                  <div>
                    <label className='block text-sm font-medium mb-2'>
                      Preferred Contact Method
                    </label>
                    <div className='grid grid-cols-3 gap-2'>
                      {(['email', 'phone', 'either'] as const).map((method) => (
                        <label
                          key={method}
                          className='flex items-center p-2 border border-[#C6B8A3] rounded cursor-pointer hover:bg-[#F5F4F2] transition-colors'
                        >
                          <input
                            type='radio'
                            name='preferredContact'
                            value={method}
                            checked={formData.preferredContact === method}
                            onChange={handleChange}
                            className='mr-2'
                            disabled={isSubmitting}
                          />
                          <span className='text-sm capitalize'>{method}</span>
                        </label>
                      ))}
                    </div>
                  </div>

                  <button
                    type='button'
                    onClick={nextStep}
                    disabled={isSubmitting}
                    className='w-full bg-[#1C3B30] text-[#F5F4F2] py-3 px-6 font-medium hover:bg-opacity-90 transition-all duration-300 hover:translate-y-[-2px] disabled:opacity-50 disabled:cursor-not-allowed'
                  >
                    Continue
                  </button>
                </div>
              ) : (
                <div className='space-y-6 animate-fadeIn'>
                  <div>
                    <label
                      htmlFor='service'
                      className='block text-sm font-medium mb-2'
                    >
                      Service Interested In
                    </label>
                    <select
                      id='service'
                      name='service'
                      value={formData.service}
                      onChange={handleChange}
                      className='w-full p-3 border border-[#C6B8A3] focus:outline-none focus:ring-2 focus:ring-[#E8D8D4] transition-all duration-300'
                      required
                      disabled={isSubmitting}
                    >
                      <option value=''>Select a service</option>
                      <option value='Individual Therapy'>
                        Individual Therapy
                      </option>
                      <option value='Medication Management'>
                        Medication Management
                      </option>
                      <option value='Couples Counseling'>
                        Couples Counseling
                      </option>
                      <option value='Group Therapy'>Group Therapy</option>
                      <option value='Addiction Recovery'>
                        Addiction Recovery Programs
                      </option>
                      <option value='Crisis Intervention'>
                        Crisis Intervention
                      </option>
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor='message'
                      className='block text-sm font-medium mb-2'
                    >
                      Additional Information
                    </label>
                    <textarea
                      id='message'
                      name='message'
                      value={formData.message}
                      onChange={handleChange}
                      rows={4}
                      className='w-full p-3 border border-[#C6B8A3] focus:outline-none focus:ring-2 focus:ring-[#E8D8D4] transition-all duration-300'
                      placeholder='Please share any specific concerns, preferred appointment times, or other relevant information...'
                      disabled={isSubmitting}
                    />
                  </div>

                  <div className='space-y-3'>
                    <label className='flex items-start gap-3 cursor-pointer'>
                      <input
                        type='checkbox'
                        name='isUrgent'
                        checked={formData.isUrgent}
                        onChange={handleChange}
                        className='mt-1'
                        disabled={isSubmitting}
                      />
                      <div>
                        <span className='text-sm font-medium'>
                          This is urgent
                        </span>
                        <p className='text-xs text-[#0A0A0A]/60'>
                          Check if you need immediate assistance or have safety
                          concerns
                        </p>
                      </div>
                    </label>

                    <label className='flex items-start gap-3 cursor-pointer'>
                      <input
                        type='checkbox'
                        name='subscribeNewsletter'
                        checked={formData.subscribeNewsletter}
                        onChange={handleChange}
                        className='mt-1'
                        disabled={isSubmitting}
                      />
                      <div>
                        <span className='text-sm font-medium flex items-center gap-2'>
                          <Mail className='w-4 h-4' />
                          Subscribe to our newsletter
                        </span>
                        <p className='text-xs text-[#0A0A0A]/60'>
                          Receive mental health tips, resources, and updates
                        </p>
                      </div>
                    </label>
                  </div>

                  <div className='flex space-x-4'>
                    <button
                      type='button'
                      onClick={prevStep}
                      disabled={isSubmitting}
                      className='flex-1 border border-[#1C3B30] text-[#1C3B30] py-3 px-6 font-medium hover:bg-[#1C3B30]/5 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed'
                    >
                      Back
                    </button>
                    <button
                      type='submit'
                      disabled={isSubmitting}
                      className='flex-1 bg-[#1C3B30] text-[#F5F4F2] py-3 px-6 font-medium hover:bg-opacity-90 transition-all duration-300 hover:translate-y-[-2px] disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2'
                    >
                      {isSubmitting ? (
                        <>
                          <Loader2 className='w-4 h-4 animate-spin' />
                          Submitting...
                        </>
                      ) : (
                        'Book a Session'
                      )}
                    </button>
                  </div>
                </div>
              )}
            </form>
          )}
        </div>
      </div>
    </section>
  )
}
