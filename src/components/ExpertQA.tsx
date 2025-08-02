'use client'
import React, {useState, useRef} from 'react'
import {ChevronDownIcon} from 'lucide-react'
import {useParallax, useFadeIn} from '../hooks/useParallax'
export const ExpertQA = () => {
  const [openQuestion, setOpenQuestion] = useState(0)
  const imageRef = useRef<HTMLDivElement>(null)
  const contentRef = useRef<HTMLDivElement>(null)
  const quoteRef = useRef<HTMLQuoteElement>(null)
  const {style: imageStyle} = useParallax(imageRef, {
    speed: 0.15,
  })
  const {style: contentStyle} = useFadeIn(contentRef)
  const {style: quoteStyle} = useParallax(quoteRef, {
    speed: 0.05,
  })
  const toggleQuestion = (index: number) => {
    setOpenQuestion(openQuestion === index ? -1 : index)
  }
  const questions = [
    {
      question: 'How does Hue Medical differ from traditional therapy?',
      answer:
        'Hue Medical combines clinical excellence with an elevated experience. Our approach integrates evidence-based treatments with an environment designed to inspire healing. We focus on both effectiveness and the aesthetic quality of the therapeutic journey.',
    },
    {
      question: 'What qualifications do your clinicians have?',
      answer:
        'All Hue Medical clinicians hold advanced degrees and certifications in their specialties. Our team includes licensed psychologists, psychiatrists, and therapists with extensive training in various therapeutic modalities. We carefully select practitioners who combine technical expertise with exceptional interpersonal skills.',
    },
    {
      question: 'How long does treatment typically last?',
      answer:
        'Treatment duration varies based on individual needs and goals. Some clients benefit from short-term, solution-focused approaches spanning 8-12 sessions, while others prefer ongoing support. During your initial consultation, your clinician will discuss recommendations tailored to your specific situation.',
    },
  ]
  return (
    <section
      id='experts'
      className='py-24 md:py-32 px-6 md:px-12 overflow-hidden'
    >
      <div className='max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 items-start'>
        <div ref={imageRef} style={imageStyle}>
          <img
            src='/u7869492466_Design_hyper-realistic_imagery_in_a_visual_aesthe_b99164d9-34d3-4436-9cfd-032573f2c2be_1.png'
            alt='Therapy session in dramatic lighting'
            className='w-full h-auto'
          />
          <p className='mt-4 text-sm text-[#0A0A0A]/70 font-light'>
            The therapeutic space — where transformation begins
          </p>
        </div>
        <div ref={contentRef} style={contentStyle}>
          <h2 className='font-serif font-bold text-4xl md:text-5xl leading-tight'>
            Expert Insights
          </h2>
          <div className='w-24 h-px bg-[#C6B8A3] mt-6 mb-8'></div>
          <blockquote
            ref={quoteRef}
            className='font-serif italic text-2xl leading-relaxed mb-12 text-[#0A0A0A]/90'
            style={quoteStyle}
          >
            "We've reimagined mental healthcare as a space where clinical
            excellence meets aesthetic refinement — where healing feels as
            beautiful as it is effective."
          </blockquote>
          <div className='space-y-6'>
            {questions.map((item, index) => (
              <div
                key={index}
                className='border-b border-[#C6B8A3] pb-6 transition-all duration-300 ease-out'
                style={{
                  transitionDelay: `${index * 100}ms`,
                  transform:
                    contentStyle.opacity === 1
                      ? 'translateY(0)'
                      : 'translateY(20px)',
                  opacity: contentStyle.opacity,
                }}
              >
                <button
                  onClick={() => toggleQuestion(index)}
                  className='flex justify-between items-center w-full text-left'
                >
                  <span className='font-medium text-lg'>{item.question}</span>
                  <ChevronDownIcon
                    className={`w-5 h-5 transition-transform duration-300 ${
                      openQuestion === index ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {openQuestion === index && (
                  <div className='mt-4 text-[#0A0A0A]/80 leading-relaxed animate-fadeIn font-light'>
                    {item.answer}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
