'use client'
import React, {useRef} from 'react'
import {useParallax, useFadeIn} from '../hooks/useParallax'
export const Services = () => {
  const bgImageRef = useRef<HTMLDivElement>(null)
  const headingRef = useRef<HTMLHeadingElement>(null)
  const serviceRefs = [
    useRef<HTMLDivElement>(null),
    useRef<HTMLDivElement>(null),
    useRef<HTMLDivElement>(null),
    useRef<HTMLDivElement>(null),
  ]
  const {style: bgImageStyle} = useParallax(bgImageRef, {
    speed: 0.2,
  })
  const {style: headingStyle} = useFadeIn(headingRef)
  const services = [
    {
      title: 'Individual Therapy',
      description:
        'One-on-one sessions tailored to your unique needs and goals, guided by evidence-based approaches.',
    },
    {
      title: 'Medication Management',
      description:
        'Expert psychiatric care with a focus on minimal intervention and maximum well-being.',
    },
    {
      title: 'Couples Counseling',
      description:
        'Strengthen relationships through guided dialogue and proven therapeutic techniques.',
    },
    {
      title: 'Specialized Programs',
      description:
        'Targeted approaches for specific challenges, from anxiety to trauma recovery.',
    },
  ]
  return (
    <section
      id='services'
      className='py-24 md:py-32 px-6 md:px-12 bg-[#0A0A0A] text-[#F5F4F2] relative overflow-hidden'
    >
      <div
        ref={bgImageRef}
        className='absolute top-0 right-0 w-full md:w-1/3 h-full opacity-20'
        style={bgImageStyle}
      >
        <img
          src='/u7869492466_Design_hyper-realistic_imagery_in_a_visual_aesthe_64b9d0f5-fdf1-43bf-add4-11244a549995_1.png'
          alt='Abstract portrait with typography'
          className='w-full h-full object-cover object-center'
        />
      </div>
      <div className='max-w-7xl mx-auto relative z-10'>
        <div
          className='text-center mb-20'
          ref={headingRef}
          style={headingStyle}
        >
          <h2
            className='font-serif font-bold text-4xl md:text-5xl leading-tight tracking-wide glitch-text'
            data-text='DEP THEAPY'
          >
            DEP THEAPY
          </h2>
          <div className='w-24 h-px bg-[#C6B8A3] mx-auto mt-6 mb-8'></div>
          <p className='text-lg max-w-2xl mx-auto font-light'>
            A curated selection of therapeutic modalities, each delivered with
            clinical excellence and aesthetic refinement.
          </p>
        </div>
        <div className='grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-16'>
          {services.map((service, index) => {
            const {style} = useFadeIn(serviceRefs[index], {
              delay: 0.1 * index,
            })
            return (
              <div
                key={index}
                ref={serviceRefs[index]}
                className='border-t border-[#C6B8A3] pt-8'
                style={style}
              >
                <h3 className='font-serif text-2xl mb-4'>{service.title}</h3>
                <p className='text-lg text-[#F5F4F2]/80 mb-6 font-light'>
                  {service.description}
                </p>
                <a
                  href='#contact'
                  className='inline-flex items-center text-[#E8D8D4] font-medium hover:underline group transition-all duration-300'
                >
                  Learn more
                  <span className='ml-2 group-hover:translate-x-1 transition-transform duration-300'>
                    →
                  </span>
                </a>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
