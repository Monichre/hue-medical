'use client'
import React, {useEffect, useState, useRef} from 'react'
import {ArrowLeftIcon, ArrowRightIcon} from 'lucide-react'
import {useFadeIn} from '../hooks/useParallax'
export const StoryCarousel = () => {
  const [currentSlide, setCurrentSlide] = useState(0)
  const [isAnimating, setIsAnimating] = useState(false)
  const headingRef = useRef<HTMLDivElement>(null)
  const carouselRef = useRef<HTMLDivElement>(null)
  const {style: headingStyle} = useFadeIn(headingRef)
  const stories = [
    {
      image:
        'https://images.unsplash.com/photo-1517841905240-472988babdf9?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1974&q=80',
      title: 'Finding Balance',
      quote:
        'Working with Hue Medical gave me the tools to manage anxiety while pursuing my career goals. The approach was personalized and transformative.',
      name: 'Sarah J.',
      profession: 'Creative Director',
    },
    {
      image:
        'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1974&q=80',
      title: 'A New Perspective',
      quote:
        "The combination of therapy and medication management helped me see challenges differently. For the first time, I feel equipped to handle life's complexities.",
      name: 'Michael T.',
      profession: 'Architect',
    },
    {
      image:
        'https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1974&q=80',
      title: 'Reclaiming Joy',
      quote:
        'After years of struggling with depression, I found Hue Medical. Their holistic approach helped me rediscover joy and purpose in my daily life.',
      name: 'Elena R.',
      profession: 'Marketing Executive',
    },
  ]
  const nextSlide = () => {
    if (isAnimating) return
    setIsAnimating(true)
    setCurrentSlide((prev) => (prev === stories.length - 1 ? 0 : prev + 1))
    setTimeout(() => setIsAnimating(false), 500)
  }
  const prevSlide = () => {
    if (isAnimating) return
    setIsAnimating(true)
    setCurrentSlide((prev) => (prev === 0 ? stories.length - 1 : prev - 1))
    setTimeout(() => setIsAnimating(false), 500)
  }
  // Parallax effect for carousel images
  useEffect(() => {
    if (!carouselRef.current) return
    const handleMouseMove = (e: MouseEvent) => {
      const {left, top, width, height} =
        carouselRef.current!.getBoundingClientRect()
      const x = (e.clientX - left) / width - 0.5
      const y = (e.clientY - top) / height - 0.5
      const images = carouselRef.current!.querySelectorAll('img')
      const quotes = carouselRef.current!.querySelectorAll('blockquote')
      images.forEach((img) => {
        img.style.transform = `translate(${x * -20}px, ${y * -20}px)`
      })
      quotes.forEach((quote) => {
        quote.style.transform = `translate(${x * 10}px, ${y * 10}px)`
      })
    }
    carouselRef.current.addEventListener('mousemove', handleMouseMove)
    return () => {
      if (carouselRef.current) {
        carouselRef.current.removeEventListener('mousemove', handleMouseMove)
      }
    }
  }, [])
  return (
    <section
      id='stories'
      className='py-24 md:py-32 px-6 md:px-12 bg-[#0A0A0A] text-[#F5F4F2] overflow-hidden'
    >
      <div className='max-w-7xl mx-auto'>
        <div
          ref={headingRef}
          className='flex justify-between items-end mb-12'
          style={headingStyle}
        >
          <div>
            <h2 className='font-serif font-bold text-4xl md:text-5xl leading-tight'>
              Success Stories
            </h2>
            <div className='w-24 h-px bg-[#C6B8A3] mt-6'></div>
          </div>
          <div className='flex space-x-4'>
            <button
              onClick={prevSlide}
              className='p-3 border border-[#F5F4F2] hover:bg-[#F5F4F2]/10 transition-all duration-300'
              disabled={isAnimating}
            >
              <ArrowLeftIcon className='w-5 h-5' />
            </button>
            <button
              onClick={nextSlide}
              className='p-3 border border-[#F5F4F2] hover:bg-[#F5F4F2]/10 transition-all duration-300'
              disabled={isAnimating}
            >
              <ArrowRightIcon className='w-5 h-5' />
            </button>
          </div>
        </div>
        <div ref={carouselRef} className='relative overflow-hidden'>
          <div
            className='flex transition-transform duration-700 ease-out'
            style={{
              transform: `translateX(-${currentSlide * 100}%)`,
            }}
          >
            {stories.map((story, index) => (
              <div
                key={index}
                className='w-full flex-shrink-0 grid grid-cols-1 md:grid-cols-2 gap-12'
              >
                <div className='aspect-[16/9] overflow-hidden'>
                  <img
                    src={story.image}
                    alt={story.title}
                    className='w-full h-full object-cover grayscale transition-transform duration-700 ease-out'
                  />
                </div>
                <div className='flex flex-col justify-center'>
                  <h3 className='font-serif text-2xl mb-6'>{story.title}</h3>
                  <blockquote className='font-serif italic text-xl leading-relaxed mb-8 text-[#F5F4F2]/90 transition-transform duration-700 ease-out'>
                    "{story.quote}"
                  </blockquote>
                  <div>
                    <div className='font-medium'>{story.name}</div>
                    <div className='text-[#F5F4F2]/70 font-light'>
                      {story.profession}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className='mt-8 flex justify-center space-x-2'>
            {stories.map((_, index) => (
              <button
                key={index}
                onClick={() => {
                  if (!isAnimating) {
                    setIsAnimating(true)
                    setCurrentSlide(index)
                    setTimeout(() => setIsAnimating(false), 500)
                  }
                }}
                className={`w-2 h-2 rounded-full transition-all duration-300 ${
                  currentSlide === index
                    ? 'bg-[#F5F4F2] scale-150'
                    : 'bg-[#F5F4F2]/30'
                }`}
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
