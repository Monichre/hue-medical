'use client'
import React, {useRef} from 'react'
import {useGSAP} from '@gsap/react'
import {gsap} from 'gsap'
import {ScrollTrigger} from 'gsap/ScrollTrigger'
import {Card, CardContent} from '@/components/ui/card'

gsap.registerPlugin(ScrollTrigger)

const principles = [
  {
    title: 'Trauma-Informed',
    description:
      'Every interaction is designed with understanding of how trauma affects healing and recovery.',
  },
  {
    title: 'Bilingual Care',
    description:
      'Fluent Spanish services ensure cultural competency and comfortable communication.',
  },
  {
    title: 'Whole-Person Approach',
    description:
      'Bridging mental health, primary care, and addiction recovery through collaborative care.',
  },
  {
    title: 'Trust Rebuilding',
    description:
      'Specializing in restoring therapeutic relationships for those failed by previous providers.',
  },
]

const services = [
  {
    title: 'Psychiatric Assessments',
    description:
      'Comprehensive evaluations to understand your mental health needs and create targeted treatment plans.',
    features: [
      'Dual Diagnosis Expertise',
      'Trauma-Informed Evaluation',
      'Medication Assessment',
    ],
  },
  {
    title: 'Medication Management',
    description:
      'Expert prescribing and monitoring of psychiatric medications including addiction treatment.',
    features: [
      'Suboxone/MAT Prescribing',
      'Vivitrol & Naltrexone',
      'Mood Stabilizer Management',
    ],
  },
  {
    title: 'Addiction Medicine',
    description:
      'Specialized care for substance use disorders with a focus on sustainable recovery.',
    features: ['Detox Support', 'Recovery Planning', 'Co-occurring Disorders'],
  },
]

export const ExpertApproach = () => {
  const sectionRef = useRef<HTMLElement>(null)
  const principlesRef = useRef<HTMLDivElement>(null)
  const imageWrapRef = useRef<HTMLDivElement>(null)
  const servicesRef = useRef<HTMLDivElement>(null)
  const accentRef = useRef<HTMLDivElement>(null)

  useGSAP(
    () => {
      if (!sectionRef.current) return

      const principleCards = principlesRef.current?.children || []
      gsap.from(principleCards, {
        y: 24,
        opacity: 0,
        stagger: 0.08,
        ease: 'power2.out',
        duration: 0.7,
        scrollTrigger: {
          trigger: principlesRef.current,
          start: 'top 85%',
        },
      })

      gsap.from(imageWrapRef.current, {
        y: 60,
        rotate: -1.5,
        opacity: 0,
        ease: 'power2.out',
        duration: 0.9,
        scrollTrigger: {
          trigger: imageWrapRef.current,
          start: 'top 85%',
        },
      })

      gsap.to(imageWrapRef.current, {
        yPercent: -10,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top bottom',
          end: 'bottom top',
          scrub: true,
        },
      })

      const serviceCards = servicesRef.current?.children || []
      gsap.from(serviceCards, {
        y: 20,
        opacity: 0,
        stagger: 0.06,
        ease: 'power2.out',
        duration: 0.6,
        scrollTrigger: {
          trigger: servicesRef.current,
          start: 'top 85%',
        },
      })

      gsap.to(accentRef.current, {
        yPercent: -16,
        rotate: 3,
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
      id='expert-approach'
      className='section-padding bg-gradient-to-b from-background to-muted'
    >
      <div className='content-width gutter'>
        <div className='text-center mb-16'>
          <h2 className='font-display text-4xl lg:text-6xl font-bold text-foreground mb-6'>
            Expert Care,
            <span className='font-accent italic text-primary'>
              {' '}
              Compassionate Approach
            </span>
          </h2>
          <p className='text-editorial text-foreground/80 max-w-2xl mx-auto'>
            Angelica brings nearly two decades of psychiatric experience,
            specializing in addiction medicine and rebuilding therapeutic
            alliances for those who&apos;ve felt overlooked.
          </p>
        </div>

        <div className='relative grid grid-cols-1 lg:grid-cols-2 gap-16 items-start mb-16'>
          {/* Principles Grid */}
          <div ref={principlesRef} className='grid grid-cols-1 md:grid-cols-2 gap-8'>
            {principles.map((principle, index) => (
              <div
                key={index}
                className='text-left hover-lift p-6 bg-card rounded-lg shadow-editorial'
              >
                <div className='w-12 h-12 bg-primary rounded-full mb-4 flex items-center justify-center'>
                  <span className='text-primary-foreground font-display font-bold'>
                    {index + 1}
                  </span>
                </div>
                <h3 className='font-display text-xl font-bold text-foreground mb-3'>
                  {principle.title}
                </h3>
                <p className='text-foreground/70 leading-relaxed'>
                  {principle.description}
                </p>
              </div>
            ))}
          </div>

          {/* Image */}
          <div ref={imageWrapRef} className='relative'>
            <div
              ref={accentRef}
              className='absolute -z-10 -left-6 -top-6 w-56 h-56 bg-primary/15 rounded-lg rotate-3'
            />
            <img
              src='/16.png'
              alt='Modern artistic portrait representing compassionate care'
              className='w-full h-[500px] object-cover shadow-editorial rounded-lg'
            />
            <div className='absolute bottom-4 right-4 w-24 h-24 bg-primary/20 rounded-full' />
          </div>
        </div>

        {/* Services */}
        <div className='mb-20'>
          <h3 className='font-display text-3xl font-bold text-foreground mb-8 text-center'>
            Our Specialized Services
          </h3>
          <div ref={servicesRef} className='grid grid-cols-1 md:grid-cols-3 gap-8'>
            {services.map((service, index) => (
              <Card key={index} className='hover-lift bg-card border-border/20'>
                <CardContent className='p-6'>
                  <h4 className='font-display text-xl font-bold text-foreground mb-2'>
                    {service.title}
                  </h4>
                  <p className='text-foreground/70 mb-4'>
                    {service.description}
                  </p>
                  <ul className='space-y-1'>
                    {service.features.map((feature, idx) => (
                      <li
                        key={idx}
                        className='text-sm text-secondary flex items-center'
                      >
                        <div className='w-1 h-1 bg-secondary rounded-full mr-3' />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Quote Section */}
        <div className='text-center'>
          <blockquote className='font-accent text-2xl lg:text-3xl text-primary italic max-w-3xl mx-auto'>
            "My true superpower lies in rebuilding therapeutic alliances,
            restoring trust for clients who&apos;ve felt overlooked or lost
            within the healthcare system."
          </blockquote>
          <cite className='block mt-6 text-secondary font-body'>
            — Angelica Pineiro-Stoltz, APRN, MSN, FNP-C
          </cite>
        </div>
      </div>
    </section>
  )
}
