'use client'
import React, {useRef} from 'react'
import {useGSAP} from '@gsap/react'
import {gsap} from 'gsap'
import {ScrollTrigger} from 'gsap/ScrollTrigger'
import {Card, CardContent} from '@/components/ui/card'

gsap.registerPlugin(ScrollTrigger)

const credentials = [
  {
    title: 'Education',
    items: [
      'MSN, Chamberlain College of Nursing',
      'BSN, Grand Canyon University',
      'AS/RN, Valencia College',
    ],
  },
  {
    title: 'Certifications',
    items: [
      'AANP Board-Certified',
      'DEA X-Waiver (275 patients)',
      'Fluent in Spanish',
    ],
  },
  {
    title: 'Specializations',
    items: [
      'Addiction Medicine & MAT',
      'Trauma-Informed Care',
      'Co-occurring Disorders',
    ],
  },
]

const MeetAngelica = () => {
  const sectionRef = useRef<HTMLElement>(null)
  const textColumnRef = useRef<HTMLDivElement>(null)
  const sidebarRef = useRef<HTMLDivElement>(null)
  const accentLeftRef = useRef<HTMLDivElement>(null)
  const accentRightRef = useRef<HTMLDivElement>(null)

  useGSAP(
    () => {
      if (!sectionRef.current) return

      gsap.from(textColumnRef.current, {
        y: 40,
        opacity: 0,
        ease: 'power2.out',
        duration: 0.9,
        scrollTrigger: {
          trigger: textColumnRef.current,
          start: 'top 80%',
        },
      })

      const paragraphs = textColumnRef.current?.querySelectorAll('p') || []
      gsap.from(paragraphs, {
        y: 16,
        opacity: 0,
        rotate: -0.5,
        stagger: 0.08,
        ease: 'power2.out',
        duration: 0.6,
        scrollTrigger: {
          trigger: textColumnRef.current,
          start: 'top 75%'
        },
      })

      const sidebarChildren = sidebarRef.current?.children || []
      gsap.from(sidebarChildren, {
        y: 24,
        opacity: 0,
        rotate: 0.6,
        stagger: 0.06,
        ease: 'power2.out',
        duration: 0.7,
        scrollTrigger: {
          trigger: sidebarRef.current,
          start: 'top 85%'
        },
      })

      gsap.to(accentLeftRef.current, {
        yPercent: -18,
        xPercent: -8,
        rotate: 4,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top bottom',
          end: 'bottom top',
          scrub: true,
        },
      })

      gsap.to(accentRightRef.current, {
        yPercent: 14,
        xPercent: 6,
        rotate: -3,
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
      className='section-padding'
      style={{backgroundColor: 'transparent', position: 'relative', zIndex: 15}}
    >
      <div className='content-width gutter'>
        <div className='grid grid-cols-1 lg:grid-cols-3 gap-16 items-start'>
          <div className='pointer-events-none absolute -z-10 inset-0'>
            <div
              ref={accentLeftRef}
              className='absolute -left-10 top-16 w-72 h-72 bg-[#C6B8A3]/10 rounded-lg rotate-6'
            />
            <div
              ref={accentRightRef}
              className='absolute right-4 bottom-0 w-40 h-40 bg-[#1C3B30]/20 rounded-full'
            />
          </div>

          {/* Main Bio */}
          <div ref={textColumnRef} className='lg:col-span-2'>
            <div className='mb-8'>
              <h2 className='font-display text-4xl lg:text-5xl font-bold text-[#F5F4F2] mb-6'>
                Meet
                <span className='font-accent italic text-[#C6B8A3]'>
                  {' '}
                  Angelica
                </span>
              </h2>
              <h3 className='text-xl text-[#C6B8A3] font-medium mb-6'>
                Angelica Pineiro-Stoltz, APRN, MSN, FNP-C
              </h3>
              <p className='text-lg text-[#F5F4F2]/90 font-medium mb-4'>
                Certified Nurse Practitioner – Psychiatry & Addiction Medicine
              </p>
            </div>

            <div className='prose prose-lg max-w-none text-[#F5F4F2]/80 space-y-6'>
              <p>
                Angelica Pineiro-Stoltz doesn't just work in mental health—she
                lives it, breathes it, and builds systems around it. As the
                founder and lead provider at Hue Medical, her private practice,
                Angelica brings nearly two decades of patient care experience as
                a bilingual psychiatric nurse practitioner.
              </p>

              <p>
                From detox to recovery, anxiety to schizophrenia, Angelica has
                walked alongside clients through every stage of their healing
                journeys. She specializes in comprehensive psychiatric
                assessments, precise medication management, and compassionate
                trauma-informed care—especially for those navigating
                co-occurring disorders in outpatient and residential settings.
              </p>

              <p>
                In addition to her role at Hue Medical, Angelica serves clients
                at NUWAY and Vinland National Center, expertly prescribing and
                managing medications such as Suboxone, naltrexone, Vivitrol, and
                Campral. Her true superpower lies in rebuilding therapeutic
                alliances, restoring trust for clients who've felt overlooked or
                lost within the healthcare system.
              </p>

              <p>
                A firm advocate for whole-person care, Angelica excels in
                bridging mental health, primary care, and recovery through
                collaborative, team-based approaches. She has launched clinics,
                established HIPAA-compliant procedures, and written policies
                that transform chaos into structured, accessible, and effective
                care.
              </p>

              <p className='text-sm'>
                When she's not prescribing medications or developing recovery
                plans, Angelica enjoys collaborative care discussions, diving
                into detailed policy manuals (seriously), and bringing humor and
                humanity into every interaction.
              </p>
            </div>
          </div>

          {/* Credentials Sidebar */}
          <div ref={sidebarRef} className='space-y-6'>
            {credentials.map((section, index) => (
              <Card
                key={index}
                className='bg-black/20 border-[#C6B8A3]/30 backdrop-blur-sm'
              >
                <CardContent className='p-6'>
                  <h4 className='font-display text-lg font-bold text-[#F5F4F2] mb-4'>
                    {section.title}
                  </h4>
                  <ul className='space-y-2'>
                    {section.items.map((item, idx) => (
                      <li
                        key={idx}
                        className='text-sm text-[#F5F4F2]/80 flex items-start'
                      >
                        <div className='w-1 h-1 bg-[#C6B8A3] rounded-full mt-2 mr-3 flex-shrink-0' />
                        {item}
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            ))}

            <Card className='bg-black/20 border-[#1C3B30]/30 backdrop-blur-sm'>
              <CardContent className='p-6'>
                <h4 className='font-display text-lg font-bold text-[#F5F4F2] mb-3'>
                  Experience Highlights
                </h4>
                <p className='text-sm text-[#F5F4F2]/80 leading-relaxed'>
                  Diverse clinical experience spanning large behavioral health
                  organizations, rural treatment programs, community detox
                  centers in partnership with the American Indian Community, and
                  bustling primary care clinics.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  )
}

export default MeetAngelica
