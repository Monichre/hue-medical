'use client'
import React, {useRef} from 'react'
import {useGSAP} from '@gsap/react'
import {gsap} from 'gsap'
import {ScrollTrigger} from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export const RecoveryReImagined = () => {
  const sectionRef = useRef<HTMLElement>(null)
  const textRef = useRef<HTMLDivElement>(null)
  const imageRef = useRef<HTMLDivElement>(null)
  const borderTopRef = useRef<HTMLDivElement>(null)
  const borderBottomRef = useRef<HTMLDivElement>(null)
  const imageAccentRef = useRef<HTMLDivElement>(null)

  useGSAP(
    () => {
      if (!sectionRef.current) return

      gsap.from(textRef.current, {
        y: 40,
        opacity: 0,
        rotate: -1.5,
        ease: 'power2.out',
        duration: 1,
        scrollTrigger: {
          trigger: textRef.current,
          start: 'top 80%',
        },
      })

      gsap.from(imageRef.current, {
        y: 80,
        opacity: 0,
        ease: 'power2.out',
        duration: 1,
        scrollTrigger: {
          trigger: imageRef.current,
          start: 'top 85%',
        },
      })

      gsap.to(imageRef.current, {
        yPercent: -12,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top bottom',
          end: 'bottom top',
          scrub: true,
        },
      })

      gsap.to(borderTopRef.current, {
        x: -40,
        y: -60,
        rotate: -8,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top bottom',
          end: 'bottom top',
          scrub: true,
        },
      })

      gsap.to(borderBottomRef.current, {
        x: 40,
        y: 60,
        rotate: 8,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top bottom',
          end: 'bottom top',
          scrub: true,
        },
      })

      gsap.to(imageAccentRef.current, {
        yPercent: -20,
        rotate: 2,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top bottom',
          end: 'bottom top',
          scrub: true,
        },
      })
    },
    {scope: sectionRef}
  )

  return (
    <section
      ref={sectionRef}
      id='about'
      className='py-24 md:py-32 px-6 md:px-12 overflow-hidden'
      style={{backgroundColor: 'transparent', position: 'relative', zIndex: 15}}
    >
      <div className='max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 items-center'>
        <div ref={textRef}>
          <h2 className='font-bold text-4xl md:text-5xl leading-tight text-[#F5F4F2]'>
            Recovery, Re-imagined.
          </h2>
          <div className='w-24 h-px bg-[#C6B8A3] mt-6 mb-8'></div>
          <p className='text-lg leading-relaxed mb-6 font-light text-[#F5F4F2]'>
            Our clinicians combine medication-assisted treatment with
            evidence-based therapy to help you reclaim your story.
          </p>
          <p className='text-lg leading-relaxed mb-8 font-light text-[#F5F4F2]'>
            At Hue Medical, we believe that healing should be as beautiful as it
            is effective. Our approach integrates the latest clinical research
            with an environment designed to soothe, inspire, and elevate.
          </p>
          <a
            href='#services'
            className='inline-flex items-center text-[#C6B8A3] font-medium hover:underline transition-all duration-300 hover:translate-x-1'
          >
            Discover our approach
            <span className='ml-2 transition-transform duration-300'>→</span>
          </a>
        </div>
        <div className='relative'>
          <div
            ref={borderTopRef}
            className='absolute -top-6 -left-6 w-24 h-24 border border-[#C6B8A3]'
          ></div>

          <div
            ref={imageAccentRef}
            className='absolute -z-10 -left-8 top-8 w-3/4 h-3/4 bg-[#C6B8A3]/10 rounded-lg rotate-3'
          ></div>

          <div ref={imageRef} className='relative overflow-hidden'>
            <img
              src='/14.png'
              alt='Artistic portrait with digital glitch effects'
              className='w-full h-auto'
            />
          </div>
          <div
            ref={borderBottomRef}
            className='absolute -bottom-6 -right-6 w-24 h-24 border border-[#C6B8A3]'
          ></div>
        </div>
      </div>
    </section>
  )
}
