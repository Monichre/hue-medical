'use client'
import React, {useState, useRef} from 'react'
import {useFadeIn} from '../hooks/useParallax'
export const BookingForm = () => {
  const [step, setStep] = useState(1)
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    service: '',
    message: '',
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
    const {name, value} = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))
  }
  const nextStep = () => {
    setStep(2)
  }
  const prevStep = () => {
    setStep(1)
  }
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // In a real application, you would handle form submission here
    alert('Form submitted successfully!')
  }
  return (
    <section
      id='contact'
      className='py-24 md:py-32 px-6 md:px-12 overflow-hidden'
    >
      <div className='max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16'>
        <div ref={contentRef} style={contentStyle}>
          <h2 className='font-serif font-bold text-4xl md:text-5xl leading-tight'>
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
          <form onSubmit={handleSubmit}>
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
                  />
                </div>
                <button
                  type='button'
                  onClick={nextStep}
                  className='w-full bg-[#1C3B30] text-[#F5F4F2] py-3 px-6 font-medium hover:bg-opacity-90 transition-all duration-300 hover:translate-y-[-2px]'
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
                  >
                    <option value=''>Select a service</option>
                    <option value='individual'>Individual Therapy</option>
                    <option value='medication'>Medication Management</option>
                    <option value='couples'>Couples Counseling</option>
                    <option value='specialized'>Specialized Programs</option>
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
                  ></textarea>
                </div>
                <div className='flex space-x-4'>
                  <button
                    type='button'
                    onClick={prevStep}
                    className='flex-1 border border-[#1C3B30] text-[#1C3B30] py-3 px-6 font-medium hover:bg-[#1C3B30]/5 transition-all duration-300'
                  >
                    Back
                  </button>
                  <button
                    type='submit'
                    className='flex-1 bg-[#1C3B30] text-[#F5F4F2] py-3 px-6 font-medium hover:bg-opacity-90 transition-all duration-300 hover:translate-y-[-2px]'
                  >
                    Book a Session
                  </button>
                </div>
              </div>
            )}
          </form>
        </div>
      </div>
    </section>
  )
}
