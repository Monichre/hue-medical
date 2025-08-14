'use client'
import React, {useRef} from 'react'
import {useParallax} from '../../hooks/useParallax'
import {getBCMSMediaUrl, parseBCMSRichText} from '@/lib/bcms'

interface HeroProps {
  content?: {
    title?: string
    subtitle?: string
    background_image?: any
    primary_button_text?: string
    primary_button_link?: string
    secondary_button_text?: string
    secondary_button_link?: string
  } | null
}

export const HeroWithCMS = ({content}: HeroProps) => {
  const imageRef = useRef<HTMLDivElement>(null)
  const contentRef = useRef<HTMLDivElement>(null)
  const titleRef = useRef<HTMLHeadingElement>(null)

  const {style: imageStyle} = useParallax(imageRef, {
    speed: -0.3,
  })
  const {style: contentStyle} = useParallax(contentRef, {
    speed: 0.1,
  })
  const {style: titleStyle} = useParallax(titleRef, {
    speed: 0.2,
  })

  // Fallback content if CMS data is not available
  const defaultContent = {
    title: 'Mental Wellness, ReImagined',
    subtitle: 'There will be someone who understands.',
    background_image: 'https://uploadthingy.s3.us-west-1.amazonaws.com/n1rZoQ7TcnNSCpGr8fERyS/PNG_image.png',
    primary_button_text: 'Explore Care',
    primary_button_link: '#services',
    secondary_button_text: 'Meet Angelica',
    secondary_button_link: '#about'
  }

  const heroData = content || defaultContent
  const backgroundImageUrl = content?.background_image 
    ? getBCMSMediaUrl(content.background_image)
    : defaultContent.background_image

  return (
    <section className='relative h-screen w-full overflow-hidden'>
      <div
        ref={imageRef}
        className='absolute inset-0 bg-black'
        style={imageStyle}
      >
        <img
          src={backgroundImageUrl}
          alt='Two people in conversation within an illuminated frame'
          className='w-full h-full object-cover transition-transform duration-700 ease-out'
        />
      </div>
      <div className='absolute inset-0 bg-gradient-to-b from-black/30 to-black/60'></div>
      <div className='relative h-full w-full max-w-7xl mx-auto grid grid-cols-12 items-center px-6 md:px-12'>
        <div
          ref={contentRef}
          className='col-span-12 md:col-span-7 lg:col-span-6'
          style={contentStyle}
        >
          <h1
            ref={titleRef}
            className='text-5xl md:text-7xl lg:text-8xl text-[#F5F4F2] tracking-wide'
            style={titleStyle}
          >
            {parseBCMSRichText(heroData.title) || heroData.title}
          </h1>

          <h2 className='mt-6 text-[#F5F4F2] text-lg md:text-xxl max-w-xl leading-relaxed transition-all duration-1000 ease-out font-light'>
            {parseBCMSRichText(heroData.subtitle) || heroData.subtitle}
          </h2>
          
          <div className='mt-10 flex flex-col sm:flex-row gap-4'>
            <button 
              className='bg-[#1C3B30] text-[#F5F4F2] px-8 py-3 text-base tracking-wide hover:bg-opacity-90 transition-all duration-300 hover:translate-y-[-2px]'
              onClick={() => window.location.href = heroData.primary_button_link || '#services'}
            >
              {heroData.primary_button_text || 'Explore Care'}
            </button>
            <button 
              className='border border-[#F5F4F2] text-[#F5F4F2] px-8 py-3 text-base tracking-wide hover:bg-white/10 transition-all duration-300 hover:translate-y-[-2px]'
              onClick={() => window.location.href = heroData.secondary_button_link || '#about'}
            >
              {heroData.secondary_button_text || 'Meet Angelica'}
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}