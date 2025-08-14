'use client'
import React, {useRef, useEffect} from 'react'
import {useGSAP} from '@gsap/react'
import {gsap} from 'gsap'
import {ScrollTrigger} from 'gsap/ScrollTrigger'

// Register ScrollTrigger plugin
gsap.registerPlugin(ScrollTrigger)

export const Hero = () => {
  const heroRef = useRef<HTMLElement>(null)
  const backgroundRef = useRef<HTMLDivElement>(null)
  const contentRef = useRef<HTMLDivElement>(null)
  const titleRef = useRef<HTMLHeadingElement>(null)
  const subtitleRef = useRef<HTMLHeadingElement>(null)
  const buttonsRef = useRef<HTMLDivElement>(null)

  useGSAP(
    () => {
      // Initial entrance animations
      const tl = gsap.timeline()

      tl.fromTo(
        backgroundRef.current,
        {scale: 1.1, opacity: 0},
        {scale: 1, opacity: 1, duration: 1.5, ease: 'power2.out'}
      )
        .fromTo(
          contentRef.current,
          {y: 100, opacity: 0},
          {y: 0, opacity: 1, duration: 1, ease: 'power2.out'},
          '-=0.5'
        )
        .fromTo(
          titleRef.current,
          {y: 50, opacity: 0},
          {y: 0, opacity: 1, duration: 0.8, ease: 'power2.out'},
          '-=0.3'
        )
        .fromTo(
          subtitleRef.current,
          {y: 30, opacity: 0},
          {y: 0, opacity: 1, duration: 0.8, ease: 'power2.out'},
          '-=0.5'
        )
        .fromTo(
          buttonsRef.current,
          {y: 20, opacity: 0},
          {y: 0, opacity: 1, duration: 0.6, ease: 'power2.out'},
          '-=0.3'
        )

      // Sticky background effect - background stays fixed while content slides over
      ScrollTrigger.create({
        trigger: heroRef.current,
        start: 'top top',
        end: 'bottom top',
        pin: backgroundRef.current,
        pinSpacing: false,
        onUpdate: (self) => {
          // Parallax effect on the background during scroll
          const progress = self.progress
          gsap.set(backgroundRef.current, {
            y: progress * -50,
            scale: 1 + progress * 0.05,
          })
        },
      })

      // Content parallax effect
      ScrollTrigger.create({
        trigger: heroRef.current,
        start: 'top top',
        end: 'bottom top',
        onUpdate: (self) => {
          const progress = self.progress
          gsap.set(contentRef.current, {
            y: progress * 30,
            opacity: 1 - progress * 0.2,
          })
        },
      })

      // Cleanup function
      return () => {
        ScrollTrigger.getAll().forEach((trigger) => trigger.kill())
      }
    },
    {scope: heroRef}
  )

  return (
    <>
      {/* Sticky Background - Fixed positioned behind everything */}
      <div
        ref={backgroundRef}
        className='fixed inset-0 w-full h-screen bg-black'
        style={{zIndex: 1}}
      >
        <img
          src='https://uploadthingy.s3.us-west-1.amazonaws.com/n1rZoQ7TcnNSCpGr8fERyS/PNG_image.png'
          alt='Two people in conversation within an illuminated frame'
          className='w-full h-full object-cover'
        />
        {/* Gradient overlay */}
        <div className='absolute inset-0 bg-gradient-to-b from-black/30 via-black/40 to-black/70'></div>
      </div>

      {/* Hero Content Section */}
      <section
        ref={heroRef}
        className='relative h-screen w-full overflow-hidden'
        style={{zIndex: 20}}
      >
        {/* Content Container */}
        <div className='relative h-full w-full max-w-7xl mx-auto grid grid-cols-12 items-center px-6 md:px-12'>
          <div
            ref={contentRef}
            className='col-span-12 md:col-span-7 lg:col-span-6'
          >
            <h1
              ref={titleRef}
              className='text-5xl md:text-7xl lg:text-8xl text-white tracking-wide font-light leading-tight'
            >
              Mental Wellness,
              <br />
              <span className='text-[#C6B8A3] font-serif italic'>
                ReImagined
              </span>
            </h1>

            <h2
              ref={subtitleRef}
              className='mt-6 text-lg md:text-xl max-w-xl leading-relaxed font-light text-white'
            >
              There will be someone who understands.
            </h2>

            <div
              ref={buttonsRef}
              className='mt-10 flex flex-col sm:flex-row gap-4'
            >
              <button className='bg-[#1C3B30] text-[#F5F4F2] px-8 py-3 text-base tracking-wide hover:bg-opacity-90 transition-all duration-300 hover:translate-y-[-2px] hover:shadow-lg'>
                Explore Care
              </button>
              <button className='border border-[#F5F4F2] text-[#F5F4F2] px-8 py-3 text-base tracking-wide hover:bg-white/10 transition-all duration-300 hover:translate-y-[-2px] hover:shadow-lg'>
                Meet Angelica
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Spacer to ensure proper scroll behavior */}
      <div className='h-screen' style={{zIndex: 10}}></div>
    </>
  )
}
