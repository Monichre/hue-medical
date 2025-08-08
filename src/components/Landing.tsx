'use client'

import {useState, useEffect} from 'react'
import Image from 'next/image'
import {ClickRipple} from '@/components/ClickRipple'
import {InteractiveGradient} from '@/components/InteractiveGradient'
import {motion, useScroll, useTransform} from 'motion/react'

const topText = [
  {word: 'Launching', delay: 400},
  {word: 'Soon', delay: 600},
]

const mainHeading = [
  {word: 'Breathe', delay: 800},
  {word: 'deeply,', delay: 950},
  {word: 'think', delay: 1100},
  {word: 'clearly.', delay: 1250},
]

const subHeading = [
  {word: 'There', delay: 1600},
  {word: 'will', delay: 1750},
  {word: 'be', delay: 1900},
  {word: 'help', delay: 2050},
  {word: 'along', delay: 2200},
  {word: 'the', delay: 2350},
  {word: 'way', delay: 2500},
]

const bottomText = [
  {word: 'Hue', delay: 3500},
  {word: 'Medical', delay: 3800},
]

interface LandingProps {
  onComplete?: () => void
}

export function Landing({onComplete}: LandingProps) {
  const [isMounted, setIsMounted] = useState(false)
  // Scroll-driven exit while user scrolls away (optional subtle parallax)
  const {scrollYProgress} = useScroll()
  const overlayOpacity = useTransform(scrollYProgress, [0, 0.1], [1, 0])

  useEffect(() => {
    const timeoutId = setTimeout(() => setIsMounted(true), 500)
    return () => clearTimeout(timeoutId)
  }, [])

  useEffect(() => {
    // Calculate the total animation duration (last animation delay + animation duration + buffer)
    const totalDuration = 4500 + 1000 + 500 // 4500ms (last delay) + 1000ms (animation) + 500ms buffer

    const completionTimeout = setTimeout(() => {
      if (onComplete) {
        onComplete()
      }
    }, totalDuration)

    return () => clearTimeout(completionTimeout)
  }, [onComplete])

  const renderWords = (words: {word: string; delay: number}[]) => {
    return words.map(({word, delay}) => (
      <span
        key={delay}
        className={`word ${isMounted ? 'word-animated' : ''}`}
        style={{animationDelay: isMounted ? `${delay}ms` : undefined}}
      >
        {word}
      </span>
    ))
  }

  return (
    <>
      {/* Grid Background */}
      <motion.svg
        className='absolute inset-0 w-full h-full'
        xmlns='http://www.w3.org/2000/svg'
        style={{opacity: overlayOpacity}}
      >
        <defs>
          <pattern
            id='grid'
            width='60'
            height='60'
            patternUnits='userSpaceOnUse'
          >
            <motion.path
              d='M 60 0 L 0 0 0 60'
              fill='none'
              stroke='rgba(200,180,160,0.08)'
              strokeWidth='0.5'
            />
          </pattern>
        </defs>
        <rect width='100%' height='100%' fill='url(#grid)' />
        <line
          x1='0'
          y1='20%'
          x2='100%'
          y2='20%'
          className='grid-line'
          style={{animationDelay: '0.5s'}}
        />
        <line
          x1='0'
          y1='80%'
          x2='100%'
          y2='80%'
          className='grid-line'
          style={{animationDelay: '1s'}}
        />
        <line
          x1='20%'
          y1='0'
          x2='20%'
          y2='100%'
          className='grid-line'
          style={{animationDelay: '1.5s'}}
        />
        <line
          x1='80%'
          y1='0'
          x2='80%'
          y2='100%'
          className='grid-line'
          style={{animationDelay: '2s'}}
        />
        <line
          x1='50%'
          y1='0'
          x2='50%'
          y2='100%'
          className='grid-line'
          style={{animationDelay: '2.5s', opacity: 0.05}}
        />
        <line
          x1='0'
          y1='50%'
          x2='100%'
          y2='50%'
          className='grid-line'
          style={{animationDelay: '3s', opacity: 0.05}}
        />
        <circle
          cx='20%'
          cy='20%'
          r='2'
          className='detail-dot'
          style={{animationDelay: '3s'}}
        />
        <circle
          cx='80%'
          cy='20%'
          r='2'
          className='detail-dot'
          style={{animationDelay: '3.2s'}}
        />
        <circle
          cx='20%'
          cy='80%'
          r='2'
          className='detail-dot'
          style={{animationDelay: '3.4s'}}
        />
        <circle
          cx='80%'
          cy='80%'
          r='2'
          className='detail-dot'
          style={{animationDelay: '3.6s'}}
        />
        <circle
          cx='50%'
          cy='50%'
          r='1.5'
          className='detail-dot'
          style={{animationDelay: '4s'}}
        />
      </motion.svg>

      {/* Corner Elements */}
      <div
        className='corner-element top-8 left-8'
        style={{animationDelay: '4s'}}
      >
        <div className='absolute top-0 left-0 w-2 h-2 bg-sage-200 opacity-30'></div>
      </div>
      <div
        className='corner-element top-8 right-8'
        style={{animationDelay: '4.2s'}}
      >
        <div className='absolute top-0 right-0 w-2 h-2 bg-sage-200 opacity-30'></div>
      </div>
      <div
        className='corner-element bottom-8 left-8'
        style={{animationDelay: '4.4s'}}
      >
        <div className='absolute bottom-0 left-0 w-2 h-2 bg-sage-200 opacity-30'></div>
      </div>
      <div
        className='corner-element bottom-8 right-8'
        style={{animationDelay: '4.6s'}}
      >
        <div className='absolute bottom-0 right-0 w-2 h-2 bg-sage-200 opacity-30'></div>
      </div>

      {/* Floating Elements */}
      <div
        className='floating-element'
        style={{top: '25%', left: '15%', animationDelay: '5s'}}
      ></div>
      <div
        className='floating-element'
        style={{top: '60%', left: '85%', animationDelay: '5.5s'}}
      ></div>
      <div
        className='floating-element'
        style={{top: '40%', left: '10%', animationDelay: '6s'}}
      ></div>
      <div
        className='floating-element'
        style={{top: '75%', left: '90%', animationDelay: '6.5s'}}
      ></div>

      {/* 
      <Image
            src="/logo-dark.png"
            alt="Hue Medical Logo"
            width={120}
            height={120}
            className="opacity-0"
            style={{ animation: "word-appear 1s ease-out forwards", animationDelay: "0.2s" }}
            priority
          />
      */}
      <main className='relative z-10 min-h-screen flex flex-col items-center px-8 py-12 md:px-16 md:py-20'>
        <header className='w-full flex justify-center items-start absolute top-8 left-0 px-8 md:px-16'>
          <div className='text-center pt-4'>
            <h2 className='text-xs md:text-sm font-mono font-light text-sage-200 uppercase tracking-[0.2em] opacity-80'>
              {renderWords(topText)}
            </h2>
            <div className='mt-4 w-16 h-px bg-gradient-to-r from-transparent via-sage-200 to-transparent opacity-30 mx-auto'></div>
          </div>
          <div style={{width: 120}}></div> {/* Spacer to balance the logo */}
        </header>

        <div className='flex-1 flex flex-col justify-center items-center text-center max-w-5xl mx-auto'>
          <h1 className='text-3xl md:text-5xl lg:text-6xl font-extralight leading-tight tracking-tight text-sage-50 text-decoration'>
            <div className='mb-4 md:mb-6'>{renderWords(mainHeading)}</div>
            <div className='text-2xl md:text-3xl lg:text-4xl font-thin text-sage-200 leading-relaxed'>
              {renderWords(subHeading)}
            </div>
          </h1>
          <div
            className='absolute -left-8 top-1/2 w-4 h-px bg-sage-200 opacity-20'
            style={{
              animation: 'word-appear 1s ease-out forwards',
              animationDelay: '3.5s',
            }}
          ></div>
          <div
            className='absolute -right-8 top-1/2 w-4 h-px bg-sage-200 opacity-20'
            style={{
              animation: 'word-appear 1s ease-out forwards',
              animationDelay: '3.7s',
            }}
          ></div>
        </div>

        <footer className='w-full flex flex-col justify-center items-center text-center'>
          <div className='mb-4 w-16 h-px bg-gradient-to-r from-transparent via-sage-200 to-transparent opacity-30'></div>
          <h2 className='text-xs md:text-sm font-mono font-light text-sage-200 uppercase tracking-[0.2em] opacity-80'>
            {renderWords(bottomText)}
          </h2>
          <div
            className='mt-6 flex justify-center space-x-4 opacity-0'
            style={{
              animation: 'word-appear 1s ease-out forwards',
              animationDelay: '4.5s',
            }}
          >
            <div className='w-1 h-1 bg-sage-200 rounded-full opacity-40'></div>
            <div className='w-1 h-1 bg-sage-200 rounded-full opacity-60'></div>
            <div className='w-1 h-1 bg-sage-200 rounded-full opacity-40'></div>
          </div>
        </footer>
      </main>

      <InteractiveGradient />
      <ClickRipple />
    </>
  )
}
