'use client'

import React, {useRef, useState, useEffect} from 'react'
import {useGSAP} from '@gsap/react'
import gsap from 'gsap'
import {motion, useScroll, useTransform} from 'motion/react'

import {Landing} from '@/components/Landing'
import {Hero} from '@/components/home/Hero'
import {RecoveryReImagined} from '@/components/home/RecoveryReImagined'
import MeetAngelica from '@/components/home/MeetAngelica'
import {ExpertApproach} from '@/components/home/ExpertApproach'

/**
 * Coordinates the intro and section reveal animations using GSAP + React.
 * Keeps child components unchanged by animating wrapper elements.
 */
interface HomeOrchestratorProps {
  start?: boolean
}

export function HomeOrchestrator({start = false}: HomeOrchestratorProps) {
  const scopeRef = useRef<HTMLDivElement>(null)
  const heroRef = useRef<HTMLDivElement>(null)
  const recRef = useRef<HTMLDivElement>(null)
  const meetRef = useRef<HTMLDivElement>(null)
  const expertRef = useRef<HTMLDivElement>(null)

  const [introDone, setIntroDone] = useState(start)

  // Scroll-linked transforms for pinned Hero (driven by first overlay section entering)
  const {scrollYProgress} = useScroll({
    target: recRef,
    offset: ['start end', 'start start'],
  })
  const heroScale = useTransform(scrollYProgress, [0, 1], [1, 0.8])
  const heroOpacity = useTransform(scrollYProgress, [0, 1], [1, 0.35])
  const heroZIndex = useTransform(scrollYProgress, [0.8, 1], [5, -1])

  // Prepare initial states before the animation runs
  useEffect(() => {
    if (!introDone) return
    const hero = heroRef.current
    const rec = recRef.current
    const meet = meetRef.current
    const expert = expertRef.current
    gsap.set([hero, rec, meet, expert], {opacity: 0, y: 40})
  }, [introDone])

  useGSAP(
    () => {
      if (!introDone) return

      const tl = gsap.timeline({defaults: {duration: 0.9, ease: 'power3.out'}})

      // 1) Hero image fade/scale in
      tl.fromTo(
        heroRef.current,
        {opacity: 0, y: 20, scale: 1.02},
        {opacity: 1, y: 0, scale: 1, duration: 1.0},
        0
      )

      // 2) Animate header text within Hero
      tl.add(() => {
        const hero = heroRef.current
        if (!hero) return
        const h1 = hero.querySelector('h1') as HTMLElement | null
        const h2 = hero.querySelector('h2') as HTMLElement | null
        if (h1) {
          const words = h1.textContent?.split(' ') ?? []
          h1.innerHTML = words
            .map(
              (w) =>
                `<span class="inline-block will-change-transform">${w}</span>`
            )
            .join(' ')
          const spans = h1.querySelectorAll('span')
          gsap.fromTo(
            spans,
            {yPercent: 130, rotateX: -60, opacity: 0},
            {
              yPercent: 0,
              rotateX: 0,
              opacity: 1,
              duration: 0.7,
              stagger: 0.05,
              ease: 'power3.out',
            }
          )
        }
        if (h2) {
          gsap.fromTo(
            h2,
            {clipPath: 'inset(0 0 100% 0)', opacity: 0},
            {
              clipPath: 'inset(0 0 0% 0)',
              opacity: 1,
              duration: 0.8,
              ease: 'power2.out',
              delay: 0.1,
            }
          )
        }
      }, '<+=0.2')

      // 3) Stagger in next sections with slight overlaps
      tl.to(recRef.current, {opacity: 1, y: 0}, '+=0.45')
        .to(meetRef.current, {opacity: 1, y: 0}, '-=0.3')
        .to(expertRef.current, {opacity: 1, y: 0}, '-=0.3')
    },
    {scope: scopeRef, dependencies: [introDone]}
  )

  return (
    <div ref={scopeRef} className='relative [perspective:1000px]'>
      {/* Landing overlay is handled by LoadingScreen. We simply wait for start=true. */}

      {/* Main sections remain mounted; wrappers control visibility */}
      <motion.section
        aria-label='Hero'
        className='sticky top-0 h-screen w-full will-change-transform'
        style={{
          scale: heroScale,
          opacity: heroOpacity,
          zIndex: heroZIndex as unknown as number,
        }}
      >
        <div ref={heroRef}>
          <Hero parallaxEnabled={introDone} />
        </div>
      </motion.section>

      <section
        ref={recRef}
        aria-label='Recovery ReImagined'
        className='relative z-[30] -mt-64 md:-mt-80 lg:-mt-[28rem] md:-ml-24 lg:-ml-48 md:scale-[0.92] lg:scale-[0.9]'
      >
        <RecoveryReImagined />
      </section>

      <section
        ref={meetRef}
        aria-label='Meet Angelica'
        className='relative z-[20] -mt-64 md:-mt-80 lg:-mt-[28rem] md:ml-24 lg:ml-48 md:scale-[0.92] lg:scale-[0.9]'
      >
        <MeetAngelica />
      </section>

      <section
        ref={expertRef}
        aria-label='Expert Approach'
        className='relative z-[10] -mt-64 md:-mt-80 lg:-mt-[28rem] md:-ml-16 lg:-ml-32 md:scale-[0.94] lg:scale-[0.92]'
      >
        <ExpertApproach />
      </section>
    </div>
  )
}

export default HomeOrchestrator
