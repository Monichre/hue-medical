'use client'
import React, {useRef} from 'react'
import {useFadeIn} from '../hooks/useParallax'
export const MythFact = () => {
  const headingRef = useRef<HTMLDivElement>(null)
  const mythFactRefs = [
    useRef<HTMLDivElement>(null),
    useRef<HTMLDivElement>(null),
    useRef<HTMLDivElement>(null),
  ]
  const {style: headingStyle} = useFadeIn(headingRef)
  const mythsAndFacts = [
    {
      myth: 'Therapy is only for people with serious mental illness.',
      fact: 'Therapy benefits anyone seeking personal growth, stress management, improved relationships, or navigating life transitions—not just those with diagnosed conditions.',
    },
    {
      myth: 'Medication is always necessary for mental health treatment.',
      fact: "Many clients achieve significant improvement through therapy alone. When medication is recommended, it's as one component of a comprehensive, personalized treatment plan.",
    },
    {
      myth: 'Luxury mental healthcare is style over substance.',
      fact: 'At Hue Medical, aesthetic refinement enhances the therapeutic experience without compromising clinical excellence—our approach is evidence-based and outcome-focused.',
    },
  ]
  return (
    <section className='py-24 md:py-32 px-6 md:px-12 bg-[#F5F4F2] overflow-hidden'>
      <div className='max-w-7xl mx-auto'>
        <div
          ref={headingRef}
          className='text-center mb-16'
          style={headingStyle}
        >
          <h2
            className='font-serif font-bold text-4xl md:text-5xl leading-tight tracking-wider glitch-text'
            data-text='T H E L P A R T Y'
          >
            T H E L P A R T Y
          </h2>
          <div className='w-24 h-px bg-[#C6B8A3] mx-auto mt-6 mb-8'></div>
          <p className='text-lg max-w-2xl mx-auto font-light'>
            Separating misconceptions from reality in modern mental healthcare.
          </p>
        </div>
        <div className='space-y-8'>
          {mythsAndFacts.map((item, index) => {
            const {style} = useFadeIn(mythFactRefs[index], {
              delay: 0.15 * index,
            })
            return (
              <div
                key={index}
                ref={mythFactRefs[index]}
                className='grid grid-cols-1 md:grid-cols-2 overflow-hidden'
                style={style}
              >
                <div className='bg-[#0A0A0A] text-[#F5F4F2] p-8 md:p-12 relative transform transition-transform duration-700 hover:scale-[1.02]'>
                  <div className='text-sm font-medium mb-4 tracking-wider'>
                    MYTH
                  </div>
                  <div className='font-serif text-2xl relative z-10'>
                    {item.myth}
                  </div>
                  {index === 0 && (
                    <div className='absolute top-0 right-0 w-24 h-24 opacity-30'>
                      <img
                        src='/u7869492466_Design_hyper-realistic_imagery_in_a_visual_aesthe_64b9d0f5-fdf1-43bf-add4-11244a549995_1.png'
                        alt=''
                        className='w-full h-full object-cover'
                      />
                    </div>
                  )}
                </div>
                <div className='bg-[#F5F4F2] border border-[#C6B8A3] p-8 md:p-12 transform transition-transform duration-700 hover:scale-[1.01]'>
                  <div className='text-sm font-medium mb-4 tracking-wider text-[#1C3B30]'>
                    FACT
                  </div>
                  <div className='text-lg font-light'>{item.fact}</div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
