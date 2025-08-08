'use client'

import {useState, useEffect} from 'react'
import {Landing} from '@/components/Landing'

interface LoadingScreenProps {
  children: React.ReactNode
  onIntroComplete?: () => void
}

export function LoadingScreen({children, onIntroComplete}: LoadingScreenProps) {
  const [isLoading, setIsLoading] = useState(true)
  const [isTransitioning, setIsTransitioning] = useState(false)

  const handleLoadingComplete = () => {
    setIsTransitioning(true)
    // Add a small delay to allow the fade-out animation to complete
    setTimeout(() => {
      setIsLoading(false)
      setIsTransitioning(false)
      onIntroComplete?.()
    }, 800) // Match the CSS transition duration
  }

  return (
    <div className='bg-[#F5F4F2] text-[#0A0A0A] w-full min-h-screen relative'>
      {/* Loading Screen */}
      {isLoading && (
        <div
          className={`fixed inset-0 z-50 transition-opacity duration-800 ease-in-out ${
            isTransitioning ? 'opacity-0' : 'opacity-100'
          }`}
        >
          <Landing onComplete={handleLoadingComplete} />
        </div>
      )}

      {/* Main Content */}
      <div
        className={`transition-opacity duration-800 ease-in-out ${
          isLoading ? 'opacity-0' : 'opacity-100'
        }`}
      >
        {children}
      </div>
    </div>
  )
}
